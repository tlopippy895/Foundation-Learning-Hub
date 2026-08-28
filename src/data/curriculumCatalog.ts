import {
  ClassLevel,
  ClassCode,
  PrimaryGradeRecord,
  PRIMARY_GRADES,
  getClassLevelByCode,
  getClassCodeByName,
  getGradeById,
  CurriculumVersionCode,
  CurriculumVersionStatus,
  CurriculumVersion,
  CURRICULUM_VERSIONS,
  getActiveCurriculumVersion,
  getCurriculumVersionByCode,
  SubjectName,
  TermName,
  AcademicTerm,
  TermNumber,
  TermStatus,
  ACADEMIC_TERMS,
  getTermByNumber,
  getTermByName,
  getActiveTerm,
  AcademicWeek,
  CurriculumWeek,
  PRIMARY_1_MATH_FIRST_TERM_WEEKS,
  getWeeksForTerm,
  CurriculumTopicSummary,
  Lesson,
} from '../types';

export type {
  ClassCode,
  PrimaryGradeRecord,
  CurriculumVersionCode,
  CurriculumVersionStatus,
  CurriculumVersion,
  AcademicTerm,
  TermNumber,
  TermStatus,
  AcademicWeek,
  CurriculumWeek,
};

export {
  PRIMARY_GRADES,
  getClassLevelByCode,
  getClassCodeByName,
  getGradeById,
  CURRICULUM_VERSIONS,
  getActiveCurriculumVersion,
  getCurriculumVersionByCode,
  ACADEMIC_TERMS,
  getTermByNumber,
  getTermByName,
  getActiveTerm,
  PRIMARY_1_MATH_FIRST_TERM_WEEKS,
  getWeeksForTerm,
};

export interface SubjectMetadata {
  name: SubjectName;
  code: string;
  icon: string;
  imageUrl: string;
  themeColor: string;
  bgColor: string;
  description: string;
  topicsCount: number;
  concreteAids: string[];
}

export const NIGERIAN_CURRICULUM_SUBJECTS: SubjectMetadata[] = [
  {
    name: 'Mathematics',
    code: 'MATH',
    icon: '🧮',
    imageUrl: '/images/subjects/mathematics.jpg',
    themeColor: '#008751', // Nigerian Green
    bgColor: '#ECFDF5',
    description: 'Numbers, basic operations, shapes, place value, and Nigerian market word problems.',
    topicsCount: 18,
    concreteAids: ['Sweet Oranges', 'Agege Bread', 'Naira Notes', 'Counting Sticks'],
  },
  {
    name: 'English Language',
    code: 'ENG',
    icon: '📚',
    imageUrl: '/images/subjects/english.jpg',
    themeColor: '#2563EB',
    bgColor: '#EFF6FF',
    description: 'Phonics, vocabulary, sentence building, reading comprehension, and Nigerian stories.',
    topicsCount: 16,
    concreteAids: ['Phonics Flashcards', 'Word Family Cards', 'Story Reader'],
  },
  {
    name: 'Basic Science',
    code: 'SCI',
    icon: '🔬',
    imageUrl: '/images/subjects/basic-science.jpg',
    themeColor: '#059669',
    bgColor: '#F0FDF4',
    description: 'Living and non-living things, plants, animals, senses, energy, and weather in Nigeria.',
    topicsCount: 14,
    concreteAids: ['Plant Anatomy Cards', 'Five Senses Charts', 'Living Things Models'],
  },
  {
    name: 'Social Studies',
    code: 'SOC',
    icon: '🌍',
    imageUrl: '/images/subjects/social-studies.jpg',
    themeColor: '#D97706',
    bgColor: '#FFFBEB',
    description: 'Family, culture, leadership, Nigerian geography, safety, and community values.',
    topicsCount: 12,
    concreteAids: ['Nigerian Flag & Coat of Arms', 'Family Tree Cards', 'Cultural Map'],
  },
  {
    name: 'Creative Art',
    code: 'ART',
    icon: '🎨',
    imageUrl: '/images/subjects/creative-art.jpg',
    themeColor: '#DB2777',
    bgColor: '#FDF2F8',
    description: 'Drawing, patterns, traditional Nigerian crafts, coloring, and indigenous music.',
    topicsCount: 10,
    concreteAids: ['Primary Color Wheel', 'Pattern Blocks', 'Clay Pottery Models'],
  },
  {
    name: 'Computer Studies',
    code: 'COMP',
    icon: '💻',
    imageUrl: '/images/subjects/computer-studies.jpg',
    themeColor: '#7C3AED',
    bgColor: '#F5F3FF',
    description: 'Parts of computer, typing, safe mouse control, digital tools, and ICT in everyday life.',
    topicsCount: 10,
    concreteAids: ['Computer Hardware Flashcards', 'Keyboard Layout Chart', 'Mouse Practice Aid'],
  },
  {
    name: 'Religious Studies',
    code: 'CRS_IRS',
    icon: '🕊️',
    imageUrl: '/images/subjects/religious-studies.jpg',
    themeColor: '#0D9488',
    bgColor: '#F0FDFA',
    description: 'Moral values, kindness, respect for parents, love for neighbor, and peaceful coexistence.',
    topicsCount: 8,
    concreteAids: ['Moral Story Illustrated Cards', 'Peace & Kindness Badges'],
  },
];

export const PRIMARY_CLASS_LEVELS: { id: number; code: ClassCode; level: ClassLevel; ageRange: string; badge: string }[] = [
  { id: 1, code: 'P1', level: 'Primary 1', ageRange: '5 - 6 years', badge: 'Foundational Stage' },
  { id: 2, code: 'P2', level: 'Primary 2', ageRange: '6 - 7 years', badge: 'Building Stage' },
  { id: 3, code: 'P3', level: 'Primary 3', ageRange: '7 - 8 years', badge: 'Core Mastery' },
  { id: 4, code: 'P4', level: 'Primary 4', ageRange: '8 - 9 years', badge: 'Intermediate Stage' },
  { id: 5, code: 'P5', level: 'Primary 5', ageRange: '9 - 10 years', badge: 'Senior Preparatory' },
  { id: 6, code: 'P6', level: 'Primary 6', ageRange: '10 - 11 years', badge: 'National Common Entrance' },
];

export const SCHOOL_TERMS: {
  id: string;
  name: TermName;
  termNumber: number;
  class_id: string;
  subject_id: string;
  curriculum_version_id: string;
  start_date: string;
  end_date: string;
  status: TermStatus;
  period: string;
}[] = [
  {
    id: 'term-1',
    name: 'First Term',
    termNumber: 1,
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
    termNumber: 2,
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
    termNumber: 3,
    class_id: 'P1',
    subject_id: 'ALL',
    curriculum_version_id: 'NERDC-REV-2025',
    start_date: '2026-04-27',
    end_date: '2026-07-24',
    status: 'Upcoming',
    period: 'April - July',
  },
];

