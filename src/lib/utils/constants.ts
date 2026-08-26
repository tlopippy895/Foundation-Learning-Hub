export const APP_NAME = 'Brightly Home Lesson';
export const APP_TAGLINE = 'Learn. Understand. Practice. Master.';
export const APP_MOTTO = 'Teach for Mastery Before Speed';
export const APP_CORE_PHILOSOPHY = 'Teach for Mastery Before Speed.';
export const PARENT_FACING_MESSAGE = 'Helping your child understand what they learn in school — one lesson at a time.';
export const CHILD_FACING_MESSAGE = 'Learn at your own pace. Try again. Ask questions. Master it.';
export const CHILD_FACING_STEPS = [
  'Learn at your own pace.',
  'Try again.',
  'Ask questions.',
  'Master it.',
] as const;
export const CURRICULUM_STANDARDS = 'Nigerian Educational Research and Development Council (NERDC)';

export const COLOR_SYSTEM = {
  primaryBackground: {
    hex: '#E3F2FD',
    name: 'Soft Sky Blue',
    role: 'Primary Background',
    className: 'bg-[#E3F2FD]',
  },
  primaryAccent: {
    hex: '#FFD54F',
    name: 'Sunshine Yellow',
    role: 'Primary Accent',
    className: 'bg-[#FFD54F]',
    textClassName: 'text-[#FFD54F]',
  },
  successMastery: {
    hex: '#A5D6A7',
    name: 'Mint Green',
    role: 'Success / Mastery',
    className: 'bg-[#A5D6A7]',
    textClassName: 'text-[#2E7D32]',
  },
  practiceTryAgain: {
    hex: '#FFB74D',
    name: 'Warm Orange',
    role: 'Practice / Try Again',
    className: 'bg-[#FFB74D]',
    textClassName: 'text-[#E65100]',
  },
} as const;

export const LESSON_PHASE_DURATIONS = {
  welcome_revision: 5,
  introduction: 5,
  teaching_explanation: 15,
  teaching_aid_demo: 10,
  guided_practice: 10,
  assessment: 5,
  feedback_recommendation: 5,
};

export const NIGERIAN_SUBJECTS = [
  'Mathematics',
  'English Language',
  'Basic Science',
  'Social Studies',
  'Creative Art',
  'Computer Studies',
  'Religious Studies',
] as const;
