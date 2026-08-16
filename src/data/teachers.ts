import { TeacherProfile } from '../types';
import teacherAmakaAvatar from '../assets/images/teacher_amaka_avatar_1786881990192.jpg';
import teacherTundeAvatar from '../assets/images/teacher_tunde_avatar_1786882002576.jpg';
import teacherAmakaStanding from '../assets/images/teacher_amaka_standing_1786890092484.jpg';
import teacherTundeStanding from '../assets/images/teacher_tunde_standing_1786890109883.jpg';

export const TEACHERS: Record<'teacher_amaka' | 'teacher_tunde', TeacherProfile> = {
  teacher_amaka: {
    id: 'teacher_amaka',
    name: 'Teacher Amaka',
    title: 'Senior Primary Specialist & Math Lead',
    gender: 'female',
    ageAppearance: 35,
    personality: 'Warm, Motherly, Energetic, Patient, and deeply encouraging',
    avatarUrl: teacherAmakaAvatar,
    standingAvatarUrl: teacherAmakaStanding,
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
    avatarUrl: teacherTundeAvatar,
    standingAvatarUrl: teacherTundeStanding,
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
