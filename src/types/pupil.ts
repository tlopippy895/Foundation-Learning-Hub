import { TeacherId } from './lesson';

export type ClassLevel =
  | 'Primary 1'
  | 'Primary 2'
  | 'Primary 3'
  | 'Primary 4'
  | 'Primary 5'
  | 'Primary 6';

export type LearningSupportLevel = 'Needs Extra Support' | 'On Track' | 'Advanced';

export interface Pupil {
  id: string;
  name: string;
  age: number;
  classLevel: ClassLevel;
  parentId: string;
  parentName: string;
  selectedTeacherId: TeacherId;
  learningLevel: LearningSupportLevel;
  avatarIcon: string;
  avatarUrl?: string;
  starsEarned: number;
  totalLessonsCompleted: number;
  joinedAt: string;
}
