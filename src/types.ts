export type UserRole = 'pupil' | 'parent' | 'teacher' | 'admin';

export type ClassCode = 'P1' | 'P2' | 'P3' | 'P4' | 'P5' | 'P6';

export type ClassLevel =
  | 'Primary 1'
  | 'Primary 2'
  | 'Primary 3'
  | 'Primary 4'
  | 'Primary 5'
  | 'Primary 6';

export interface PrimaryGradeRecord {
  id: number;
  code: ClassCode;
  name: ClassLevel;
  ageRange?: string;
  badge?: string;
}

export const PRIMARY_GRADES: PrimaryGradeRecord[] = [
  { id: 1, code: 'P1', name: 'Primary 1', ageRange: '5 - 6 years', badge: 'Foundational Stage' },
  { id: 2, code: 'P2', name: 'Primary 2', ageRange: '6 - 7 years', badge: 'Building Stage' },
  { id: 3, code: 'P3', name: 'Primary 3', ageRange: '7 - 8 years', badge: 'Core Mastery' },
  { id: 4, code: 'P4', name: 'Primary 4', ageRange: '8 - 9 years', badge: 'Intermediate Stage' },
  { id: 5, code: 'P5', name: 'Primary 5', ageRange: '9 - 10 years', badge: 'Senior Preparatory' },
  { id: 6, code: 'P6', name: 'Primary 6', ageRange: '10 - 11 years', badge: 'National Common Entrance' },
];

export function getClassLevelByCode(code: string): ClassLevel {
  const normalized = code.trim().toUpperCase();
  const found = PRIMARY_GRADES.find((g) => g.code === normalized);
  if (found) return found.name;
  if (normalized === '1' || normalized === 'PRIMARY 1' || normalized === 'PRIMARY1') return 'Primary 1';
  if (normalized === '2' || normalized === 'PRIMARY 2' || normalized === 'PRIMARY2') return 'Primary 2';
  if (normalized === '3' || normalized === 'PRIMARY 3' || normalized === 'PRIMARY3') return 'Primary 3';
  if (normalized === '4' || normalized === 'PRIMARY 4' || normalized === 'PRIMARY4') return 'Primary 4';
  if (normalized === '5' || normalized === 'PRIMARY 5' || normalized === 'PRIMARY5') return 'Primary 5';
  if (normalized === '6' || normalized === 'PRIMARY 6' || normalized === 'PRIMARY6') return 'Primary 6';
  return 'Primary 1';
}

export function getClassCodeByName(name: string): ClassCode {
  const normalized = name.trim().toLowerCase();
  const found = PRIMARY_GRADES.find((g) => g.name.toLowerCase() === normalized || g.code.toLowerCase() === normalized);
  return found ? found.code : 'P1';
}

export function getGradeById(id: number | string): PrimaryGradeRecord {
  const num = Number(id);
  const found = PRIMARY_GRADES.find((g) => g.id === num);
  return found || PRIMARY_GRADES[0];
}

export type TermName = 'First Term' | 'Second Term' | 'Third Term';

export type TermNumber = 1 | 2 | 3;
export type TermStatus = 'Active' | 'Upcoming' | 'Completed' | 'Archived';

export interface AcademicTerm {
  id: string;
  name: TermName;
  term_number: TermNumber;
  class_id: ClassCode | string;
  subject_id: string;
  curriculum_version_id: CurriculumVersionCode | string;
  start_date: string;
  end_date: string;
  status: TermStatus;
  period?: string;
}

export const ACADEMIC_TERMS: AcademicTerm[] = [
  {
    id: 'term-1',
    name: 'First Term',
    term_number: 1,
    class_id: 'P1',
    subject_id: 'ALL',
    curriculum_version_id: 'NERDC-REV-2025',
    start_date: '2025-09-08',
    end_date: '2025-12-12',
    status: 'Completed',
    period: 'September - December',
  },
  {
    id: 'term-2',
    name: 'Second Term',
    term_number: 2,
    class_id: 'P1',
    subject_id: 'ALL',
    curriculum_version_id: 'NERDC-REV-2025',
    start_date: '2026-01-05',
    end_date: '2026-04-03',
    status: 'Active',
    period: 'January - April',
  },
  {
    id: 'term-3',
    name: 'Third Term',
    term_number: 3,
    class_id: 'P1',
    subject_id: 'ALL',
    curriculum_version_id: 'NERDC-REV-2025',
    start_date: '2026-04-27',
    end_date: '2026-07-24',
    status: 'Upcoming',
    period: 'April - July',
  },
];

