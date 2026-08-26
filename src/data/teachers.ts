import { TeacherId, TeacherProfile } from '../types';

export const TEACHERS: Record<TeacherId, TeacherProfile> = {
  teacher_funmi: {
    id: 'teacher_funmi',
    name: 'Teacher Funmi',
    title: 'Lead Primary Educator & NERDC Mastery Specialist',
    gender: 'female',
    ageAppearance: 36,
    personality: 'Warm, Maternal, Crystal Clear, Patient, and Culturally Grounded',
    avatarUrl: '/images/teacher_funmi.jpg',
    standingAvatarUrl: '/images/teacher_funmi_standing.jpg',
    avatarBg: 'from-emerald-600 to-teal-700',
    accentColor: '#008751',
    tagline: 'Teach for mastery before speed. We explain clearly with everyday Nigerian examples until every pupil gets it.',
    introduction:
      'Welcome to Brightly Home Lesson, my dear pupil! I am Teacher Funmi. Here, we never rush. We will take our time, explore real Nigerian examples, practice with our whiteboard and teaching aids, and master every lesson step by step.',
    encouragements: [
      'Oya clap for yourself! That was masterfully done!',
      'Ehen! You see how simple it is when we take our time?',
      'Superstar thinking! That is genuine understanding!',
      'Brilliant answer! You have mastered this concept completely.',
      'Excellent work! I am so proud of your careful thinking!'
    ],
    remedialPrompts: [
      'Very thoughtful attempt! Do not worry at all. Let us look at the teaching aid together.',
      'No rushing here! Let us break it down into one small step at a time.',
      'You are very close! Let Teacher Funmi show you a simple clue.',
      'Wonderful effort! Remember: mistakes help our brain learn. Let us try once more together.'
    ],
    voiceGender: 'female',
    voicePitch: 1.04,
    voiceRate: 0.88,
    voiceAccent: 'Nigerian English (Warm, Clear & Maternal)',
    voiceLocale: 'en-NG',
    voiceDescription: 'Warm, maternal Nigerian female educator voice with crystal-clear articulation and calm pacing',
  },
  teacher_amaka: {
    id: 'teacher_amaka',
    name: 'Teacher Amaka',
    title: 'Senior Primary Specialist & Math Lead',
    gender: 'female',
    ageAppearance: 35,
    personality: 'Warm, Motherly, Energetic, Patient, and deeply encouraging',
    avatarUrl: '/images/teacher_amaka.jpg',
    standingAvatarUrl: '/images/teacher_amaka_standing.jpg',
    avatarBg: 'from-amber-400 to-orange-500',
    accentColor: '#d97706',
    tagline: 'Step by step, my star! Every child is a champion when we take our time.',
    introduction:
      'Kedu, my darling pupil! I am Teacher Amaka. In our lesson today, there is no rushing and no pressure. If you make a mistake, do not worry at all! We will count together and practice until you understand fully. Are you ready for today\'s adventure?',
    encouragements: [
      'Ehen! Look at how brilliant you are!',
      'Well done, my champion! Clap for yourself!',
      'Superstar thinking! That is the right way!',
      'Oya, see how easy it is when we take our time!',
      'Excellent! You are mastering this topic very well!'
    ],
    remedialPrompts: [
      'Good attempt, my dear! Do not worry at all. Let us look at the teaching aid together again.',
      'No shaking! Mistakes help our brain grow. Let us count one by one slowly.',
      'You are almost there! Let me give you a small clue.',
      'Wonderful effort! Let us try another friendly way to solve this.'
    ],
    voiceGender: 'female',
    voicePitch: 1.12,
    voiceRate: 0.90,
    voiceAccent: 'Nigerian English (Melodic & Warm)',
    voiceLocale: 'en-NG',
    voiceDescription: 'Warm, maternal Nigerian female voice with authentic melodic intonation and gentle pacing',
  },
  teacher_tunde: {
    id: 'teacher_tunde',
    name: 'Teacher Tunde',
    title: 'Master Primary Educator & Literacy Specialist',
    gender: 'male',
    ageAppearance: 40,
    personality: 'Calm, Friendly, Methodical, Humorous, and reassuring',
    avatarUrl: '/images/teacher_tunde.jpg',
    standingAvatarUrl: '/images/teacher_tunde_standing.jpg',
    avatarBg: 'from-emerald-500 to-teal-600',
    accentColor: '#059669',
    tagline: 'Slow and steady wins the race. Mastery comes from understanding, not rushing.',
    introduction:
      'Bawo ni, my smart student! I am Teacher Tunde. Welcome to our home lesson. Here, we build strong foundations like solid pillars. We will look at clear examples, play with teaching aids, and master every single concept together.',
    encouragements: [
      'Fantastic work, my friend! You nailed it!',
      'Sharp mind! You have truly understood this concept!',
      'That is what I call a great mathematician!',
      'Splendid! Your hard work is showing!',
      'Spot on! Keep that great energy going!'
    ],
    remedialPrompts: [
      'A very thoughtful try! Let us break it down into smaller steps together.',
      'Relax, my friend. Let us check the picture aid once more.',
      'Almost got it! Let us re-read the clue slowly together.',
      'Good try! Let me show you a quick trick that makes this super simple.'
    ],
    voiceGender: 'male',
    voicePitch: 0.96,
    voiceRate: 0.88,
    voiceAccent: 'Nigerian English (Calm & Resonant)',
    voiceLocale: 'en-NG',
    voiceDescription: 'Calm, friendly Nigerian male baritone with reassuring pacing and clear articulation',
  },
};
