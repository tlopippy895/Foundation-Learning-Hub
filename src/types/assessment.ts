import { InteractiveQuestion, TeachingAidConfig } from './lesson';

export type MasteryStatus =
  | 'MASTERED' // >= 80%
  | 'DEVELOPING' // 70% - 79%
  | 'NEEDS_SUPPORT' // 50% - 69%
  | 'INTERVENTION_REQUIRED'; // < 50%

export interface AssessmentSubmission {
  pupilId: string;
  lessonId: string;
  answers: Record<string, string>; // questionId -> optionId
  timeSpentSeconds: number;
}

export interface AssessmentResult {
  id: string;
  pupilId: string;
  lessonId: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  masteryStatus: MasteryStatus;
  starsAwarded: number;
  weakAreas: string[];
  strongAreas: string[];
  teacherFeedback: string;
  actionRecommendation: string;
  submittedAt: string;
}
