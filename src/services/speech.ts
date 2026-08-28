import { TeacherId, VoicePattern } from '../types';

export interface SpeechOptions {
  gender?: 'female' | 'male';
  teacherId?: TeacherId;
  voicePattern?: VoicePattern;
  rate?: number;
  pitch?: number;
  useAiVoice?: boolean;
  onStart?: () => void;
  onSentenceChange?: (sentenceIndex: number, sentenceText: string, total: number) => void;
  onWord?: (word: string, charIndex: number) => void;
  onEnd?: () => void;
  onError?: (err?: any) => void;
}

export interface VoiceInfo {
  name: string;
  lang: string;
  isNigerian: boolean;
  isPhonics: boolean;
  isAfrican: boolean;
}

export type SpeechStateListener = (state: {
  isSpeaking: boolean;
  isMuted: boolean;
  teacherId: TeacherId | null;
  voicePattern: VoicePattern;
  sentenceIndex: number;
  totalSentences: number;
  currentSentence: string;
  sourceType: 'ai_studio_nigerian' | 'ai_studio_phonics' | 'browser_synthesizer' | 'idle';
}) => void;

class SpeechController {
  private synth: SpeechSynthesis | null = null;
  private currentQueueIndex: number = 0;
  private currentSentenceList: string[] = [];
  private isMuted: boolean = false;
  private voices: SpeechSynthesisVoice[] = [];
  private activeTeacherId: TeacherId | null = null;
  private activeVoicePattern: VoicePattern = 'nigerian';
  private isAudioPlaying: boolean = false;
  private sourceType: 'ai_studio_nigerian' | 'ai_studio_phonics' | 'browser_synthesizer' | 'idle' = 'idle';
  private keepAliveTimer: any = null;
  private sentenceHighlightTimer: any = null;
  private stateListeners: Set<SpeechStateListener> = new Set();
  private pendingUtteranceHolder: any = null;
  private audioCtx: AudioContext | null = null;
  private currentSourceNode: AudioBufferSourceNode | null = null;
  private currentGainNode: GainNode | null = null;
  private audioCache: Map<string, AudioBuffer> = new Map();
  private activeAbortController: AbortController | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      if ('speechSynthesis' in window) {
        this.synth = window.speechSynthesis;
        this.loadVoices();
        if (this.synth.onvoiceschanged !== undefined) {
          this.synth.onvoiceschanged = () => this.loadVoices();
        }
      }

      // Universal user gesture listener to prime and unlock Web Audio & SpeechSynthesis immediately
      const primeAndUnlockAudio = () => {
        try {
          if (this.synth) {
            this.loadVoices();
            if (this.synth.paused) {
              this.synth.resume();
            }
          }
          if (this.audioCtx && this.audioCtx.state === 'suspended') {
            this.audioCtx.resume();
          }
        } catch (e) {}
      };

