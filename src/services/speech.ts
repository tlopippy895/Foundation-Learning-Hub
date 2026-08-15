export interface SpeechOptions {
  gender?: 'female' | 'male';
  rate?: number;
  pitch?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

class SpeechController {
  private synth: SpeechSynthesis | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private isMuted: boolean = false;
  private voices: SpeechSynthesisVoice[] = [];

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
      this.loadVoices();
      if (this.synth.onvoiceschanged !== undefined) {
        this.synth.onvoiceschanged = () => this.loadVoices();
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

  public speak(text: string, options: SpeechOptions = {}) {
    if (this.isMuted || !this.synth) return;

    // Clean text of emojis or special markdown for cleaner pronunciation
    const cleanText = text
      .replace(/[\u{1F600}-\u{1F6FF}|[\u{1F300}-\u{1F5FF}|[\u{1F900}-\u{1F9FF}]/gu, '')
      .replace(/₦/g, 'Naira ')
      .replace(/[*_#`]/g, '')
      .trim();

    this.stop();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    this.currentUtterance = utterance;

    // Voice Selection strategy (Try to find matching English accent voice)
    const targetGender = options.gender || 'female';
    const englishVoices = this.voices.filter((v) => v.lang.startsWith('en'));

    let selectedVoice = englishVoices.find((v) => {
      const name = v.name.toLowerCase();
      if (targetGender === 'female') {
        return name.includes('female') || name.includes('zira') || name.includes('samantha') || name.includes('karen') || name.includes('victoria');
      } else {
        return name.includes('male') || name.includes('david') || name.includes('daniel') || name.includes('george') || name.includes('alex');
      }
    });

    if (!selectedVoice && englishVoices.length > 0) {
      selectedVoice = englishVoices[0];
    }

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    utterance.rate = options.rate ?? (targetGender === 'female' ? 0.92 : 0.9);
    utterance.pitch = options.pitch ?? (targetGender === 'female' ? 1.15 : 0.95);

    utterance.onstart = () => {
      options.onStart?.();
    };

    utterance.onend = () => {
      this.currentUtterance = null;
      options.onEnd?.();
    };

    utterance.onerror = (e) => {
      console.warn('Speech synthesis notice:', e);
      this.currentUtterance = null;
      options.onError?.();
    };

    this.synth.speak(utterance);
  }

  public stop() {
    if (this.synth) {
      this.synth.cancel();
      this.currentUtterance = null;
    }
  }

  public isSpeaking(): boolean {
    return this.synth ? this.synth.speaking : false;
  }
}

export const speechService = new SpeechController();