export function getTermByNumber(termNumber: number): AcademicTerm {
  const found = ACADEMIC_TERMS.find((t) => t.term_number === termNumber);
  return found || ACADEMIC_TERMS[0];
}

export function getTermByName(name: string): AcademicTerm {
  const normalized = name.trim().toLowerCase();
  const found = ACADEMIC_TERMS.find((t) => t.name.toLowerCase() === normalized);
  return found || ACADEMIC_TERMS[0];
}

export function getActiveTerm(): AcademicTerm {
  const found = ACADEMIC_TERMS.find((t) => t.status === 'Active');
  return found || ACADEMIC_TERMS[1];
}

export interface AcademicWeek {
  week_number: number;
  week_label: string;
  start_date: string;
  end_date: string;
  is_revision_week: boolean;
  is_assessment_week: boolean;
  class_id?: string;
  subject_id?: string;
  term_number?: number;
  topic_title?: string;
}

export type CurriculumWeek = AcademicWeek;

export const PRIMARY_1_MATH_FIRST_TERM_WEEKS: AcademicWeek[] = [
  {
    week_number: 1,
    week_label: 'Week 1',
    start_date: '2025-09-08',
    end_date: '2025-09-12',
    is_revision_week: false,
    is_assessment_week: false,
    class_id: 'P1',
    subject_id: 'MATH',
    term_number: 1,
    topic_title: 'Numbers and Numeration (1 to 20)',
  },
  {
    week_number: 2,
    week_label: 'Week 2',
    start_date: '2025-09-15',
    end_date: '2025-09-19',
    is_revision_week: false,
    is_assessment_week: false,
    class_id: 'P1',
    subject_id: 'MATH',
    term_number: 1,
    topic_title: 'Counting in 2s, 3s, 5s and 10s',
  },
  {
    week_number: 3,
    week_label: 'Week 3',
    start_date: '2025-09-22',
    end_date: '2025-09-26',
    is_revision_week: false,
    is_assessment_week: false,
    class_id: 'P1',
    subject_id: 'MATH',
    term_number: 1,
    topic_title: 'Place Value (Tens and Units)',
  },
  {
    week_number: 4,
    week_label: 'Week 4',
    start_date: '2025-09-29',
    end_date: '2025-10-03',
    is_revision_week: false,
    is_assessment_week: false,
    class_id: 'P1',
    subject_id: 'MATH',
    term_number: 1,
    topic_title: 'Basic Addition using Counting Objects (1 to 20)',
  },
  {
    week_number: 5,
    week_label: 'Week 5',
    start_date: '2025-10-06',
    end_date: '2025-10-10',
    is_revision_week: false,
    is_assessment_week: false,
    class_id: 'P1',
    subject_id: 'MATH',
    term_number: 1,
    topic_title: 'Subtraction using Concrete Objects & Cross-Outs',
  },
  {
    week_number: 6,
    week_label: 'Week 6',
    start_date: '2025-10-13',
    end_date: '2025-10-17',
    is_revision_week: false,
    is_assessment_week: false,
    class_id: 'P1',
    subject_id: 'MATH',
    term_number: 1,
    topic_title: 'Introduction to 2D Shapes: Circle, Triangle, Square & Rectangle',
  },
  {
    week_number: 7,
    week_label: 'Week 7',
    start_date: '2025-10-20',
    end_date: '2025-10-24',
    is_revision_week: false,
    is_assessment_week: true,
    class_id: 'P1',
    subject_id: 'MATH',
    term_number: 1,
    topic_title: 'Mid-Term Assessment & Continuous Evaluation',
  },
  {
    week_number: 8,
    week_label: 'Week 8',
    start_date: '2025-10-27',
    end_date: '2025-10-31',
    is_revision_week: false,
    is_assessment_week: false,
    class_id: 'P1',
    subject_id: 'MATH',
    term_number: 1,
    topic_title: 'Comparing and Ordering Numbers (Greater than & Less than)',
  },
  {
    week_number: 9,
    week_label: 'Week 9',
    start_date: '2025-11-03',
    end_date: '2025-11-07',
    is_revision_week: false,
    is_assessment_week: false,
    class_id: 'P1',
    subject_id: 'MATH',
    term_number: 1,
    topic_title: 'Open Sentences & Missing Numbers in Addition',
  },
  {
    week_number: 10,
    week_label: 'Week 10',
    start_date: '2025-11-10',
    end_date: '2025-11-14',
    is_revision_week: false,
    is_assessment_week: false,
    class_id: 'P1',
    subject_id: 'MATH',
    term_number: 1,
    topic_title: 'Money: Identification of Nigerian Coins & Naira Notes',
  },
  {
    week_number: 11,
    week_label: 'Week 11',
    start_date: '2025-11-17',
    end_date: '2025-11-21',
    is_revision_week: true,
    is_assessment_week: false,
    class_id: 'P1',
    subject_id: 'MATH',
    term_number: 1,
    topic_title: 'Term Revision Part I: Numbers, Operations & Concrete Manipulatives',
  },
  {
    week_number: 12,
    week_label: 'Week 12',
    start_date: '2025-11-24',
    end_date: '2025-11-28',
    is_revision_week: true,
    is_assessment_week: false,
    class_id: 'P1',
    subject_id: 'MATH',
    term_number: 1,
    topic_title: 'Term Revision Part II: Shapes, Money & Problem Solving Drills',
  },
  {
    week_number: 13,
    week_label: 'Week 13',
    start_date: '2025-12-01',
    end_date: '2025-12-05',
    is_revision_week: false,
    is_assessment_week: true,
    class_id: 'P1',
    subject_id: 'MATH',
    term_number: 1,
    topic_title: 'End-of-Term Examination & Unified Mastery Assessment',
  },
];

