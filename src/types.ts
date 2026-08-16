export type UserRole = 'pupil' | 'parent' | 'admin';

export type ClassLevel = 'Primary 1' | 'Primary 2';

export type SubjectName = 'Mathematics' | 'English Language';

export type MasteryStatus = 'MASTERED' | 'DEVELOPING' | 'NEEDS_SUPPORT' | 'INTERVENTION_REQUIRED';

export type LessonPhase =
  | 'welcome_revision' // Part 1 (5 mins)
  | 'introduction' // Part 2 (10 mins)
  | 'teaching_explanation' // Part 3 (10 mins)
  | 'guided_practice' // Part 4 (10 mins)
  | 'assessment' // Part 5 (5 mins)
  | 'feedback_recommendation'; // Part 6 (5 mins)

export interface TeacherProfile {
  id: 'teacher_amaka' | 'teacher_tunde';
  name: string;
  title: string;
  gender: 'female' | 'male';
  ageAppearance: number;
  personality: string;
  avatarUrl: string;
  standingAvatarUrl?: string;
  avatarBg: string;
  accentColor: string;
  tagline: string;
  introduction: string;
  encouragements: string[];
  remedialPrompts: string[];
  voiceGender: 'female' | 'male';
  voicePitch: number;
  voiceRate: number;
  voiceAccent?: string;
  voiceLocale?: string;
  voiceDescription?: string;
}

export type TeachingAidType =
  | 'number_chart'
  | 'counters'
  | 'place_value'
  | 'number_line'
  | 'shapes_objects'
  | 'ordering_ladder'
  | 'phonics_cards'
  | 'word_family'
  | 'sentence_builder'
  | 'story_reader';

export interface TeachingAidConfig {
  id: string;
  type: TeachingAidType;
  title: string;
  description: string;
  interactiveData: Record<string, any>;
}

export interface QuestionOption {
  id: string;
  text: string;
  visualAidUrl?: string;
  explanation?: string;
}

export interface InteractiveQuestion {
  id: string;
  prompt: string;
  subPrompt?: string;
  questionType: 'multiple_choice' | 'counting_interactive' | 'word_match' | 'fill_in_blank';
  options: QuestionOption[];
  correctOptionId: string;
  teachingAidRef?: TeachingAidConfig;
  hint: string;
  patientRemediation: string; // "Good attempt! Let's count again together..."
}

export interface LessonPhaseContent {
  phase: LessonPhase;
  phaseNumber: number;
  title: string;
  durationMinutes: number;
  teacherScript: string;
  keyPoints: string[];
  teachingAid?: TeachingAidConfig;
  guidedQuestions?: InteractiveQuestion[];
}

export interface Lesson {
  id: string;
  classLevel: ClassLevel;
  term: number;
  week: number;
  subject: SubjectName;
  topic: string;
  subTopic?: string;
  learningObjectives: string[];
  phases: Record<LessonPhase, LessonPhaseContent>;
  assessmentQuestions: InteractiveQuestion[];
  standardDurationMinutes: number; // 45 minutes
}

export type LearningSupportLevel = 'Beginner' | 'Intermediate' | 'Needs Extra Support' | 'On Track' | 'Advanced';

export interface Pupil {
  id: string;
  parentId: string;
  name: string;
  age: number;
  classLevel: ClassLevel;
  learningLevel: LearningSupportLevel;
  selectedTeacherId: 'teacher_amaka' | 'teacher_tunde';
  avatarSeed: string;
  createdAt: string;
}

export interface PupilProgress {
  id: string;
  pupilId: string;
  lessonId: string;
  subject: SubjectName;
  topic: string;
  week: number;
  classLevel: ClassLevel;
  score: number; // 0 to 100
  correctCount: number;
  totalQuestions: number;
  masteryStatus: MasteryStatus;
  attempts: number;
  weakAreas: string[];
  strongAreas: string[];
  completedAt: string;
  teacherFeedback: string;
  actionRecommendation: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  currentPupilId?: string;
}

export interface CurriculumTopicSummary {
  week: number;
  topic: string;
  subject: SubjectName;
  classLevel: ClassLevel;
  term: number;
  lessonId: string;
}