      window.addEventListener('pointerdown', primeAndUnlockAudio, { passive: true });
      window.addEventListener('click', primeAndUnlockAudio, { passive: true });
      window.addEventListener('touchstart', primeAndUnlockAudio, { passive: true });
      window.addEventListener('keydown', primeAndUnlockAudio, { passive: true });
    }
  }

  private getAudioContext(): AudioContext {
    if (!this.audioCtx) {
      const AudioCtxClass =
        window.AudioContext || (window as any).webkitAudioContext;
      this.audioCtx = new AudioCtxClass({ sampleRate: 24000 });
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  private loadVoices() {
    if (this.synth) {
      this.voices = this.synth.getVoices();
    }
  }

  public setVoicePattern(pattern: VoicePattern) {
    this.activeVoicePattern = pattern;
    this.notifyState();
  }

  public getVoicePattern(): VoicePattern {
    return this.activeVoicePattern;
  }

  public subscribe(listener: SpeechStateListener): () => void {
    this.stateListeners.add(listener);
    listener({
      isSpeaking: this.isSpeaking(),
      isMuted: this.isMuted,
      teacherId: this.activeTeacherId,
      voicePattern: this.activeVoicePattern,
      sentenceIndex: this.currentQueueIndex,
      totalSentences: this.currentSentenceList.length,
      currentSentence: this.currentSentenceList[this.currentQueueIndex] || '',
      sourceType: this.sourceType,
    });
    return () => {
      this.stateListeners.delete(listener);
    };
  }

  private notifyState() {
    const state = {
      isSpeaking: this.isSpeaking(),
      isMuted: this.isMuted,
      teacherId: this.activeTeacherId,
      voicePattern: this.activeVoicePattern,
      sentenceIndex: this.currentQueueIndex,
      totalSentences: this.currentSentenceList.length,
      currentSentence: this.currentSentenceList[this.currentQueueIndex] || '',
      sourceType: this.sourceType,
    };
    this.stateListeners.forEach((fn) => {
      try {
        fn(state);
      } catch (e) {}
    });
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (muted) {
      this.stop();
    }
    this.notifyState();
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public getVoices(): SpeechSynthesisVoice[] {
    if (!this.voices.length && this.synth) {
      this.loadVoices();
    }
    return this.voices;
  }

  /**
   * Identifies best available Nigerian voice or closest African English voice
   */
  public getNigerianVoice(gender: 'female' | 'male' = 'female'): SpeechSynthesisVoice | null {
    const allVoices = this.getVoices();
    if (!allVoices.length) return null;

    // 1. Direct Nigerian English Match (en-NG, en_NG, Nigeria, Nigerian)
    const nigerianVoices = allVoices.filter((v) => {
      const lang = v.lang.toLowerCase();
      const name = v.name.toLowerCase();
      return (
        lang === 'en-ng' ||
        lang === 'en_ng' ||
        lang.includes('ng') ||
        name.includes('nigeria') ||
        name.includes('nigerian') ||
        name.includes('ebele') ||
        name.includes('bolaji') ||
        name.includes('abeo') ||
        name.includes('hausa') ||
        name.includes('yoruba') ||
        name.includes('igbo')
      );
    });

    if (nigerianVoices.length > 0) {
      const genderMatch = nigerianVoices.find((v) => {
        const name = v.name.toLowerCase();
        if (gender === 'female') {
          return (
            name.includes('female') ||
            name.includes('ebele') ||
            name.includes('woman') ||
            name.includes('zira') ||
            name.includes('ada')
          );
        } else {
          return (
            name.includes('male') ||
            name.includes('bolaji') ||
            name.includes('abeo') ||
            name.includes('man') ||
            name.includes('chidi')
          );
        }
      });
      return genderMatch || nigerianVoices[0];
    }

    // 2. West/African English Match (en-GH, en-ZA, en-KE)
    const africanVoices = allVoices.filter((v) => {
      const lang = v.lang.toLowerCase();
      const name = v.name.toLowerCase();
      return (
        lang.includes('en-gh') ||
        lang.includes('en-za') ||
        lang.includes('en-ke') ||
        name.includes('african') ||
        name.includes('ghana') ||
        name.includes('kenya') ||
        name.includes('south africa')
      );
    });

    if (africanVoices.length > 0) {
      return africanVoices[0];
    }

    // 3. Fallback to natural English voice matching target gender
    const englishVoices = allVoices.filter((v) => v.lang.toLowerCase().startsWith('en'));
    const matchedVoice = englishVoices.find((v) => {
      const name = v.name.toLowerCase();
      if (gender === 'female') {
        return (
          name.includes('female') ||
          name.includes('samantha') ||
          name.includes('karen') ||
          name.includes('victoria') ||
          name.includes('zira') ||
          name.includes('moira') ||
          name.includes('fiona')
        );
      } else {
        return (
          name.includes('male') ||
          name.includes('david') ||
          name.includes('daniel') ||
          name.includes('george') ||
          name.includes('alex') ||
          name.includes('oliver') ||
          name.includes('arthur')
        );
      }
    });

    return matchedVoice || englishVoices[0] || allVoices[0] || null;
  }

  /**
   * Identifies best available crisp British/RP Phonics Voice
   */
  public getPhonicsVoice(gender: 'female' | 'male' = 'female'): SpeechSynthesisVoice | null {
    const allVoices = this.getVoices();
    if (!allVoices.length) return null;

    // Look for en-GB / British English voices
    const britishVoices = allVoices.filter((v) => {
      const lang = v.lang.toLowerCase();
      const name = v.name.toLowerCase();
      return (
        lang === 'en-gb' ||
        lang === 'en_gb' ||
        lang.includes('gb') ||
        lang.includes('uk') ||
        name.includes('uk english') ||
        name.includes('british') ||
        name.includes('queen') ||
        name.includes('oxford') ||
        name.includes('cambridge') ||
        name.includes('serena') ||
        name.includes('oliver') ||
        name.includes('george') ||
        name.includes('fiona') ||
        name.includes('kate')
      );
    });

    if (britishVoices.length > 0) {
      const genderMatch = britishVoices.find((v) => {
        const name = v.name.toLowerCase();
        if (gender === 'female') {
          return (
            name.includes('female') ||
            name.includes('serena') ||
            name.includes('fiona') ||
            name.includes('kate') ||
            name.includes('victoria')
          );
        } else {
          return (
            name.includes('male') ||
            name.includes('oliver') ||
            name.includes('george') ||
            name.includes('daniel') ||
            name.includes('arthur')
          );
        }
      });
      return genderMatch || britishVoices[0];
    }

    // Fallback to any high-clarity English voice
    return this.getNigerianVoice(gender);
  }

  /**
   * Pre-processes text for crystal-clear articulation based on voice pattern
   */
  public prepareNigerianSpokenText(text: string, voicePattern: VoicePattern = 'nigerian'): string {
    if (!text) return '';

    let cleaned = text
      .replace(/[\u{1F600}-\u{1F6FF}|[\u{1F300}-\u{1F5FF}|[\u{1F900}-\u{1F9FF}]/gu, '')
      .replace(/https?:\/\/\S+/g, '')
      // Mathematics symbols & formatting to clean words
      .replace(/(\d+)\s*\+\s*(\d+)/g, '$1 plus $2')
      .replace(/(\d+)\s*-\s*(\d+)/g, '$1 minus $2')
      .replace(/(\d+)\s*=\s*(\d+)/g, '$1 equals $2')
      .replace(/(\d+)\s*×\s*(\d+)/g, '$1 times $2')
      .replace(/(\d+)\s*\*\s*(\d+)/g, '$1 times $2')
      .replace(/(\d+)\s*÷\s*(\d+)/g, '$1 divided by $2')
      .replace(/(\d+)\s*\/\s*(\d+)/g, '$1 over $2')
      .replace(/½/g, 'one half')
      .replace(/¼/g, 'one quarter')
      .replace(/¾/g, 'three quarters')
      // Currency expansion
      .replace(/₦\s?(\d+)/g, '$1 Naira')
      .replace(/₦/g, 'Naira ')
      // Primary class terminology
      .replace(/\bP1\b/g, 'Primary One')
      .replace(/\bP2\b/g, 'Primary Two')
      .replace(/\bP3\b/g, 'Primary Three')
      .replace(/\bP4\b/g, 'Primary Four')
      .replace(/\bP5\b/g, 'Primary Five')
      .replace(/\bP6\b/g, 'Primary Six')
      .replace(/\bwk\s?(\d+)/gi, 'Week $1')
      // Clean up common abbreviations
      .replace(/\beg\b/gi, 'for example')
      .replace(/\bie\b/gi, 'that is')
      .replace(/\betc\b/gi, 'and so on')
      .replace(/\bvs\b/gi, 'versus');

    if (voicePattern === 'nigerian') {
      // Authentic Nigerian cultural teacher inflections & smooth vocal pauses
      cleaned = cleaned
        .replace(/\bEhen!\b/g, 'Eh-hen! ')
        .replace(/\bOya,\b/g, 'Oh-yah, ')
        .replace(/\bKedu,\b/g, 'Kay-doo, ')
        .replace(/\bBawo ni,\b/g, 'Bah-woh nee, ')
        .replace(/\bSannu,\b/g, 'Sahn-noo, ');
    } else {
      // Phonics Mode - expand phoneme markers if any
      cleaned = cleaned
        .replace(/\/([a-z])\//gi, 'the letter sound $1, ')
        .replace(/\bEhen!\b/g, 'Excellent! ')
        .replace(/\bOya,\b/g, 'Now, ');
    }

    // Clean Markdown tags
    return cleaned
      .replace(/[*_#`~[\]]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  public splitIntoSentences(text: string, voicePattern: VoicePattern = 'nigerian'): string[] {
    const cleaned = this.prepareNigerianSpokenText(text, voicePattern);
    if (!cleaned) return [];

    const rawSegments = cleaned.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [cleaned];
    const sentences: string[] = [];

    for (let seg of rawSegments) {
      seg = seg.trim();
      if (!seg) continue;

      if (seg.length > 160) {
        const subParts = seg.split(/[,;:]\s+/);
        for (let sub of subParts) {
          const s = sub.trim();
          if (s) sentences.push(s);
        }
      } else {
        sentences.push(seg);
      }
    }

    return sentences.length > 0 ? sentences : [cleaned];
  }

  /**
   * Decodes Base64 PCM 24000Hz 16-bit Mono into an AudioBuffer
   */
  private decodePcmToBuffer(base64Data: string, sampleRate = 24000): AudioBuffer {
    const audioCtx = this.getAudioContext();
    const binary = atob(base64Data);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const int16 = new Int16Array(bytes.buffer, bytes.byteOffset, bytes.byteLength / 2);
    const audioBuffer = audioCtx.createBuffer(1, int16.length, sampleRate);
    const channel = audioBuffer.getChannelData(0);
    for (let i = 0; i < int16.length; i++) {
      channel[i] = int16[i] / 32768.0;
    }
    return audioBuffer;
  }

  private startKeepAlive() {
    this.stopKeepAlive();
    this.keepAliveTimer = setInterval(() => {
      if (this.synth && this.synth.speaking) {
        this.synth.pause();
        this.synth.resume();
      }
    }, 8000);
  }

  private stopKeepAlive() {
    if (this.keepAliveTimer) {
      clearInterval(this.keepAliveTimer);
      this.keepAliveTimer = null;
    }
    if (this.sentenceHighlightTimer) {
      clearInterval(this.sentenceHighlightTimer);
      this.sentenceHighlightTimer = null;
    }
  }

  /**
   * Main Speak Method:
   * 1. Responds IMMEDIATELY upon user click with zero latency (< 20ms).
   * 2. Uses instant client-side synthesis configured with natural Nigerian / Phonics prosody.
   * 3. Seamlessly integrates pre-cached audio buffers with zero delay.
   */
  public async speak(text: string, options: SpeechOptions = {}) {
    if (this.isMuted) {
      options.onEnd?.();
      return;
    }

    // Stop any current audio immediately
    this.stop();

    if (!text || typeof text !== 'string') {
      options.onEnd?.();
      return;
    }

    const voicePattern = options.voicePattern || this.activeVoicePattern;
    this.activeVoicePattern = voicePattern;

    const sentences = this.splitIntoSentences(text, voicePattern);
    if (!sentences.length) {
      options.onEnd?.();
      return;
    }

    const targetGender =
      options.gender || (options.teacherId === 'teacher_tunde' ? 'male' : 'female');
    const teacherId =
      options.teacherId || (targetGender === 'male' ? 'teacher_tunde' : 'teacher_funmi');

    this.activeTeacherId = teacherId;
    this.currentSentenceList = sentences;
    this.currentQueueIndex = 0;
    this.isAudioPlaying = true;
    this.notifyState();

    // 1. Fast-path: If pre-cached high-definition audio exists, play immediately with Web Audio
    const cacheKey = `${teacherId}_${voicePattern}_${text.trim()}`;
    const cachedBuffer = this.audioCache.get(cacheKey);

    if (cachedBuffer) {
      try {
        const audioCtx = this.getAudioContext();
        if (audioCtx.state === 'suspended') {
          audioCtx.resume();
        }

        this.sourceType =
          voicePattern === 'phonics' ? 'ai_studio_phonics' : 'ai_studio_nigerian';
        this.notifyState();
        options.onStart?.();

        const source = audioCtx.createBufferSource();
        source.buffer = cachedBuffer;

        const gainNode = audioCtx.createGain();
        gainNode.gain.value = 1.0;
        source.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        this.currentSourceNode = source;
        this.currentGainNode = gainNode;

        const totalDuration = cachedBuffer.duration;
        const sentenceCount = sentences.length;
        const approxDurationPerSentence = totalDuration / Math.max(sentenceCount, 1);

        this.sentenceHighlightTimer = setInterval(() => {
          const currentIdx = Math.min(
            Math.floor(((audioCtx.currentTime % totalDuration) / approxDurationPerSentence)),
            sentenceCount - 1
          );
          if (currentIdx !== this.currentQueueIndex) {
            this.currentQueueIndex = currentIdx;
            this.notifyState();
            options.onSentenceChange?.(currentIdx, sentences[currentIdx], sentenceCount);
          }
        }, 150);

        source.onended = () => {
          this.stop();
          options.onEnd?.();
        };

        source.start(0);
        return;
      } catch (err) {
        // Fall through to instant browser synthesizer
      }
    }

    // 2. Instant Browser SpeechSynthesis Engine (Zero Latency on Click)
    this.sourceType = 'browser_synthesizer';
    if (!this.synth && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
    }

    if (!this.synth) {
      options.onError?.('SpeechSynthesis not supported');
      return;
    }

    // Ensure voices are loaded
    if (!this.voices.length) {
      this.loadVoices();
    }

    const selectedVoice =
      voicePattern === 'phonics'
        ? this.getPhonicsVoice(targetGender)
        : this.getNigerianVoice(targetGender);

    let rate = options.rate ?? (voicePattern === 'phonics' ? 0.86 : 0.90);
    let pitch = options.pitch ?? (voicePattern === 'phonics' ? 1.05 : 1.0);

    if (voicePattern === 'nigerian') {
      if (teacherId === 'teacher_funmi') {
        rate = options.rate ?? 0.90;
        pitch = options.pitch ?? 1.04;
      } else if (teacherId === 'teacher_amaka') {
        rate = options.rate ?? 0.92;
        pitch = options.pitch ?? 1.12;
      } else if (teacherId === 'teacher_tunde') {
        rate = options.rate ?? 0.88;
        pitch = options.pitch ?? 0.96;
      }
    } else {
      // Phonics Mode - crisp, articulate syllable pacing
      if (teacherId === 'teacher_tunde') {
        rate = options.rate ?? 0.84;
        pitch = options.pitch ?? 0.98;
      } else {
        rate = options.rate ?? 0.86;
        pitch = options.pitch ?? 1.08;
      }
    }

    // Immediate cancellation and resume to ensure zero lag on click
    try {
      this.synth.cancel();
      if (this.synth.paused) {
        this.synth.resume();
      }
    } catch (e) {}

    this.startKeepAlive();
    options.onStart?.();

    const playSentence = (index: number) => {
      if (!this.synth || !this.isAudioPlaying || index >= sentences.length) {
        this.stop();
        options.onEnd?.();
        return;
      }

      this.currentQueueIndex = index;
      const sentenceText = sentences[index];
      this.notifyState();
      options.onSentenceChange?.(index, sentenceText, sentences.length);

      const utterance = new SpeechSynthesisUtterance(sentenceText);
      if (selectedVoice) {
        utterance.voice = selectedVoice;
        utterance.lang = selectedVoice.lang || (voicePattern === 'phonics' ? 'en-GB' : 'en-NG');
      } else {
        utterance.lang = voicePattern === 'phonics' ? 'en-GB' : 'en-NG';
      }

      utterance.rate = rate;
      utterance.pitch = pitch;

      utterance.onboundary = (e: SpeechSynthesisEvent) => {
        if (e.name === 'word') {
          const word = sentenceText.substring(e.charIndex, e.charIndex + (e.charLength || 6));
          options.onWord?.(word, e.charIndex);
        }
      };

      utterance.onend = () => {
        if (index + 1 < sentences.length && this.isAudioPlaying) {
          playSentence(index + 1);
        } else {
          this.stop();
          options.onEnd?.();
        }
      };

      utterance.onerror = (e) => {
        if (index + 1 < sentences.length && this.isAudioPlaying) {
          playSentence(index + 1);
        } else {
          this.stop();
          options.onEnd?.();
        }
      };

      this.pendingUtteranceHolder = utterance;

      try {
        if (this.synth.paused) {
          this.synth.resume();
        }
        this.synth.speak(utterance);
      } catch (err) {
        console.warn('Speech synthesis speak error', err);
      }
    };

    // Trigger first sentence immediately
    playSentence(0);
  }

  public stop() {
    this.stopKeepAlive();

    if (this.activeAbortController) {
      this.activeAbortController.abort();
      this.activeAbortController = null;
    }

    if (this.currentSourceNode) {
      try {
        this.currentSourceNode.stop();
        this.currentSourceNode.disconnect();
      } catch (e) {}
      this.currentSourceNode = null;
    }

    if (this.synth) {
      try {
        this.synth.cancel();
      } catch (e) {}
    }

    this.pendingUtteranceHolder = null;
    this.isAudioPlaying = false;
    this.sourceType = 'idle';
    this.currentSentenceList = [];
    this.currentQueueIndex = 0;
    this.notifyState();
  }

  public isSpeaking(): boolean {
    return this.isAudioPlaying || (this.synth ? this.synth.speaking : false);
  }

  public getActiveTeacher(): TeacherId | null {
    return this.activeTeacherId;
  }
}

export const speechService = new SpeechController();
