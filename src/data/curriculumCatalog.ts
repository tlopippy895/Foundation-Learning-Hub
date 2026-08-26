import { ClassLevel, SubjectName, TermName, CurriculumTopicSummary } from '../types';

export interface SubjectMetadata {
  name: SubjectName;
  code: string;
  icon: string;
  themeColor: string;
  bgColor: string;
  description: string;
}

export const NIGERIAN_CURRICULUM_SUBJECTS: SubjectMetadata[] = [
  {
    name: 'Mathematics',
    code: 'MATH',
    icon: '🧮',
    themeColor: '#008751', // Nigerian Green
    bgColor: '#ECFDF5',
    description: 'Numbers, basic operations, shapes, place value, and Nigerian market word problems.',
  },
  {
    name: 'English Language',
    code: 'ENG',
    icon: '📚',
    themeColor: '#2563EB',
    bgColor: '#EFF6FF',
    description: 'Phonics, vocabulary, sentence building, reading comprehension, and Nigerian stories.',
  },
  {
    name: 'Basic Science',
    code: 'SCI',
    icon: '🔬',
    themeColor: '#059669',
    bgColor: '#F0FDF4',
    description: 'Living and non-living things, plants, animals, senses, energy, and weather in Nigeria.',
  },
  {
    name: 'Social Studies',
    code: 'SOC',
    icon: '🌍',
    themeColor: '#D97706',
    bgColor: '#FFFBEB',
    description: 'Family, culture, leadership, Nigerian geography, safety, and community values.',
  },
  {
    name: 'Creative Art',
    code: 'ART',
    icon: '🎨',
    themeColor: '#DB2777',
    bgColor: '#FDF2F8',
    description: 'Drawing, patterns, traditional Nigerian crafts, coloring, and indigenous music.',
  },
  {
    name: 'Computer Studies',
    code: 'COMP',
    icon: '💻',
    themeColor: '#7C3AED',
    bgColor: '#F5F3FF',
    description: 'Parts of computer, typing, safe mouse control, digital tools, and ICT in everyday life.',
  },
  {
    name: 'Religious Studies',
    code: 'CRS_IRS',
    icon: '🕊️',
    themeColor: '#0D9488',
    bgColor: '#F0FDFA',
    description: 'Moral values, kindness, respect for parents, love for neighbor, and peaceful coexistence.',
  },
];

export const PRIMARY_CLASS_LEVELS: { level: ClassLevel; ageRange: string; badge: string }[] = [
  { level: 'Primary 1', ageRange: '5 - 6 years', badge: 'Foundational Stage' },
  { level: 'Primary 2', ageRange: '6 - 7 years', badge: 'Building Stage' },
  { level: 'Primary 3', ageRange: '7 - 8 years', badge: 'Core Mastery' },
  { level: 'Primary 4', ageRange: '8 - 9 years', badge: 'Intermediate Stage' },
  { level: 'Primary 5', ageRange: '9 - 10 years', badge: 'Senior Preparatory' },
  { level: 'Primary 6', ageRange: '10 - 11 years', badge: 'National Common Entrance' },
];

export const SCHOOL_TERMS: { name: TermName; termNumber: number; period: string }[] = [
  { name: 'First Term', termNumber: 1, period: 'September - December' },
  { name: 'Second Term', termNumber: 2, period: 'January - April' },
  { name: 'Third Term', termNumber: 3, period: 'April - July' },
];

