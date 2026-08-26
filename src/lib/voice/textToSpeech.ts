import { speechService } from '../../services/speech';
import { TeacherId } from '../../types';

export function speakLessonText(
  text: string,
  teacherId: TeacherId = 'teacher_funmi'
) {
  speechService.speak(text, { teacherId });
}

export function stopLessonSpeech() {
  speechService.stop();
}

export function setMuteState(isMuted: boolean) {
  speechService.setMuted(isMuted);
}
