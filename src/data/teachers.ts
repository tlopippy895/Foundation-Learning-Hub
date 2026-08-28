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
    nigerianPattern: {
      name: 'Nigerian Primary Teacher Tone',
      badge: '🇳🇬 Classroom Warmth & Relatable Cadence',
      description: 'Warm, motherly, and reassuring Nigerian accent with encouraging classroom expressions ("Ehen!", "Oya, let us count together"). Explains concepts with relatable Nigerian illustrations like Naira, mangoes, and market bundles.',
      sampleScript: 'Ehen! Welcome to our home lesson, my brilliant star. I am Teacher Funmi. Look at the whiteboard. If Chidi buys four sweet oranges and Amina brings three more, oya, how many oranges do we have altogether? Let us count them one by one!',
      pitch: 1.04,
      rate: 0.88,
      locale: 'en-NG',
      accent: 'Nigerian English (Warm & Maternal)',
      encouragements: [
        'Ehen! Look at how smart you are!',
        'Oya clap for yourself! That was masterfully done!',
        'Superstar thinking! You got it right!'
      ]
    },
    phonicsPattern: {
      name: 'Phonics Tone',
      badge: '🔤 Received Pronunciation & Pure Phonemes',
      description: 'Crisp, methodical Received Pronunciation (RP) designed specifically for pure phoneme isolation, clear vowel articulation, consonant blending, and international diction.',
      sampleScript: 'Hello, superstar reader. Let us isolate our letter sounds carefully. Listen to the first sound in the word sun: /s/... /u/... /n/. When we blend them smoothly together, we read the word: sun! Now say it with me.',
      pitch: 1.06,
      rate: 0.84,
      locale: 'en-GB',
      accent: 'Received Pronunciation (Crisp & Articulate)',
      encouragements: [
        'Splendid! Excellent phoneme isolation.',
        'Brilliant reading! You blended those sounds beautifully.',
        'Superb articulation! Keep reading with confidence.'
      ]
    }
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
    nigerianPattern: {
      name: 'Nigerian Primary Teacher Tone',
      badge: '🇳🇬 Melodic Warmth & Energetic Math Guide',
      description: 'Energetic, cheerful Nigerian classroom tone with melodic cadence and enthusiastic encouragement. Makes number bonds and arithmetic feel like a fun home celebration.',
      sampleScript: 'Kedu, my champion! I am Teacher Amaka. Today we are going to master our numbers without any shaking! Look at our ten blocks. If we add five more units, oya, what is our total? Excellent, it is fifteen!',
      pitch: 1.12,
      rate: 0.90,
      locale: 'en-NG',
      accent: 'Nigerian English (Melodic & Warm)',
      encouragements: [
        'Ehen! Look at my champion shining!',
        'Oya, see how simple mathematics is when we take our time!',
        'Superstar! You are doing amazingly well!'
      ]
    },
    phonicsPattern: {
      name: 'Phonics Tone',
      badge: '🔤 Structured Enunciation & Clear Cadence',
      description: 'Methodical British English Received Pronunciation with rhythmic sentence structures, precise syllable divisions, and clear consonant finishes.',
      sampleScript: 'Welcome, young scholar. Let us read this sentence with crystal clarity. The quick brown fox jumps over the lazy dog. Notice each vowel sound: /a/, /e/, /i/, /o/, /u/. Remarkable job!',
      pitch: 1.10,
      rate: 0.85,
      locale: 'en-GB',
      accent: 'British Received Pronunciation (Clear & Melodic)',
      encouragements: [
        'Remarkable clarity! That was spot on.',
        'Magnificent enunciation, my star.',
        'Outstanding work! Your pronunciation is sharp.'
      ]
    }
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
    nigerianPattern: {
      name: 'Nigerian Primary Teacher Tone',
      badge: '🇳🇬 Calm Baritone & Solid Nigerian Foundations',
      description: 'Calm, resonant Nigerian male teacher voice with reassuring, methodical pacing and friendly local expressions ("Bawo ni", "Sharp mind!"). Builds deep confidence in literacy and logic.',
      sampleScript: 'Bawo ni, my smart student! I am Teacher Tunde. In our lesson today, we take our time to understand the principle completely. Look at this sentence: The farmer took five yam tubers to the market. Let us find the noun together. Sharp mind!',
      pitch: 0.96,
      rate: 0.88,
      locale: 'en-NG',
      accent: 'Nigerian English (Calm & Resonant)',
      encouragements: [
        'Sharp mind! You got it right on the spot!',
        'Fantastic reasoning, my friend! Keep it up!',
        'Solid mastery! That is true understanding.'
      ]
    },
    phonicsPattern: {
      name: 'Phonics Tone',
      badge: '🔤 Clean British English & Word Family Diction',
      description: 'Resonant, crisp British English phonics modeling. Emphasizes word families (-at, -op, -ing), root words, prefixes, and grammatical structure with calm composure.',
      sampleScript: 'Good day, scholar. Let us explore the /a/ /t/ word family. When we combine /c/ with /at/, we create cat. When we combine /b/ with /at/, we create bat. Splendid enunciation!',
      pitch: 0.98,
      rate: 0.84,
      locale: 'en-GB',
      accent: 'British Received Pronunciation (Deep & Articulate)',
      encouragements: [
        'Splendid diction! You articulated every sound.',
        'Spot on, scholar! That was wonderfully read.',
        'Brilliant phonetic awareness! Keep going.'
      ]
    }
  },
};
