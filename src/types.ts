export type UserRole = 'pupil' | 'parent' | 'teacher' | 'admin';

export type ClassLevel =
  | 'Primary 1'
  | 'Primary 2'
  | 'Primary 3'
  | 'Primary 4'
  | 'Primary 5'
  | 'Primary 6';

export type TermName = 'First Term' | 'Second Term' | 'Third Term';

export type SubjectName =
  | 'Mathematics'
  | 'English Language'
  | 'Basic Science'
  | 'Social Studies'
  | 'Creative Art'
  | 'Computer Studies'
  | 'Religious Studies';

export type MasteryStatus = 'MASTERED' | 'DEVELOPING' | 'NEEDS_SUPPORT' | 'INTERVENTION_REQUIRED';

export type LessonPhase =
  | 'welcome_revision' // 5 mins: Introduction and revision
  | 'introduction' // Introduction
  | 'teaching_explanation' // 15 mins: AI teacher explanation
  | 'teaching_aid_demo' // 10 mins: Teaching aid demonstration
  | 'guided_practice' // 10 mins: Practice activity
  | 'assessment' // 5 mins: Assessment
  | 'feedback_recommendation'; // Summary & Parent Report

export type TeacherId = 'teacher_funmi' | 'teacher_amaka' | 'teacher_tunde';

export type VoicePattern = 'nigerian' | 'phonics';

export interface TeacherProfile {
  id: TeacherId;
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
  systemPrompt?: string;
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
  | 'story_reader'
  | 'naira_currency'
  | 'science_model'
  | 'social_studies_map'
  | 'computer_keyboard';

export interface TeachingAidConfig {
  id: string;
  type: TeachingAidType;
  title: string;
  description: string;
  interactiveData: Record<string, any>;
  culturalContext?: string;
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
  patientRemediation: string; // Nigerian contextual guidance: "Good try! Remember in our market..."
  nigerianContext?: string;
}

export interface LessonPhaseContent {
  phase: LessonPhase;
  phaseNumber: number;
  title: string;
  durationMinutes: number; // 5, 15, 10, 10, 5
  teacherScript: string;
  keyPoints: string[];
  teachingAid?: TeachingAidConfig;
  guidedQuestions?: InteractiveQuestion[];
  whiteboardNotes?: string[];
  nigerianExamples?: string[];
}

export interface Lesson {
  id: string;
  classLevel: ClassLevel;
  term: number | string; // 1, 2, 3 or 'First Term'
  week: number;
  subject: SubjectName;
  topic: string;
  subTopic?: string;
  learningObjectives: string[];
  phases: Partial<Record<LessonPhase, LessonPhaseContent>> & Record<string, any>;
  assessmentQuestions: InteractiveQuestion[];
  standardDurationMinutes: number; // 45 minutes
}

export type LearningSupportLevel =
  | 'Beginner'
  | 'Intermediate'
  | 'Needs Extra Support'
  | 'On Track'
  | 'Advanced';

export interface Pupil {
  id: string;
  parentId: string;
  name: string;
  age: number;
  classLevel: ClassLevel;
  learningLevel: LearningSupportLevel;
  selectedTeacherId: TeacherId;
  voicePattern?: VoicePattern; // 'nigerian' (Real Nigerian Voice) | 'phonics' (Phonics Enunciation Voice)
  avatarSeed: string;
  avatarUrl?: string;
  starsCount?: number;
  completedLessonsCount?: number;
  learningPace?: 'patient_slow' | 'standard' | 'accelerated';
  createdAt: string;
  lastActiveAt?: string;
}

export interface ParentProfile {
  id: string;
  email: string;
  fullName: string;
  phoneNumber?: string;
  stateOfResidence?: string;
  childrenCount: number;
  childrenIds: string[];
  preferredLanguage?: string;
  defaultVoicePattern?: VoicePattern;
  whatsappReportsEnabled?: boolean;
  subscriptionTier?: 'free_trial' | 'standard_monthly' | 'family_term' | 'annual_vip';
  subscriptionExpiresAt?: string;
  createdAt: string;
}

export interface PupilProgress {
  id: string;
  pupilId: string;
  parentId?: string;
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

export interface AssessmentResult {
  id: string;
  pupilId: string;
  parentId?: string;
  lessonId: string;
  subject: SubjectName;
  topic: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  masteryStatus: MasteryStatus;
  timeSpentSeconds: number;
  answers: {
    questionId: string;
    selectedOptionId: string;
    isCorrect: boolean;
    timeTakenSeconds: number;
  }[];
  diagnosticBreakdown?: {
    conceptMastery: number; // %
    speedAccuracyRatio: number;
    recommendedRemediationTopic?: string;
  };
  completedAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  currentPupilId?: string;
  parentProfile?: ParentProfile;
}

export interface CurriculumTopicSummary {
  week: number;
  topic: string;
  subject: SubjectName;
  classLevel: ClassLevel;
  term: number | string;
  lessonId: string;
  durationMinutes?: number;
}

export * from './types/index';