export function getWeeksForTerm(termNumber: number = 1): AcademicWeek[] {
  if (termNumber === 1) {
    return PRIMARY_1_MATH_FIRST_TERM_WEEKS;
  }
  const term = getTermByNumber(termNumber);
  const start = new Date(term.start_date);
  
  return Array.from({ length: 13 }, (_, i) => {
    const weekNum = i + 1;
    const weekStart = new Date(start);
    weekStart.setDate(start.getDate() + i * 7);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 4);

    const isRevision = weekNum === 11 || weekNum === 12;
    const isAssessment = weekNum === 7 || weekNum === 13;

    return {
      week_number: weekNum,
      week_label: `Week ${weekNum}`,
      start_date: weekStart.toISOString().split('T')[0],
      end_date: weekEnd.toISOString().split('T')[0],
      is_revision_week: isRevision,
      is_assessment_week: isAssessment,
      term_number: termNumber,
    };
  });
}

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

export type CurriculumVersionCode = 'NERDC-REV-2025' | 'NERDC-OLD';
export type CurriculumVersionStatus = 'Active' | 'Archived';

export interface CurriculumVersion {
  code: CurriculumVersionCode;
  name: string;
  status: CurriculumVersionStatus;
  description?: string;
  isDefault?: boolean;
}

export const CURRICULUM_VERSIONS: CurriculumVersion[] = [
  {
    code: 'NERDC-REV-2025',
    name: 'Revised 9-Year Basic Education Curriculum',
    status: 'Active',
    description: 'Current national curriculum framework approved by the NERDC for Nigerian Primary schools.',
    isDefault: true,
  },
  {
    code: 'NERDC-OLD',
    name: 'Previous Basic Education Curriculum',
    status: 'Archived',
    description: 'Prior edition of the 9-Year Basic Education Curriculum.',
    isDefault: false,
  },
];

