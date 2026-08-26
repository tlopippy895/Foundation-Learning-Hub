import { getPatientRemediation } from '../../services/api';
import { TeacherId } from '../../types';

export async function detectMisconceptionAndRemediate(params: {
  topic: string;
  question: string;
  selectedOptionText: string;
  correctOptionText: string;
  pupilName: string;
  teacherId: TeacherId;
}): Promise<string> {
  return getPatientRemediation({
    teacherId: params.teacherId,
    pupilName: params.pupilName,
    questionPrompt: params.question,
    selectedAnswer: params.selectedOptionText,
    correctAnswer: params.correctOptionText,
    topic: params.topic,
  });
}
