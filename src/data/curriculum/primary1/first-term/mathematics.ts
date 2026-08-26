import { Lesson } from '../../../../types';

export const PRIMARY_1_TERM_1_MATH: Lesson[] = [
  {
    id: 'pri1_term1_math_week1',
    topic: 'Counting and Writing Numbers 1 to 5',
    subTopic: 'One-to-one correspondence with oranges and counters',
    subject: 'Mathematics',
    classLevel: 'Primary 1',
    term: 'First Term',
    week: 1,
    standardDurationMinutes: 45,
    learningObjectives: [
      'Count concrete objects from 1 to 5 accurately',
      'Identify and match numerals 1, 2, 3, 4, 5 with their quantities',
      'Write numerals 1 to 5 with correct stroke sequence',
    ],
    phases: {
      welcome_revision: {
        phase: 'welcome_revision',
        phaseNumber: 1,
        title: 'Welcome & Counting Warmup',
        durationMinutes: 5,
        teacherScript:
          "E kaaro! Good morning, my dear star! Today we are counting sweet oranges from the market. Are you ready?",
        keyPoints: ['Warm greeting', 'Number rhyme 1 to 5', 'Confidence building'],
        whiteboardNotes: ['1, 2, 3, 4, 5', 'Counting together!'],
      },
      introduction: {
        phase: 'introduction',
        phaseNumber: 2,
        title: 'Introduction to Numbers 1 to 5',
        durationMinutes: 5,
        teacherScript:
          'Look at these delicious oranges! Let us count them one by one. 1, 2, 3, 4, and 5!',
        keyPoints: ['One-to-one counting', 'Touch each object'],
      },
      teaching_explanation: {
        phase: 'teaching_explanation',
        phaseNumber: 3,
        title: 'Teacher Explanation with Real Counters',
        durationMinutes: 15,
        teacherScript:
          'When we have one orange, we write the number 1. When we add another one, it becomes 2. Let us trace number 2 like a little duck in the water!',
        keyPoints: ['Number strokes', 'Quantity association'],
        teachingAid: {
          id: 'aid_oranges_1_5',
          type: 'counters',
          title: 'Nigerian Sweet Oranges Counter',
          description: 'Drag and count sweet oranges on the table',
          interactiveData: { count: 5, itemName: 'orange' },
        },
      },
      guided_practice: {
        phase: 'guided_practice',
        phaseNumber: 4,
        title: 'Guided Practice & Interactive Matching',
        durationMinutes: 10,
        teacherScript:
          'Now it is your turn! Touch the 3 oranges on the screen and tap number 3.',
        keyPoints: ['Active child interaction', 'Immediate feedback'],
      },
      assessment: {
        phase: 'assessment',
        phaseNumber: 5,
        title: 'Quick Mastery Assessment',
        durationMinutes: 5,
        teacherScript:
          'Super work! Let us see if you have truly mastered counting 1 to 5.',
        keyPoints: ['3 quick questions', '80% mastery target'],
      },
      feedback_recommendation: {
        phase: 'feedback_recommendation',
        phaseNumber: 6,
        title: 'Teacher Praise & Home Coaching Tip',
        durationMinutes: 5,
        teacherScript:
          'Champion! You counted all 5 oranges perfectly. Tonight, count 5 spoons at dinner with Mummy!',
        keyPoints: ['Encouragement', 'Home practical activity'],
      },
    },
    assessmentQuestions: [
      {
        id: 'q_p1_w1_1',
        prompt: 'How many sweet oranges are in this basket? 🍊 🍊 🍊',
        questionType: 'multiple_choice',
        correctOptionId: 'opt_3',
        hint: 'Touch each orange slowly: 1... 2... 3!',
        patientRemediation:
          'Good try! Let us count together again: one orange, two oranges, three oranges! So there are 3.',
        options: [
          { id: 'opt_2', text: '2 oranges' },
          { id: 'opt_3', text: '3 oranges' },
          { id: 'opt_4', text: '4 oranges' },
        ],
      },
    ],
  },
];
