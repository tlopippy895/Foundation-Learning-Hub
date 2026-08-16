export interface SpeechOptions {
  gender?: 'female' | 'male';
  teacherId?: 'teacher_amaka' | 'teacher_tunde';
  rate?: number;
  pitch?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

export interface VoiceInfo {
  name: string;
  lang: string;
  isNigerian: boolean;
  isAfrican: boolean;
}

class SpeechController {
  private synth: SpeechSynthesis | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private isMuted: boolean = false;
  private voices: SpeechSynthesisVoice[] = [];
  private audioCtx: AudioContext | null = null;
  private currentAudioSource: AudioBufferSourceNode | null = null;
  private isAudioPlaying: boolean = false;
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
    }
  }

  private loadVoices() {
    if (this.synth) {
      this.voices = this.synth.getVoices();
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (muted) {
      this.stop();
    }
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
      // Find gender match if possible
      const genderMatch = nigerianVoices.find((v) => {
        const name = v.name.toLowerCase();
        if (gender === 'female') {
          return name.includes('female') || name.includes('ebele') || name.includes('woman') || name.includes('zira');
        } else {
          return name.includes('male') || name.includes('bolaji') || name.includes('abeo') || name.includes('man');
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
          name.includes('moira')
        );
      } else {
        return (
          name.includes('male') ||
          name.includes('david') ||
          name.includes('daniel') ||
          name.includes('george') ||
          name.includes('alex') ||
          name.includes('oliver')
        );
      }
    });

    return matchedVoice || englishVoices[0] || allVoices[0] || null;
  }

  /**
   * Pre-processes text for authentic Nigerian teacher pronunciation and cadence
   */
  private prepareNigerianSpokenText(text: string): string {
    return text
      // Clean emojis and icons
      .replace(/[\u{1F600}-\u{1F6FF}|[\u{1F300}-\u{1F5FF}|[\u{1F900}-\u{1F9FF}]/gu, '')
      // Naira currency
      .replace(/₦\s?(\d+)/g, '$1 Naira')
      .replace(/₦/g, 'Naira ')
      // Nigerian primary class terminology
      .replace(/\bP1\b/g, 'Primary One')
      .replace(/\bP2\b/g, 'Primary Two')
      .replace(/\bP3\b/g, 'Primary Three')
      .replace(/\bwk\s?(\d+)/gi, 'Week $1')
      // Ensure Nigerian exclamation pauses sound warm
      .replace(/\bEhen!\b/g, 'Ehen! ')
      .replace(/\bOya,\b/g, 'Oya, ')
      .replace(/\bKedu,\b/g, 'Kay-doo, ')
      .replace(/\bBawo ni,\b/g, 'Bah-woh nee, ')
      .replace(/\bSannu,\b/g, 'Sahn-noo, ')
      // Clean markdown formatting
      .replace(/[*_#`~[\]]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /**
   * Decodes and plays raw PCM audio buffer from Server TTS
   */
  private async playPcmAudio(
    base64Data: string,
    sampleRate: number = 24000,
    options: SpeechOptions
  ): Promise<boolean> {
    try {
      if (typeof window === 'undefined') return false;

      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtxClass) return false;

      if (!this.audioCtx || this.audioCtx.state === 'closed') {
        this.audioCtx = new AudioCtxClass({ sampleRate });
      }

      if (this.audioCtx.state === 'suspended') {
        await this.audioCtx.resume();
      }

      // Convert base64 to 16-bit PCM ArrayBuffer
      const binaryString = atob(base64Data);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }

      const int16Array = new Int16Array(bytes.buffer);
      const float32Array = new Float32Array(int16Array.length);
      for (let i = 0; i < int16Array.length; i++) {
        float32Array[i] = int16Array[i] / 32768.0;
      }

      const audioBuffer = this.audioCtx.createBuffer(1, float32Array.length, sampleRate);
      audioBuffer.getChannelData(0).set(float32Array);

      this.stop();

      const source = this.audioCtx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(this.audioCtx.destination);

      this.currentAudioSource = source;
      this.isAudioPlaying = true;

      source.onended = () => {
        this.isAudioPlaying = false;
        this.currentAudioSource = null;
        options.onEnd?.();
      };

      options.onStart?.();
      source.start(0);
      return true;
    } catch (e) {
      console.warn('PCM playback issue:', e);
      return false;
    }
  }

  /**
   * Main Speak Method:
   * 1. Attempts Server-Side Gemini Nigerian Voice Audio (high fidelity teacher persona)
   * 2. Seamlessly falls back to Client Web Speech API using Nigerian English voice
   */
  public async speak(text: string, options: SpeechOptions = {}) {
    if (this.isMuted) return;

    const cleanedText = this.prepareNigerianSpokenText(text);
    if (!cleanedText) return;

    this.stop();

    const targetGender = options.gender || (options.teacherId === 'teacher_tunde' ? 'male' : 'female');
    const teacherId = options.teacherId || (targetGender === 'male' ? 'teacher_tunde' : 'teacher_amaka');

    // Abort controller for network requests
    this.activeAbortController = new AbortController();
    const { signal } = this.activeAbortController;

    // Try High-Fidelity Server TTS with Nigerian Voice Prompt
    let ttsSuccess = false;
    try {
      const response = await fetch('/api/ai-teacher/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: cleanedText,
          teacherId,
        }),
        signal,
      });

      if (response.ok) {
        const data = await response.json();
        if (data.audio) {
          ttsSuccess = await this.playPcmAudio(data.audio, data.sampleRate || 24000, options);
        }
      }
    } catch (err: any) {
      if (err.name === 'AbortError') return;
      // Continue to browser fallback
    }

    if (ttsSuccess) return;

    // Fallback: Web Speech API with Nigerian Voice configuration
    if (!this.synth) {
      options.onError?.();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(cleanedText);
    this.currentUtterance = utterance;

    const selectedVoice = this.getNigerianVoice(targetGender);
    if (selectedVoice) {
      utterance.voice = selectedVoice;
      utterance.lang = selectedVoice.lang || 'en-NG';
    } else {
      utterance.lang = 'en-NG';
    }

    // Melodic, patient cadence typical of Nigerian primary classrooms
    utterance.rate = options.rate ?? (targetGender === 'female' ? 0.90 : 0.88);
    utterance.pitch = options.pitch ?? (targetGender === 'female' ? 1.15 : 0.95);

    utterance.onstart = () => {
      this.isAudioPlaying = true;
      options.onStart?.();
    };

    utterance.onend = () => {
      this.isAudioPlaying = false;
      this.currentUtterance = null;
      options.onEnd?.();
    };

    utterance.onerror = (e) => {
      this.isAudioPlaying = false;
      this.currentUtterance = null;
      options.onError?.();
    };

    this.synth.speak(utterance);
  }

  public stop() {
    if (this.activeAbortController) {
      this.activeAbortController.abort();
      this.activeAbortController = null;
    }

    if (this.currentAudioSource) {
      try {
        this.currentAudioSource.stop();
        this.currentAudioSource.disconnect();
      } catch (e) {
        // already stopped
      }
      this.currentAudioSource = null;
    }

    if (this.synth) {
      try {
        this.synth.cancel();
      } catch (e) {}
      this.currentUtterance = null;
    }

    this.isAudioPlaying = false;
  }

  public isSpeaking(): boolean {
    return this.isAudioPlaying || (this.synth ? this.synth.speaking : false);
  }
}

export const speechService = new SpeechController();
