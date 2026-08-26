import { Lesson } from '../../../../types';

export const PRIMARY_1_TERM_1_CREATIVE_ART: Lesson[] = [
  {
    id: 'pri1_term1_art_week1',
    topic: 'Introduction to Colors and Patterns in Nature',
    subTopic: 'Primary colors (Red, Yellow, Blue) and Ankara pattern recognition',
    subject: 'Creative Art',
    classLevel: 'Primary 1',
    term: 'First Term',
    week: 1,
    standardDurationMinutes: 45,
    learningObjectives: [
      'Identify the three primary colors: Red, Yellow, and Blue',
      'Point out primary colors in local clothes (Ankara) and fruits',
      'Draw and color simple geometric shapes using primary colors',
    ],
    phases: {
      welcome_revision: {
        phase: 'welcome_revision',
        phaseNumber: 1,
        title: 'Color Appreciation & Greeting',
        durationMinutes: 5,
        teacherScript:
          'Look at my beautiful Ankara blouse today! See the bright colors? Today we are artists exploring colors!',
        keyPoints: ['Visual inspiration', 'Nigerian textiles appreciation'],
        whiteboardNotes: ['🎨 Red, 🟡 Yellow, 🔵 Blue', 'Our three primary colors!'],
      },
      introduction: {
        phase: 'introduction',
        phaseNumber: 2,
        title: 'Discovering Primary Colors',
        durationMinutes: 5,
        teacherScript:
          'Red like a ripe hibiscus flower, Yellow like ripe banana, and Blue like the bright morning sky!',
        keyPoints: ['Real world color connections'],
      },
      teaching_explanation: {
        phase: 'teaching_explanation',
        phaseNumber: 3,
        title: 'Teacher Art Demo & Color Palette',
        durationMinutes: 15,
        teacherScript:
          'Primary colors are the kings and queens of all colors! We can make new colors from them. Let us paint a circle with bright yellow sun rays.',
        keyPoints: ['Color theory fundamentals', 'Visual brushwork'],
      },
      guided_practice: {
        phase: 'guided_practice',
        phaseNumber: 4,
        title: 'Interactive Color Matching',
        durationMinutes: 10,
        teacherScript: 'Touch the red color splash and match it to the red tomato!',
        keyPoints: ['Visual discrimination'],
      },
      assessment: {
        phase: 'assessment',
        phaseNumber: 5,
        title: 'Color Mastery Quiz',
        durationMinutes: 5,
        teacherScript: 'Which color is the same as the bright daytime sky?',
        keyPoints: ['Color knowledge check'],
      },
      feedback_recommendation: {
        phase: 'feedback_recommendation',
        phaseNumber: 6,
        title: 'Praise & Home Art Activity',
        durationMinutes: 5,
        teacherScript:
          'Well done, young artist! Show Daddy your favorite blue shirt when he comes home.',
        keyPoints: ['Encouragement'],
      },
    },
    assessmentQuestions: [
      {
        id: 'q_p1_art_w1_1',
        prompt: 'Which of these is one of the three PRIMARY colors?',
        questionType: 'multiple_choice',
        correctOptionId: 'opt_blue',
        hint: 'Think of the three primary colors: Red, Yellow, and Blue!',
        patientRemediation:
          'Good try! Red, Yellow, and Blue are primary colors. Blue is the primary color here.',
        options: [
          { id: 'opt_blue', text: '🔵 Blue' },
          { id: 'opt_brown', text: '🟤 Brown' },
          { id: 'opt_gray', text: '⚪ Gray' },
        ],
      },
    ],
  },
];