export function getActiveCurriculumVersion(): CurriculumVersion {
  return CURRICULUM_VERSIONS.find((v) => v.status === 'Active') || CURRICULUM_VERSIONS[0];
}

export function getCurriculumVersionByCode(code: string): CurriculumVersion {
  const normalized = code.trim().toUpperCase();
  const found = CURRICULUM_VERSIONS.find((v) => v.code === normalized);
  return found || CURRICULUM_VERSIONS[0];
}

export interface GroqNerdcSyncStatus {
  connected: boolean;
  model: string;
  provider: 'Groq Cloud' | 'Gemini Fallback' | 'Offline Ready';
  latencyMs?: number;
  lastSyncedAt?: string;
  nerdcCurriculumVersion: string;
  totalSubjects: number;
  totalTopics: number;
  aiEngineNote?: string;
}

export interface NerdcSubjectUpdatePayload {
  name: string;
  code: string;
  icon: string;
  themeColor: string;
  description: string;
  concreteAids: string[];
  imageUrl?: string;
  weeklyTopics?: {
    term: 1 | 2 | 3;
    week: number;
    topic: string;
    learningGoal: string;
    nigerianAid: string;
  }[];
}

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

export interface TeacherTonePattern {
  name: string;
  badge: string;
  description: string;
  sampleScript: string;
  pitch: number;
  rate: number;
  locale: string;
  accent: string;
  encouragements: string[];
}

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
  nigerianPattern?: TeacherTonePattern;
  phonicsPattern?: TeacherTonePattern;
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
  // 1. Curriculum Version
  curriculumVersion?: string; // e.g. "NERDC Revised 9-Year BEC"
  // 2. Class Level
  classLevel: ClassLevel;
  // 3. Subject
  subject: SubjectName;
  // 4. Term
  term: number | string; // 1, 2, 3 or 'First Term'
  // 5. Week
  week: number;
  // 6. Theme
  theme?: string;
  // 7. Topic
  topic: string;
  // 8. Subtopic
  subTopic?: string;
  subtopic?: string;
  // 9. Learning Outcome
  learningOutcome?: string;
  learningObjectives: string[];
  // 10. Performance Objective
  performanceObjectives?: string[];
  // 11. Competencies
  competencies?: string[];
  // 12. Content
  contentSummary?: string;
  // 13. Learning Activities
  learningActivities?: string[];
  // 14. Teaching Resources
  teachingResources?: string[];
  // 15. 45-Minute Lesson
  phases: Partial<Record<LessonPhase, LessonPhaseContent>> & Record<string, any>;
  standardDurationMinutes: number; // 45 minutes
  // 16. Practice
  practiceOverview?: string;
  // 17. Assessment
  assessmentQuestions: InteractiveQuestion[];
  // 18. Mastery
  masteryBenchmark?: string;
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
  // 1. Curriculum Version
  curriculumVersion?: string; // "NERDC Revised 9-Year BEC"
  // 2. Class Level
  classLevel: ClassLevel;
  // 3. Subject
  subject: SubjectName;
  // 4. Term
  term: number | string;
  // 5. Week
  week: number;
  // 6. Theme
  theme?: string;
  // 7. Topic
  topic: string;
  // 8. Subtopic
  subTopic?: string;
  subtopic?: string;
  // 9. Learning Outcome
  learningOutcome?: string;
  // 10. Performance Objective
  performanceObjectives?: string[];
  // 11. Competencies
  competencies?: string[];
  // 12. Content
  contentSummary?: string;
  // 13. Learning Activities
  learningActivities?: string[];
  // 14. Teaching Resources
  teachingResources?: string[];
  // 15. 45-Minute Lesson
  durationMinutes?: number;
  lessonId: string;
  // 16. Practice
  practiceOverview?: string;
  // 17. Assessment
  assessmentCount?: number;
  // 18. Mastery
  masteryBenchmark?: string;
}

export * from './types/index';