// Master curriculum directory for Primary 1 to 6 across all Terms & Subjects
export const CURRICULUM_CATALOG: CurriculumTopicSummary[] = [
  // =========================================================================
  // PRIMARY 1 - First Term
  // =========================================================================
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 1,
    topic: 'Numbers and Numeration (1 to 20)',
    subtopic: 'Counting and Identifying Numbers using Concrete Objects',
    theme: 'Number and Numeration',
    subject: 'Mathematics',
    classLevel: 'Primary 1',
    term: 1,
    lessonId: 'p1_math_w1',
    durationMinutes: 45,
    learningOutcome: 'Pupils will develop foundational numeracy and count concrete real-world objects up to 20 with 100% accuracy.',
    performanceObjectives: [
      'Identify and name numbers 1 to 20 in sequence and randomly',
      'Count real-life Nigerian items (oranges, counters, pencils) accurately',
      'Match numerals with corresponding group quantities'
    ],
    competencies: ['Critical Thinking', 'Numeracy', 'Problem Solving', 'Communication'],
    contentSummary: 'Identification of numerals 1 to 20; associating counting rhythm with individual objects; grouping into tens.',
    learningActivities: [
      'Teacher leads clapping and rhythmic counting 1 to 20',
      'Pupils touch and count sweet oranges on the digital whiteboard',
      'Pupils solve guided practice questions matching numbers to objects'
    ],
    teachingResources: ['Sweet Oranges Counter Basket', 'Numbers 1-20 Wall Chart', 'Wooden Counting Sticks'],
    practiceOverview: 'Guided counting of mangoes and red exercise books with instant AI teacher encouragement.',
    assessmentCount: 5,
    masteryBenchmark: 'Score ≥ 80% with zero miscounts on single-digit sets.'
  },
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 2,
    topic: 'Counting in 2s, 3s, 5s and 10s',
    subtopic: 'Skip Counting with Concrete Nigerian Market Bundles',
    theme: 'Number and Numeration',
    subject: 'Mathematics',
    classLevel: 'Primary 1',
    term: 1,
    lessonId: 'p1_math_w2',
    durationMinutes: 45,
    learningOutcome: 'Pupils will recognize skip-counting patterns to accelerate mental arithmetic.',
    performanceObjectives: [
      'Skip count in pairs (2, 4, 6, 8, 10) up to 20',
      'Count bundles of 5 and 10 counting sticks',
      'Apply pair counting to pairs of shoes and slippers'
    ],
    competencies: ['Pattern Recognition', 'Numeracy', 'Logical Reasoning'],
    contentSummary: 'Skip counting sequences in 2s, 5s, and 10s; counting in pairs and bundles.',
    learningActivities: [
      'Interactive number ladder hop in steps of 2',
      'Tying counting sticks into bundles of 5 and 10'
    ],
    teachingResources: ['Number Line Ladder', 'Bundles of Counting Sticks', 'Pairs of Nigerian Slippers Chart'],
    practiceOverview: 'Fill in missing numbers in skip-counting patterns.',
    assessmentCount: 5,
    masteryBenchmark: 'Complete skip-counting sequence up to 20 in 2s without hesitation.'
  },
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 3,
    topic: 'Place Value (Tens and Units)',
    subtopic: 'Bundling Sticks into Tens and Loose Units',
    theme: 'Number and Numeration',
    subject: 'Mathematics',
    classLevel: 'Primary 1',
    term: 1,
    lessonId: 'p1_math_w3',
    durationMinutes: 45,
    learningOutcome: 'Pupils understand the two-digit decimal structure (Tens and Units).',
    performanceObjectives: [
      'Distinguish between the Tens column and Units column',
      'Represent numbers 11 to 20 as 1 Ten and N Units',
      'Use place value spike abacus representations'
    ],
    competencies: ['Analytical Thinking', 'Place Value Conceptualization'],
    contentSummary: 'Place value partitioning; bundling 10 loose units into 1 bundle of Ten.',
    learningActivities: [
      'Abacus bead placing activity',
      'Splitting numbers 14 into 10 + 4 on whiteboard'
    ],
    teachingResources: ['Spike Abacus', 'Bundles of 10 Sticks', 'Place Value Chart'],
    practiceOverview: 'Drag beads onto the Tens and Units spikes.',
    assessmentCount: 5,
    masteryBenchmark: 'Correctly partition numbers 10 to 20 into Tens and Units.'
  },
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 4,
    topic: 'Basic Addition using Counting Objects (1 to 20)',
    subtopic: 'Combining Sets of Objects and the Plus (+) Symbol',
    theme: 'Basic Operations',
    subject: 'Mathematics',
    classLevel: 'Primary 1',
    term: 1,
    lessonId: 'p1_math_w4',
    durationMinutes: 45,
    learningOutcome: 'Pupils master combining two sets of concrete objects to find the total sum.',
    performanceObjectives: [
      'Read and write the plus sign (+) and equals sign (=)',
      'Combine sets of oranges and bananas up to total of 20',
      'Solve horizontal addition sentences: 3 + 4 = 7'
    ],
    competencies: ['Operational Arithmetic', 'Problem Solving'],
    contentSummary: 'Concept of addition as putting together; the symbols + and =; counting all objects together.',
    learningActivities: [
      'Adding oranges from two market baskets',
      'Solving visual story problems with Teacher'
    ],
    teachingResources: ['Fruit Market Counters', 'Number Dominoes', 'Visual Plus/Equals Cards'],
    practiceOverview: 'Add quantities of Nigerian fruits and select correct sum.',
    assessmentCount: 5,
    masteryBenchmark: 'Solve single-digit additions up to 10 with ≥ 80% accuracy.'
  },
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 5,
    topic: 'Subtraction using Concrete Objects & Cross-Outs',
    subtopic: 'Taking Away and the Minus (-) Symbol',
    theme: 'Basic Operations',
    subject: 'Mathematics',
    classLevel: 'Primary 1',
    term: 1,
    lessonId: 'p1_math_w5',
    durationMinutes: 45,
    learningOutcome: 'Pupils understand subtraction as taking away or separating from a group.',
    performanceObjectives: [
      'Recognize and write the minus sign (-)',
      'Cross out items to determine remaining quantity',
      'Solve simple subtraction word problems'
    ],
    competencies: ['Deductive Reasoning', 'Mental Calculation'],
    contentSummary: 'Subtraction as taking away; counting remaining items after removal; 7 - 3 = 4.',
    learningActivities: [
      'Eating slices of Agege bread simulation: start with 6, take away 2',
      'Cross-out exercises on digital whiteboard'
    ],
    teachingResources: ['Agege Bread Slice Visuals', 'Cross-out Stamp Tool', 'Subtraction Cards'],
    practiceOverview: 'Take away objects and count what is left.',
    assessmentCount: 5,
    masteryBenchmark: 'Accurately solve single-digit subtractions.'
  },
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 6,
    topic: 'Introduction to 2D Shapes: Circle, Triangle, Square & Rectangle',
    subtopic: 'Identifying Shapes in Everyday Nigerian Household Items',
    theme: 'Geometry and Measurement',
    subject: 'Mathematics',
    classLevel: 'Primary 1',
    term: 1,
    lessonId: 'p1_math_w6',
    durationMinutes: 45,
    learningOutcome: 'Pupils identify and describe basic 2D geometric shapes and their features.',
    performanceObjectives: [
      'Identify Circle, Square, Rectangle, and Triangle',
      'State number of sides and corners for each shape',
      'Spot shapes in Nigerian items (round coin, rectangular chalkboard, triangular roof)'
    ],
    competencies: ['Spatial Awareness', 'Visual Discrimination'],
    contentSummary: 'Properties of 2D shapes: sides, corners, straight and curved edges.',
    learningActivities: [
      'Shape sorting game: matching everyday objects to shape templates',
      'Drawing shapes on the digital whiteboard'
    ],
    teachingResources: ['Shape Cutouts', 'Real-life Objects (Naira coin, ruler, clock)', 'Shape Posters'],
    practiceOverview: 'Match classroom objects with their geometric names.',
    assessmentCount: 5,
    masteryBenchmark: 'Correctly identify all 4 primary 2D shapes and their side counts.'
  },
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 7,
    topic: 'Mid-Term Assessment & Continuous Evaluation',
    subtopic: 'Review of Numbers 1-20, Addition, Subtraction, and 2D Shapes',
    theme: 'Continuous Assessment',
    subject: 'Mathematics',
    classLevel: 'Primary 1',
    term: 1,
    lessonId: 'p1_math_w7',
    durationMinutes: 45,
    learningOutcome: 'Pupils demonstrate baseline mastery of weeks 1 to 6 concepts through interactive diagnostic questions.',
    performanceObjectives: [
      'Solve diagnostic arithmetic problems with concrete counters',
      'Demonstrate numeral identification and place value understanding',
      'Identify 2D shapes with 80%+ accuracy'
    ],
    competencies: ['Test Taking', 'Problem Solving', 'Self-Assessment'],
    contentSummary: 'Comprehensive mid-term evaluation covering counting, place value, addition, subtraction, and shapes.',
    learningActivities: [
      'Interactive continuous assessment quiz game with Teacher Funmi',
      'Speed counting drill with animated counters'
    ],
    teachingResources: ['Interactive Quiz Board', 'Diagnostic Badge Cards', 'Virtual Trophy'],
    practiceOverview: 'Timed diagnostic quiz covering Weeks 1 to 6.',
    assessmentCount: 10,
    masteryBenchmark: 'Score ≥ 80% to earn Mid-Term Mastery Certificate.'
  },
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 8,
    topic: 'Comparing and Ordering Numbers (Greater than & Less than)',
    subtopic: 'Using Symbols (>, <, =) and Ordering Numbers up to 20',
    theme: 'Number and Numeration',
    subject: 'Mathematics',
    classLevel: 'Primary 1',
    term: 1,
    lessonId: 'p1_math_w8',
    durationMinutes: 45,
    learningOutcome: 'Pupils compare quantities and arrange numbers in ascending and descending order.',
    performanceObjectives: [
      'Use the hungry alligator mouth metaphor to compare quantities',
      'Arrange numbers from smallest to largest and vice versa',
      'Use >, <, and = correctly in math sentences'
    ],
    competencies: ['Logical Comparison', 'Order of Magnitude', 'Critical Thinking'],
    contentSummary: 'Comparison of numbers up to 20; symbols > (greater than), < (less than), and = (equal to).',
    learningActivities: [
      'Alligator chomp comparison interactive activity',
      'Ordering children by number cards in ascending sequence'
    ],
    teachingResources: ['Alligator Chomp Cards', 'Number Cards 1-20', 'Balance Scale'],
    practiceOverview: 'Insert the correct comparison sign between two fruit baskets.',
    assessmentCount: 5,
    masteryBenchmark: 'Compare 5 number pairs correctly with zero symbol errors.'
  },
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 9,
    topic: 'Open Sentences & Missing Numbers in Addition',
    subtopic: 'Finding the Unknown in Addition Equations (e.g. 4 + [ ] = 7)',
    theme: 'Basic Operations and Algebra',
    subject: 'Mathematics',
    classLevel: 'Primary 1',
    term: 1,
    lessonId: 'p1_math_w9',
    durationMinutes: 45,
    learningOutcome: 'Pupils develop early algebraic reasoning by finding missing addends in equations.',
    performanceObjectives: [
      'Identify the empty box [ ] as the missing quantity',
      'Count on from the first number to reach the sum',
      'Solve visual open sentence puzzles with counters'
    ],
    competencies: ['Algebraic Thinking', 'Inverse Operations', 'Reasoning'],
    contentSummary: 'Solving open number sentences with missing addends up to 10; counting on strategy.',
    learningActivities: [
      'Mystery box reveal game with hidden oranges',
      'Number balance scale puzzle activity'
    ],
    teachingResources: ['Mystery Box Props', 'Number Balance', 'Missing Number Worksheets'],
    practiceOverview: 'Find the missing number to balance the scale.',
    assessmentCount: 5,
    masteryBenchmark: 'Solve 4/5 open addition sentences correctly.'
  },
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 10,
    topic: 'Money: Identification of Nigerian Coins & Naira Notes',
    subtopic: 'Recognizing ₦5, ₦10, ₦20, and ₦50 Notes in Market Shopping',
    theme: 'Consumer Arithmetic and Money',
    subject: 'Mathematics',
    classLevel: 'Primary 1',
    term: 1,
    lessonId: 'p1_math_w10',
    durationMinutes: 45,
    learningOutcome: 'Pupils recognize Nigerian currency denominations and understand their purchasing purpose.',
    performanceObjectives: [
      'Identify ₦5, ₦10, ₦20, and ₦50 notes by color and portrait',
      'Match money values to items in a Nigerian school canteen/tuck shop',
      'Add small amounts of money (e.g., ₦10 + ₦10 = ₦20)'
    ],
    competencies: ['Financial Literacy', 'Social Application', 'Measurement'],
    contentSummary: 'Introduction to the Naira (₦); features and colors of lower denomination notes; simple shopping.',
    learningActivities: [
      'Virtual Nigerian market stall shopping simulation',
      'Money sorting by denomination color'
    ],
    teachingResources: ['Sample Naira Notes Visual Kit', 'Market Item Price Tags', 'Cash Register Tool'],
    practiceOverview: 'Select the correct Naira note to buy an exercise book or gala.',
    assessmentCount: 5,
    masteryBenchmark: 'Identify all 4 Nigerian banknotes and solve basic payment questions.'
  },
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 11,
    topic: 'Term Revision Part I: Numbers, Operations & Concrete Manipulatives',
    subtopic: 'Remedial Mastery Review of Counting, Place Value, Addition & Subtraction',
    theme: 'Revision & Remediation',
    subject: 'Mathematics',
    classLevel: 'Primary 1',
    term: 1,
    lessonId: 'p1_math_w11',
    durationMinutes: 45,
    learningOutcome: 'Pupils consolidate core computational skills and address individual learning gaps.',
    performanceObjectives: [
      'Revisit difficult addition and subtraction problem types',
      'Demonstrate rapid skip counting in 2s, 5s, and 10s',
      'Strengthen place value partitioning speed'
    ],
    competencies: ['Recall & Retention', 'Confidence Building', 'Speed and Accuracy'],
    contentSummary: 'Targeted reinforcement of arithmetic operations; concrete to abstract transitions.',
    learningActivities: [
      'Mastery relay drill with AI Teacher encouragement',
      'Collaborative problem-solving review'
    ],
    teachingResources: ['Flashcard Decks', 'Interactive Counters', 'Revision Summary Sheet'],
    practiceOverview: 'Mixed practice covering numeracy and arithmetic concepts.',
    assessmentCount: 8,
    masteryBenchmark: 'Achieve ≥ 85% mastery score across revision drill.'
  },
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 12,
    topic: 'Term Revision Part II: Shapes, Money & Problem Solving Drills',
    subtopic: 'Comprehensive Review of Geometry, Nigerian Money, and Word Problems',
    theme: 'Revision & Remediation',
    subject: 'Mathematics',
    classLevel: 'Primary 1',
    term: 1,
    lessonId: 'p1_math_w12',
    durationMinutes: 45,
    learningOutcome: 'Pupils demonstrate high fluency in shapes, money recognition, and real-world math word problems.',
    performanceObjectives: [
      'Identify 2D shapes and count properties under timed conditions',
      'Solve multi-step Nigerian market shopping questions',
      'Prepare mentally and emotionally for the end-of-term exam'
    ],
    competencies: ['Exam Readiness', 'Application', 'Logical Deduction'],
    contentSummary: 'Synthesis of geometry and financial math; word problem decoding strategies.',
    learningActivities: [
      'Interactive mock exam preview and question walkthrough',
      'Celebratory review games'
    ],
    teachingResources: ['Mock Exam Interface', 'Star Reward Cards', 'Study Guide'],
    practiceOverview: 'Comprehensive mock exam questions with instant hints.',
    assessmentCount: 8,
    masteryBenchmark: 'Complete revision mock test with ≥ 85% score.'
  },
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 13,
    topic: 'End-of-Term Examination & Unified Mastery Assessment',
    subtopic: 'Final Summative Evaluation for First Term Mathematics',
    theme: 'Summative Examination',
    subject: 'Mathematics',
    classLevel: 'Primary 1',
    term: 1,
    lessonId: 'p1_math_w13',
    durationMinutes: 45,
    learningOutcome: 'Pupils demonstrate comprehensive First Term curriculum mastery for reporting and term completion.',
    performanceObjectives: [
      'Complete all summative examination modules independently',
      'Demonstrate master-level grasp of Primary 1 First Term NERDC standards',
      'Receive official Term 1 Mastery Report Card'
    ],
    competencies: ['Summative Evaluation', 'Autonomous Thinking', 'Perseverance'],
    contentSummary: 'Final term examination encompassing all 12 weeks of instructional topics.',
    learningActivities: [
      'Interactive First Term Examination with voice-read questions',
      'Immediate results celebration and certificate generation'
    ],
    teachingResources: ['Official NERDC Assessment Engine', 'Certificate Generator', 'Term Progress Report'],
    practiceOverview: 'Final unified assessment covering all Term 1 objectives.',
    assessmentCount: 15,
    masteryBenchmark: 'Score ≥ 80% to earn First Term Mathematics Distinction Badge.'
  },

  // English Language P1 Term 1
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 1,
    topic: 'Phonics: Letter Sounds and Blending (s, a, t, p, i, n)',
    subtopic: 'Auditory Discrimination and Initial Consonant/Vowel Blends',
    theme: 'Literacy and Phonics',
    subject: 'English Language',
    classLevel: 'Primary 1',
    term: 1,
    lessonId: 'p1_eng_w1',
    durationMinutes: 45,
    learningOutcome: 'Pupils pronounce individual phonemes accurately and blend them into simple words.',
    performanceObjectives: [
      'Make the correct phoneme sound for letters s, a, t, p, i, n',
      'Blend letter sounds into two-letter words (at, in, it, an)',
      'Recognize initial letter sounds in everyday words'
    ],
    competencies: ['Phonemic Awareness', 'Verbal Communication', 'Auditory Discrimination'],
    contentSummary: 'Letter-sound correspondence; mouth positioning for pure phonics sounds; blending.',
    learningActivities: [
      'Phonics song and physical actions for /s/, /a/, /t/, /p/, /i/, /n/',
      'Interactive phonics flashcard soundboard'
    ],
    teachingResources: ['Jolly Phonics Flashcards', 'Phonics Sound Buttons', 'Letter Tile Tray'],
    practiceOverview: 'Listen to the sound and choose the matching letter card.',
    assessmentCount: 5,
    masteryBenchmark: 'Correctly identify 6/6 phonemes and blend 3 CVC words.'
  },
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 2,
    topic: 'Simple Two & Three Letter Words (at, in, cat, pan)',
    subtopic: 'CVC Word Families (-at, -an, -in, -it)',
    theme: 'Reading and Vocabulary',
    subject: 'English Language',
    classLevel: 'Primary 1',
    term: 1,
    lessonId: 'p1_eng_w2',
    durationMinutes: 45,
    learningOutcome: 'Pupils read and spell common CVC words using phonics blending strategies.',
    performanceObjectives: [
      'Segment words into individual sounds: c-a-t -> cat',
      'Read words ending in -at (cat, bat, mat, rat) and -an (pan, fan, man)',
      'Write simple 3-letter words from dictation'
    ],
    competencies: ['Reading Fluency', 'Spelling', 'Word Decoding'],
    contentSummary: 'CVC word structure; onset and rime; building word families.',
    learningActivities: [
      'Word wheel spinning game',
      'Matching word cards to pictures of Nigerian objects'
    ],
    teachingResources: ['CVC Word Sliders', 'Illustrated Word Cards', 'Magnetic Letter Board'],
    practiceOverview: 'Assemble letters to spell the illustrated word.',
    assessmentCount: 5,
    masteryBenchmark: 'Read 8 CVC words accurately on first attempt.'
  },
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 3,
    topic: 'Introduction to Naming Words (Nouns)',
    subtopic: 'Persons, Places, Animals, and Things in Nigeria',
    theme: 'Grammar and Structure',
    subject: 'English Language',
    classLevel: 'Primary 1',
    term: 1,
    lessonId: 'p1_eng_w3',
    durationMinutes: 45,
    learningOutcome: 'Pupils identify nouns as naming words for people, places, animals, and things.',
    performanceObjectives: [
      'Define a noun in simple child-friendly terms',
      'Categorize nouns into Person, Place, Animal, and Thing',
      'Identify nouns in short Nigerian sentences'
    ],
    competencies: ['Grammatical Awareness', 'Classification', 'Language Expression'],
    contentSummary: 'Definition of nouns; examples: Mother, Lagos, Goat, Pencil; sorting nouns.',
    learningActivities: [
      'Noun basket sorting game: sorting pictures into 4 categories',
      'Finding naming words in a Nigerian market story'
    ],
    teachingResources: ['Noun Classification Baskets', 'Illustrated Storybook', 'Noun Chart'],
    practiceOverview: 'Classify words into Person, Place, Animal, or Thing.',
    assessmentCount: 5,
    masteryBenchmark: 'Classify 5 given nouns correctly with 100% precision.'
  },
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 4,
    topic: 'Short Story Reading: Chidi and His Friends',
    subtopic: 'Reading Comprehension and Answering Simple Questions',
    theme: 'Reading Comprehension',
    subject: 'English Language',
    classLevel: 'Primary 1',
    term: 1,
    lessonId: 'p1_eng_w4',
    durationMinutes: 45,
    learningOutcome: 'Pupils read a short 4-sentence story and answer who/what/where questions.',
    performanceObjectives: [
      'Read short decodable sentences with teacher',
      'Identify main characters in the story',
      'Answer who, what, and where questions about the text'
    ],
    competencies: ['Reading Comprehension', 'Recall', 'Critical Listening'],
    contentSummary: 'Decodable narrative text; character identification; sequencing events.',
    learningActivities: [
      'Guided echo reading with AI Teacher',
      'Roleplaying Chidi and friends playing football'
    ],
    teachingResources: ['Big Illustrated Reader', 'Comprehension Question Cards'],
    practiceOverview: 'Answer 3 comprehension questions about Chidi.',
    assessmentCount: 5,
    masteryBenchmark: 'Correctly answer at least 4 out of 5 story questions.'
  },

  // Basic Science P1 Term 1
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 1,
    topic: 'Living and Non-Living Things in Our Environment',
    subtopic: 'Characteristics: Movement, Feeding, Growth, and Reproduction',
    theme: 'You and Your Environment',
    subject: 'Basic Science',
    classLevel: 'Primary 1',
    term: 1,
    lessonId: 'p1_sci_w1',
    durationMinutes: 45,
    learningOutcome: 'Pupils distinguish living things from non-living things in their surroundings.',
    performanceObjectives: [
      'List 3 characteristics of living things (can move, grow, eat)',
      'Identify living things (dog, tree, baby) and non-living things (stone, table, cup)',
      'Explain why a plant is alive while a toy car is not'
    ],
    competencies: ['Scientific Observation', 'Critical Inquiry', 'Environmental Awareness'],
    contentSummary: 'Basic characteristics of living things; comparing living organisms and inanimate objects.',
    learningActivities: [
      'Nature walk simulation: spotting living vs non-living objects in Nigerian compound',
      'Sorting flashcards into Living and Non-Living tables'
    ],
    teachingResources: ['Living vs Non-Living 3D Models', 'Plant Seedling', 'Real Classroom Objects'],
    practiceOverview: 'Tap whether the shown item is Living or Non-Living.',
    assessmentCount: 5,
    masteryBenchmark: 'Classify 8 test objects with 100% accuracy.'
  },
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 2,
    topic: 'Parts of the Human Body and Their Uses',
    subtopic: 'Head, Eyes, Ears, Hands, and Legs',
    theme: 'Human Body and Health',
    subject: 'Basic Science',
    classLevel: 'Primary 1',
    term: 1,
    lessonId: 'p1_sci_w2',
    durationMinutes: 45,
    learningOutcome: 'Pupils identify external body parts and their essential functions.',
    performanceObjectives: [
      'Name major external body parts',
      'Demonstrate how each part is used (hands to write, legs to walk)',
      'Explain the importance of caring for our body parts'
    ],
    competencies: ['Self-Awareness', 'Health Literacy', 'Communication'],
    contentSummary: 'Identification of external body parts; function of limbs and head.',
    learningActivities: [
      'Singing "Head, Shoulders, Knees and Toes"',
      'Pointing to body parts on the digital pupil avatar'
    ],
    teachingResources: ['Human Body Wall Chart', 'Avatar Model', 'Body Part Flashcards'],
    practiceOverview: 'Match the body part to its action.',
    assessmentCount: 5,
    masteryBenchmark: 'Correctly identify and match 5 body parts to their uses.'
  },

  // Social Studies P1 Term 1
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 1,
    topic: 'The Family: Nuclear and Extended Family in Nigeria',
    subtopic: 'Roles and Responsibilities of Family Members',
    theme: 'Family and Society',
    subject: 'Social Studies',
    classLevel: 'Primary 1',
    term: 1,
    lessonId: 'p1_soc_w1',
    durationMinutes: 45,
    learningOutcome: 'Pupils understand family structures in Nigeria and their personal role in the family.',
    performanceObjectives: [
      'Define nuclear family (Father, Mother, Children)',
      'Identify extended family members (Grandparents, Uncles, Aunts, Cousins)',
      'Describe duties of children at home (sweeping, running errands, studying)'
    ],
    competencies: ['Social Cohesion', 'Civic Responsibility', 'Cultural Values'],
    contentSummary: 'Family structure in Nigeria; nuclear vs extended family; family duties and mutual respect.',
    learningActivities: [
      'Constructing a family tree with digital photo frames',
      'Discussing morning chores with Teacher Amaka'
    ],
    teachingResources: ['Nigerian Family Portrait Chart', 'Family Tree Interactive Board'],
    practiceOverview: 'Identify family relationships from illustrated scenarios.',
    assessmentCount: 5,
    masteryBenchmark: 'Distinguish between nuclear and extended family members.'
  },

  // Creative Art P1 Term 1
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 1,
    topic: 'Introduction to Lines, Shapes, and Primary Colors',
    subtopic: 'Red, Yellow, and Blue in Nigerian Art and Nature',
    theme: 'Arts and Crafts',
    subject: 'Creative Art',
    classLevel: 'Primary 1',
    term: 1,
    lessonId: 'p1_art_w1',
    durationMinutes: 45,
    learningOutcome: 'Pupils identify primary colors and use various types of lines in creative drawing.',
    performanceObjectives: [
      'Name the three primary colors (Red, Yellow, Blue)',
      'Draw straight, curved, zig-zag, and wavy lines',
      'Color simple outlines neatly without going outside the lines'
    ],
    competencies: ['Creativity & Innovation', 'Fine Motor Skills', 'Visual Arts Appreciation'],
    contentSummary: 'Primary colors in nature; types of lines: straight, curved, zig-zag; coloring techniques.',
    learningActivities: [
      'Virtual canvas painting with digital paint brush',
      'Drawing wavy rivers and zig-zag roofs'
    ],
    teachingResources: ['Primary Color Wheel', 'Interactive Drawing Canvas', 'Nigerian Craft Samples'],
    practiceOverview: 'Color the Nigerian flag and primary color objects.',
    assessmentCount: 5,
    masteryBenchmark: 'Correctly identify primary colors and line types.'
  },

  // Computer Studies P1 Term 1
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 1,
    topic: 'What is a Computer? Identification of Monitor and Mouse',
    subtopic: 'Electronic Devices at Home and in the Classroom',
    theme: 'Basic Computer Operations',
    subject: 'Computer Studies',
    classLevel: 'Primary 1',
    term: 1,
    lessonId: 'p1_comp_w1',
    durationMinutes: 45,
    learningOutcome: 'Pupils define a computer as an electronic machine and identify its primary components.',
    performanceObjectives: [
      'Define a computer as an electronic machine that makes work faster',
      'Identify Monitor (Screen) and Mouse',
      'Demonstrate how to hold a computer mouse gently'
    ],
    competencies: ['Digital Literacy', 'Technology Awareness', 'Fine Motor Control'],
    contentSummary: 'Concept of computers; main physical parts: monitor, mouse, system unit, keyboard.',
    learningActivities: [
      'Click and drag game on the screen',
      'Identifying computers among household electronic appliances'
    ],
    teachingResources: ['Computer Hardware Flashcards', 'Interactive Mouse Simulator', 'Illustrated Poster'],
    practiceOverview: 'Point to the monitor, mouse, and keyboard on screen.',
    assessmentCount: 5,
    masteryBenchmark: 'Correctly identify monitor and mouse with 100% accuracy.'
  },

  // Religious Studies P1 Term 1
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 1,
    topic: 'Love, Obedience, and Respect for Elders at Home',
    subtopic: 'Moral Values and Kindness in Daily Life',
    theme: 'Moral and Religious Instructions',
    subject: 'Religious Studies',
    classLevel: 'Primary 1',
    term: 1,
    lessonId: 'p1_crs_w1',
    durationMinutes: 45,
    learningOutcome: 'Pupils demonstrate respect, obedience, and loving behavior towards family and neighbors.',
    performanceObjectives: [
      'Explain why it is important to greet and respect elders in Nigeria',
      'Give examples of helping parents with small tasks',
      'Recite words of kindness and greeting in Nigerian languages (E kaaro, Ututu oma, Ina kwana)'
    ],
    competencies: ['Moral Character', 'Respect for Elders', 'Empathy & Peaceful Living'],
    contentSummary: 'Obedience to parents; traditional Nigerian greetings; peaceful coexistence and love.',
    learningActivities: [
      'Roleplaying greeting Mummy and Daddy in the morning',
      'Story of the obedient child who was rewarded'
    ],
    teachingResources: ['Illustrated Moral Story Cards', 'Respect & Kindness Golden Star Badges'],
    practiceOverview: 'Select the polite response in everyday family situations.',
    assessmentCount: 5,
    masteryBenchmark: 'Identify respectful behavior choices in 5/5 situations.'
  },

  // =========================================================================
  // PRIMARY 1 - Second Term
  // =========================================================================
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 1,
    topic: 'Numbers 1 to 50 & Number Line Hop',
    subtopic: 'Higher Counting and Ordering Numbers',
    theme: 'Number and Numeration',
    subject: 'Mathematics',
    classLevel: 'Primary 1',
    term: 2,
    lessonId: 'p1_math_t2_w1',
    durationMinutes: 45,
    learningOutcome: 'Pupils expand their counting range to 50 and navigate a number line forward and backward.',
    performanceObjectives: [
      'Count and write numbers 1 to 50',
      'Identify greater than (>) and less than (<) relations',
      'Hop forward and backward on a 1-50 number line'
    ],
    competencies: ['Quantitative Reasoning', 'Numerical Sequencing'],
    contentSummary: 'Numbers 1 to 50; comparison of quantities; number line traversal.',
    learningActivities: ['Number line hop game', 'Ordering number cards from smallest to largest'],
    teachingResources: ['Floor Number Line Banner', 'Number Cards 1-50'],
    practiceOverview: 'Place missing numbers on the 1-50 sequence.',
    assessmentCount: 5,
    masteryBenchmark: 'Sequence numbers 1 to 50 with zero errors.'
  },
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 2,
    topic: 'Addition of 2-digit numbers without carrying',
    subtopic: 'Column Addition (Tens and Units)',
    theme: 'Basic Operations',
    subject: 'Mathematics',
    classLevel: 'Primary 1',
    term: 2,
    lessonId: 'p1_math_t2_w2',
    durationMinutes: 45,
    learningOutcome: 'Pupils add two-digit numbers using standard column method without regrouping.',
    performanceObjectives: [
      'Align numbers in Tens (T) and Units (U) columns',
      'Add units first, then add tens: 12 + 15 = 27',
      'Verify results using counting stick bundles'
    ],
    competencies: ['Algorithmic Thinking', 'Computation Speed'],
    contentSummary: 'Vertical 2-digit addition without carrying; separating T and U.',
    learningActivities: ['Vertical board calculation with Teacher Funmi', 'Using stick bundles to verify tens and units'],
    teachingResources: ['Tens & Units Abacus', 'Stick Bundles'],
    practiceOverview: 'Solve 2-digit column additions.',
    assessmentCount: 5,
    masteryBenchmark: 'Correctly solve 4 out of 5 two-digit addition problems.'
  },
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 3,
    topic: 'Fractions: Half (1/2) using Agege Bread and Oranges',
    subtopic: 'Sharing Equal Parts of Whole Objects',
    theme: 'Basic Operations and Fractions',
    subject: 'Mathematics',
    classLevel: 'Primary 1',
    term: 2,
    lessonId: 'p1_math_t2_w3',
    durationMinutes: 45,
    learningOutcome: 'Pupils understand the fraction 1/2 as two equal parts of a whole.',
    performanceObjectives: [
      'Explain that a fraction is a part of a whole',
      'Divide concrete objects (Agege bread loaf, sweet orange) into two equal halves',
      'Identify 1/2 in shaded geometric diagrams'
    ],
    competencies: ['Fractional Thinking', 'Fairness & Equal Distribution'],
    contentSummary: 'Concept of a whole; splitting into 2 equal parts; writing 1/2.',
    learningActivities: ['Virtual bread cutting simulation', 'Shading one half of shapes on whiteboard'],
    teachingResources: ['Sliced Agege Bread Visual Aid', 'Split Orange Model', 'Fraction Discs'],
    practiceOverview: 'Select shapes that are divided into exact halves.',
    assessmentCount: 5,
    masteryBenchmark: 'Correctly identify 1/2 in all test diagrams.'
  },

  // =========================================================================
  // PRIMARY 1 - Third Term
  // =========================================================================
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 1,
    topic: 'Numbers up to 100 & Skip Counting in 10s',
    subtopic: 'Century Counting and Hundreds Chart Exploration',
    theme: 'Number and Numeration',
    subject: 'Mathematics',
    classLevel: 'Primary 1',
    term: 3,
    lessonId: 'p1_math_t3_w1',
    durationMinutes: 45,
    learningOutcome: 'Pupils master counting from 1 to 100 and skip counting in 10s.',
    performanceObjectives: [
      'Recite and write numbers 1 to 100',
      'Skip count in 10s: 10, 20, 30, 40, 50, 60, 70, 80, 90, 100',
      'Identify row and column patterns on a 100-square grid'
    ],
    competencies: ['Numerical Structure', 'Pattern Detection'],
    contentSummary: '100-square chart; counting by tens; understanding 100 as 10 groups of 10.',
    learningActivities: ['100 chart mystery picture reveal', 'Counting 10-kobo and 10-naira stacks'],
    teachingResources: ['100-Square Grid Chart', 'Ten-Stick Bundles'],
    practiceOverview: 'Fill in missing numbers in the 100 chart.',
    assessmentCount: 5,
    masteryBenchmark: 'Count in 10s up to 100 without error.'
  },
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 2,
    topic: 'Nigerian Currency: Identifying ₦10, ₦20, ₦50, ₦100 Notes',
    subtopic: 'Color, Features, Portraits, and Market Transactions',
    theme: 'Measurement and Commerce',
    subject: 'Mathematics',
    classLevel: 'Primary 1',
    term: 3,
    lessonId: 'p1_math_t3_w2',
    durationMinutes: 45,
    learningOutcome: 'Pupils recognize Nigerian banknotes and calculate simple market purchases.',
    performanceObjectives: [
      'Identify ₦10, ₦20, ₦50, and ₦100 notes by color and portrait',
      'State the value of each banknote',
      'Calculate change from small purchases (e.g. buy biscuit for ₦30 from ₦50)'
    ],
    competencies: ['Financial Literacy', 'Applied Problem Solving', 'Civic Knowledge'],
    contentSummary: 'Nigerian polymer and paper currency; portraits of national heroes; simple market buying.',
    learningActivities: ['Interactive Nigerian market stall buying game', 'Matching notes to product price tags'],
    teachingResources: ['Sample Nigerian Banknotes (₦10, ₦20, ₦50, ₦100)', 'Market Stall Price Cards'],
    practiceOverview: 'Count the total money in naira notes.',
    assessmentCount: 5,
    masteryBenchmark: 'Accurately identify all 4 Nigerian banknotes.'
  },

  // =========================================================================
  // PRIMARY 2, 3, 4, 5, 6 Core Topics with NERDC 18-Level Structure
  // =========================================================================
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 1,
    topic: 'Numbers up to 100 & Place Value (Hundreds, Tens, Units)',
    subtopic: '3-Digit Place Value Expansion (H, T, U)',
    theme: 'Number and Numeration',
    subject: 'Mathematics',
    classLevel: 'Primary 2',
    term: 1,
    lessonId: 'p2_math_w1',
    durationMinutes: 45,
    learningOutcome: 'Pupils expand 3-digit numbers into Hundreds, Tens, and Units (e.g. 145 = 100 + 40 + 5).',
    performanceObjectives: ['Read numbers up to 999', 'Identify value of underlined digit', 'Write numbers in words and figures'],
    competencies: ['Place Value Proficiency', 'Mathematical Communication'],
    contentSummary: 'Place value tables (HTU); standard and expanded forms of 3-digit whole numbers.',
    learningActivities: ['Expanding numbers on 3-column chart', 'Abacus placement'],
    teachingResources: ['HTU Abacus', 'Base-10 Blocks'],
    practiceOverview: 'Expand numbers into Hundreds, Tens, and Units.',
    assessmentCount: 5,
    masteryBenchmark: 'Expand 3-digit numbers with ≥ 80% accuracy.'
  },
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 1,
    topic: 'Whole Numbers up to 1000 & Place Value Expansion',
    subtopic: '4-Digit Place Value (Thousands, Hundreds, Tens, Units)',
    theme: 'Number and Numeration',
    subject: 'Mathematics',
    classLevel: 'Primary 3',
    term: 1,
    lessonId: 'p3_math_w1',
    durationMinutes: 45,
    learningOutcome: 'Pupils read, write, and order numbers up to 1000 with complete place value comprehension.',
    performanceObjectives: ['Represent numbers up to 1000 on abacus', 'Compare 4-digit numbers using >, <, =', 'Round numbers to nearest 10'],
    competencies: ['Numerical Estimation', 'Quantitative Analysis'],
    contentSummary: 'Thousands column; comparing magnitudes; ordering ascending and descending.',
    learningActivities: ['Number sorting races', 'Interactive market inventory counting'],
    teachingResources: ['4-Spike Abacus', 'Place Value Cards'],
    practiceOverview: 'Identify value of digits in 4-digit numbers.',
    assessmentCount: 5,
    masteryBenchmark: 'Score ≥ 80% on 4-digit place value diagnostic.'
  },
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 1,
    topic: 'Fractions: Proper, Improper, Mixed Numbers & Equivalence',
    subtopic: 'Simplifying Fractions and Finding Lowest Common Denominators',
    theme: 'Fractions and Decimals',
    subject: 'Mathematics',
    classLevel: 'Primary 4',
    term: 1,
    lessonId: 'p4_math_w1',
    durationMinutes: 45,
    learningOutcome: 'Pupils differentiate fraction types, convert improper to mixed fractions, and calculate equivalent fractions.',
    performanceObjectives: ['Convert 7/3 to 2 1/3', 'Find 3 equivalent fractions for 2/5', 'Add fractions with like denominators'],
    competencies: ['Fractional Calculation', 'Problem Solving'],
    contentSummary: 'Types of fractions; cross-multiplication for equivalence; numerator/denominator rules.',
    learningActivities: ['Fraction wall visual builder', 'Cooking recipe measurement calculations'],
    teachingResources: ['Fraction Wall Chart', 'Fraction Strips'],
    practiceOverview: 'Simplify fractions and calculate equivalents.',
    assessmentCount: 5,
    masteryBenchmark: 'Correctly solve fraction conversion and addition problems.'
  },
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 1,
    topic: 'Decimals, Percentages & Everyday Nigerian Currency (Naira & Kobo)',
    subtopic: 'Converting Decimals to Fractions, Percentages, and Currency Values',
    theme: 'Applied Mathematics and Commerce',
    subject: 'Mathematics',
    classLevel: 'Primary 5',
    term: 1,
    lessonId: 'p5_math_w1',
    durationMinutes: 45,
    learningOutcome: 'Pupils convert between decimals, fractions, and percentages, and calculate transactions in Naira & Kobo.',
    performanceObjectives: ['Convert 0.25 to 1/4 and 25%', 'Calculate percentage discounts in Nigerian supermarket sales', 'Perform addition and subtraction of decimal currencies'],
    competencies: ['Commercial Arithmetic', 'Financial Decision Making'],
    contentSummary: 'Tenths, hundredths, thousandths; % symbol as per hundred; budget management.',
    learningActivities: ['Running a simulated Nigerian stationery store', 'Calculating 10% discount on textbooks'],
    teachingResources: ['Nigerian Receipt Slips', 'Percentage Grids', 'Currency Calculator'],
    practiceOverview: 'Calculate totals and percentage discounts in Naira.',
    assessmentCount: 5,
    masteryBenchmark: 'Demonstrate ≥ 80% proficiency in decimal and percentage arithmetic.'
  },
  {
    curriculumVersion: 'NERDC Revised 9-Year BEC',
    week: 1,
    topic: 'Quantitative Reasoning & Advanced Problem Solving',
    subtopic: 'National Common Entrance Examination (NCEE) Multi-step Patterns',
    theme: 'Logical and Quantitative Aptitude',
    subject: 'Mathematics',
    classLevel: 'Primary 6',
    term: 1,
    lessonId: 'p6_math_w1',
    durationMinutes: 45,
    learningOutcome: 'Pupils master pattern decoding, quantitative diagrams, and multi-step logic problems for NCEE success.',
    performanceObjectives: ['Decode complex number operation boxes', 'Solve time, speed, and distance word problems', 'Apply algebraic substitution (find x in 3x + 4 = 19)'],
    competencies: ['Advanced Problem Solving', 'Exam Readiness', 'Logical Deduction'],
    contentSummary: 'Sample NCEE quantitative patterns; multi-tier operations; speed accuracy strategies.',
    learningActivities: ['Timed quantitative challenge with Teacher Tunde', 'Step-by-step pattern reverse-engineering'],
    teachingResources: ['Past Common Entrance Quantitative Papers', 'Digital Countdown Timer'],
    practiceOverview: 'Solve 5 past National Common Entrance quantitative patterns.',
    assessmentCount: 5,
    masteryBenchmark: 'Score 80%+ under timed NCEE test conditions.'
  }
];