// Master curriculum directory for Primary 1 to 6
export const CURRICULUM_CATALOG: CurriculumTopicSummary[] = [
  // PRIMARY 1 - First Term
  { week: 1, topic: 'Numbers and Numeration (1 to 20)', subject: 'Mathematics', classLevel: 'Primary 1', term: 1, lessonId: 'p1_math_w1', durationMinutes: 45 },
  { week: 2, topic: 'Counting in 2s, 3s, 5s and 10s', subject: 'Mathematics', classLevel: 'Primary 1', term: 1, lessonId: 'p1_math_w2', durationMinutes: 45 },
  { week: 3, topic: 'Place Value (Tens and Units)', subject: 'Mathematics', classLevel: 'Primary 1', term: 1, lessonId: 'p1_math_w3', durationMinutes: 45 },
  { week: 4, topic: 'Basic Addition using Counting Objects (1 to 20)', subject: 'Mathematics', classLevel: 'Primary 1', term: 1, lessonId: 'p1_math_w4', durationMinutes: 45 },
  
  { week: 1, topic: 'Phonics: Letter Sounds and Blending (s, a, t, p, i, n)', subject: 'English Language', classLevel: 'Primary 1', term: 1, lessonId: 'p1_eng_w1', durationMinutes: 45 },
  { week: 2, topic: 'Simple Two & Three Letter Words (at, in, cat, pan)', subject: 'English Language', classLevel: 'Primary 1', term: 1, lessonId: 'p1_eng_w2', durationMinutes: 45 },
  { week: 3, topic: 'Introduction to Naming Words (Nouns)', subject: 'English Language', classLevel: 'Primary 1', term: 1, lessonId: 'p1_eng_w3', durationMinutes: 45 },
  { week: 4, topic: 'Short Story Reading: Chidi and His Friends', subject: 'English Language', classLevel: 'Primary 1', term: 1, lessonId: 'p1_eng_w4', durationMinutes: 45 },

  { week: 1, topic: 'Living and Non-Living Things in Our Environment', subject: 'Basic Science', classLevel: 'Primary 1', term: 1, lessonId: 'p1_sci_w1', durationMinutes: 45 },
  { week: 2, topic: 'Parts of the Human Body and Their Uses', subject: 'Basic Science', classLevel: 'Primary 1', term: 1, lessonId: 'p1_sci_w2', durationMinutes: 45 },
  
  { week: 1, topic: 'The Family: Nuclear and Extended Family in Nigeria', subject: 'Social Studies', classLevel: 'Primary 1', term: 1, lessonId: 'p1_soc_w1', durationMinutes: 45 },
  { week: 2, topic: 'Nigerian National Symbols: The Flag and Coat of Arms', subject: 'Social Studies', classLevel: 'Primary 1', term: 1, lessonId: 'p1_soc_w2', durationMinutes: 45 },

  { week: 1, topic: 'Introduction to Lines, Shapes, and Primary Colors', subject: 'Creative Art', classLevel: 'Primary 1', term: 1, lessonId: 'p1_art_w1', durationMinutes: 45 },
  { week: 1, topic: 'What is a Computer? Identification of Monitor and Mouse', subject: 'Computer Studies', classLevel: 'Primary 1', term: 1, lessonId: 'p1_comp_w1', durationMinutes: 45 },
  { week: 1, topic: 'Love, Obedience, and Respect for Elders at Home', subject: 'Religious Studies', classLevel: 'Primary 1', term: 1, lessonId: 'p1_crs_w1', durationMinutes: 45 },

  // PRIMARY 2 - First Term
  { week: 1, topic: 'Numbers up to 100 & Place Value (Hundreds, Tens, Units)', subject: 'Mathematics', classLevel: 'Primary 2', term: 1, lessonId: 'p2_math_w1', durationMinutes: 45 },
  { week: 2, topic: 'Addition with Renaming / Carrying Over', subject: 'Mathematics', classLevel: 'Primary 2', term: 1, lessonId: 'p2_math_w2', durationMinutes: 45 },
  { week: 1, topic: 'Consonant Digraphs (sh, ch, th, wh) and Sentence Formation', subject: 'English Language', classLevel: 'Primary 2', term: 1, lessonId: 'p2_eng_w1', durationMinutes: 45 },
  { week: 1, topic: 'Plants around Us: Roots, Stem, Leaves, and Seed Germination', subject: 'Basic Science', classLevel: 'Primary 2', term: 1, lessonId: 'p2_sci_w1', durationMinutes: 45 },

  // PRIMARY 3 - First Term
  { week: 1, topic: 'Whole Numbers up to 1000 & Place Value Expansion', subject: 'Mathematics', classLevel: 'Primary 3', term: 1, lessonId: 'p3_math_w1', durationMinutes: 45 },
  { week: 2, topic: 'Multiplication as Repeated Addition & Times Tables (2 to 5)', subject: 'Mathematics', classLevel: 'Primary 3', term: 1, lessonId: 'p3_math_w2', durationMinutes: 45 },
  { week: 1, topic: 'Parts of Speech: Action Words (Verbs) and Tenses', subject: 'English Language', classLevel: 'Primary 3', term: 1, lessonId: 'p3_eng_w1', durationMinutes: 45 },

  // PRIMARY 4 - First Term
  { week: 1, topic: 'Fractions: Proper, Improper, Mixed Numbers & Equivalence', subject: 'Mathematics', classLevel: 'Primary 4', term: 1, lessonId: 'p4_math_w1', durationMinutes: 45 },
  { week: 1, topic: 'Reading Comprehension & Context Clues in Nigerian Folktales', subject: 'English Language', classLevel: 'Primary 4', term: 1, lessonId: 'p4_eng_w1', durationMinutes: 45 },

  // PRIMARY 5 - First Term
  { week: 1, topic: 'Decimals, Percentages & Everyday Nigerian Currency (Naira & Kobo)', subject: 'Mathematics', classLevel: 'Primary 5', term: 1, lessonId: 'p5_math_w1', durationMinutes: 45 },
  { week: 1, topic: 'Formal & Informal Letter Writing Structure', subject: 'English Language', classLevel: 'Primary 5', term: 1, lessonId: 'p5_eng_w1', durationMinutes: 45 },

  // PRIMARY 6 - First Term (Common Entrance Focus)
  { week: 1, topic: 'Quantitative Reasoning & Advanced Problem Solving', subject: 'Mathematics', classLevel: 'Primary 6', term: 1, lessonId: 'p6_math_w1', durationMinutes: 45 },
  { week: 1, topic: 'Verbal Aptitude: Synonyms, Antonyms, Analogies & Idioms', subject: 'English Language', classLevel: 'Primary 6', term: 1, lessonId: 'p6_eng_w1', durationMinutes: 45 },
];

export const PRIMARY_1_TERM_1_CATALOG = CURRICULUM_CATALOG.filter((c) => c.classLevel === 'Primary 1');

