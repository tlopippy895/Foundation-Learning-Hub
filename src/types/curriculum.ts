import { ClassLevel } from './pupil';
import {
  CurriculumVersionCode,
  CurriculumVersionStatus,
  CurriculumVersion as CurriculumVersionEntity,
  CURRICULUM_VERSIONS,
  getActiveCurriculumVersion,
  getCurriculumVersionByCode,
  AcademicTerm,
  TermNumber,
  TermStatus,
  ACADEMIC_TERMS,
  getTermByNumber,
  getTermByName,
  getActiveTerm,
  AcademicWeek,
  CurriculumWeek,
  PRIMARY_1_MATH_FIRST_TERM_WEEKS,
  getWeeksForTerm,
} from '../types';

export type {
  CurriculumVersionCode,
  CurriculumVersionStatus,
  CurriculumVersionEntity,
  AcademicTerm,
  TermNumber,
  TermStatus,
  AcademicWeek,
  CurriculumWeek,
};
export {
  CURRICULUM_VERSIONS,
  getActiveCurriculumVersion,
  getCurriculumVersionByCode,
  ACADEMIC_TERMS,
  getTermByNumber,
  getTermByName,
  getActiveTerm,
  PRIMARY_1_MATH_FIRST_TERM_WEEKS,
  getWeeksForTerm,
};

export type CurriculumVersion =
  | 'NERDC Revised 9-Year BEC'
  | 'NERDC-REV-2025'
  | 'NERDC-OLD'
  | string;

export type SubjectName =
  | 'Mathematics'
  | 'English Language'
  | 'Basic Science'
  | 'Social Studies'
  | 'Creative Art'
  | 'Computer Studies'
  | 'Religious Studies'
  | 'Civic Education'
  | 'Agricultural Science'
  | 'Home Economics'
  | 'Physical & Health Education'
  | string;

export type TermName = 'First Term' | 'Second Term' | 'Third Term';

export interface SubjectMetadata {
  name: SubjectName;
  code: string;
  icon: string;
  imageUrl?: string;
  themeColor: string;
  bgColor: string;
  description: string;
  topicsCount: number;
  concreteAids: string[];
}

/**
 * BRIGHTLY HOME LESSON - Complete 18-Level NERDC Curriculum Hierarchy
 */
export interface NerdcCurriculumHierarchyItem {
  // 1. Curriculum Version
  curriculumVersion: CurriculumVersion;
  // 2. Class Level
  classLevel: ClassLevel;
  // 3. Subject
  subject: SubjectName;
  // 4. Term
  term: TermName | number;
  // 5. Week
  week: number;
  // 6. Theme
  theme: string;
  // 7. Topic
  topic: string;
  // 8. Subtopic
  subtopic: string;
  // 9. Learning Outcome
  learningOutcome: string;
  // 10. Performance Objective
  performanceObjectives: string[];
  // 11. Competencies
  competencies: string[];
  // 12. Content
  content: string;
  // 13. Learning Activities
  learningActivities: string[];
  // 14. Teaching Resources
  teachingResources: string[];
  // 15. 45-Minute Lesson
  lesson45MinPhases: {
    phase: string;
    durationMinutes: number;
    description: string;
  }[];
  // 16. Practice
  practiceOverview: string;
  // 17. Assessment
  assessmentQuestionsCount: number;
  // 18. Mastery
  masteryBenchmark: string;
}

export interface CurriculumTopic {
  id: string;
  curriculumVersion?: CurriculumVersion;
  subject: SubjectName;
  classLevel: ClassLevel;
  term: TermName | number;
  week: number;
  theme?: string;
  topic: string;
  subTopic?: string;
  subtopic?: string;
  learningOutcome?: string;
  performanceObjectives?: string[];
  competencies?: string[];
  content?: string;
  learningActivities?: string[];
  teachingResources?: string[];
  learningObjectives: string[];
  recommendedAids: string[];
  masteryBenchmark?: string;
}