export const PRIMARY_1_TERM_1_CATALOG = CURRICULUM_CATALOG.filter((c) => c.classLevel === 'Primary 1');

/**
 * Helper to retrieve complete 18-level NERDC specification for any curriculum item
 */
export function getNerdcHierarchyDetails(item: CurriculumTopicSummary | Partial<Lesson>) {
  return {
    curriculumVersion: item.curriculumVersion || 'NERDC Revised 9-Year BEC',
    classLevel: item.classLevel || 'Primary 1',
    subject: item.subject || 'Mathematics',
    term: typeof item.term === 'number' ? (item.term === 1 ? 'First Term' : item.term === 2 ? 'Second Term' : 'Third Term') : (item.term || 'First Term'),
    week: `Week ${item.week || 1}`,
    theme: item.theme || 'Core Foundational Subject Domain',
    topic: item.topic || 'Subject Curriculum Topic',
    subtopic: item.subtopic || item.subTopic || 'Concrete Topic Breakdown and Applications',
    learningOutcome: item.learningOutcome || 'Mastery of foundational competencies as designated by NERDC syllabus standards.',
    performanceObjectives: item.performanceObjectives || [
      'Demonstrate deep conceptual grasp of the week\'s instructional unit',
      'Apply lessons learned to solve real-world Nigerian contextual challenges',
      'Attain passing threshold on the end-of-lesson mastery assessment'
    ],
    competencies: item.competencies || ['Critical Thinking', 'Problem Solving', 'Communication', 'Civic & Cultural Values'],
    content: item.contentSummary || 'Comprehensive NERDC syllabus aligned instructional core.',
    learningActivities: item.learningActivities || [
      'Interactive AI Teacher Whiteboard Demonstration (15 Mins)',
      'Concrete Nigerian Teaching Aid Physical/Digital Experimentation (10 Mins)',
      'Interactive Guided Practice with Patient Diagnostic Remediation (10 Mins)'
    ],
    teachingResources: item.teachingResources || ['Digital Interactive Whiteboard', 'Concrete Nigerian Cultural Teaching Aids', 'Phonics & Numeracy Flashcards'],
    lesson45MinPhases: [
      { phase: 'Phase 1: Welcome & Revision', durationMinutes: 5, description: 'Warm-up, prior knowledge activation, and lesson objective setting.' },
      { phase: 'Phase 2: AI Teacher Explanation', durationMinutes: 15, description: 'Step-by-step whiteboard conceptual exposition by Nigerian teachers.' },
      { phase: 'Phase 3: Concrete Aid Demo', durationMinutes: 10, description: 'Hands-on manipulation of Nigerian physical aids (oranges, counters, abacus, bread).' },
      { phase: 'Phase 4: Guided Practice', durationMinutes: 10, description: 'Interactive questions with instant patient hints and audio remediation.' },
      { phase: 'Phase 5: Mastery & Assessment', durationMinutes: 5, description: '5 diagnostic questions to measure mastery and generate parent WhatsApp report.' }
    ],
    practice: (item as any).practiceOverview || 'Step-by-step interactive tasks with instant feedback and culturally warm Nigerian encouragements.',
    assessment: `${(item as any).assessmentCount || 5} Timed Diagnostic Questions covering recall, application, and mastery.`,
    mastery: (item as any).masteryBenchmark || 'Mastery standard: ≥ 80% score unlocks the Golden Pupil Star and advances to the next week.'
  };
}




