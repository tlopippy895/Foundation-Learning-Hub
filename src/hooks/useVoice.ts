import { useState } from 'react';
import { speechService } from '../services/speech';
import { TeacherId } from '../types';

export function useVoice() {
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const toggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    speechService.setMuted(next);
  };

  const speak = (text: string, teacherId?: TeacherId) => {
    setIsSpeaking(true);
    speechService.speak(text, {
      teacherId,
      onEnd: () => setIsSpeaking(false),
    });
  };

  const stop = () => {
    speechService.stop();
    setIsSpeaking(false);
  };

  return {
    isMuted,
    isSpeaking,
    toggleMute,
    speak,
    stop,
  };
}
