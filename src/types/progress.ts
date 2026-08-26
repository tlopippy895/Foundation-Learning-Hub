import { SubjectName, TermName } from './curriculum';
import { MasteryStatus } from './assessment';

export interface PupilProgress {
  id: string;
  pupilId: string;
  lessonId: string;
  subject: SubjectName;
  term?: TermName;
  score: number;
  correctAnswers: number;
  totalQuestions: number;
  masteryStatus: MasteryStatus;
  attempts: number;
  weakAreas: string[];
  strongAreas: string[];
  completedAt: string;
  teacherFeedback: string;
  actionRecommendation: string;
}

export interface ParentDiagnosticReport {
  pupilId: string;
  pupilName: string;
  classLevel: string;
  averageMasteryScore: number;
  totalLessonsTaken: number;
  confirmedStrengths: string[];
  areasNeedingHomeSupport: string[];
  practicalHomeActivities: string[];
  teacherNote: string;
  generatedAt: string;
}
