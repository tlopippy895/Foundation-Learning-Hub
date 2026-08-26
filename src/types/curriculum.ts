import { ClassLevel } from './pupil';

export type SubjectName =
  | 'Mathematics'
  | 'English Language'
  | 'Basic Science'
  | 'Social Studies'
  | 'Creative Art'
  | 'Computer Studies'
  | 'Religious Studies';

export type TermName = 'First Term' | 'Second Term' | 'Third Term';

export interface SubjectMetadata {
  id: string;
  name: SubjectName;
  description: string;
  iconName: string;
  colorAccent: string;
  nerdcStandardsCode: string;
}

export interface CurriculumTopic {
  id: string;
  subject: SubjectName;
  classLevel: ClassLevel;
  term: TermName;
  week: number;
  topic: string;
  subTopic?: string;
  learningObjectives: string[];
  recommendedAids: string[];
}
