import { ClassLevel } from './pupil';
import { SubjectName, TermName } from './curriculum';

export type LessonPhase =
  | 'welcome_revision'
  | 'introduction'
  | 'teaching_explanation'
  | 'guided_practice'
  | 'assessment'
  | 'feedback_recommendation';

export type TeachingAidType =
  | 'counters_fruits'
  | 'counters_objects'
  | 'place_value_blocks'
  | 'number_line'
  | 'phonics_blender'
  | 'letter_flashcards'
  | 'naira_currency'
  | 'science_diagram';

export interface TeachingAidConfig {
  id: string;
  type: TeachingAidType;
  title: string;
  instructions: string;
  defaultData?: any;
}

export interface InteractiveQuestion {
  id: string;
  prompt: string;
  subPrompt?: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
    feedbackText: string;
    remediationTip?: string;
  }[];
  teachingAidRef?: TeachingAidConfig;
  hint?: string;
}

export interface LessonPhaseContent {
  title: string;
  durationMinutes: number;
  teacherScript: string;
  keyPoints?: string[];
  whiteboardNotes?: string[];
  teachingAid?: TeachingAidConfig;
  interactiveChallenge?: InteractiveQuestion;
}

export interface Lesson {
  id: string;
  topic: string;
  subTopic?: string;
  subject: SubjectName;
  classLevel: ClassLevel;
  term: TermName;
  week: number;
  learningObjectives: string[];
  prerequisiteConcept?: string;
  phases: {
    welcome_revision: LessonPhaseContent;
    introduction: LessonPhaseContent;
    teaching_explanation: LessonPhaseContent;
    guided_practice: LessonPhaseContent;
    assessment: LessonPhaseContent;
    feedback_recommendation: LessonPhaseContent;
  };
  practiceQuestions: InteractiveQuestion[];
  assessmentQuestions: InteractiveQuestion[];
}

export type TeacherId = 'teacher_funmi' | 'teacher_amaka' | 'teacher_tunde';

export interface TeacherProfile {
  id: TeacherId;
  name: string;
  title: string;
  gender: 'female' | 'male';
  ageAppearance: number;
  personality: string;
  avatarUrl: string;
  standingAvatarUrl: string;
  avatarBg: string;
  accentColor: string;
  tagline: string;
  introduction: string;
  encouragements: string[];
  remedialPrompts: string[];
  voiceGender: 'female' | 'male';
  voicePitch: number;
  voiceRate: number;
  voiceAccent: string;
  voiceLocale: string;
  voiceDescription: string;
}
