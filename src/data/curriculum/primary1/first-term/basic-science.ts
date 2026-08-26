import { Lesson } from '../../../../types';

export const PRIMARY_1_TERM_1_BASIC_SCIENCE: Lesson[] = [
  {
    id: 'pri1_term1_sci_week1',
    topic: 'Living and Non-Living Things in Our Environment',
    subTopic: 'Identifying living things around our school and home (Lagos/Abuja environment)',
    subject: 'Basic Science',
    classLevel: 'Primary 1',
    term: 'First Term',
    week: 1,
    standardDurationMinutes: 45,
    learningObjectives: [
      'Define living and non-living things using simple daily examples',
      'Identify 3 living things (goats, mango trees, human beings)',
      'Distinguish living things from non-living objects (chairs, stones, books)',
    ],
    phases: {
      welcome_revision: {
        phase: 'welcome_revision',
        phaseNumber: 1,
        title: 'Nature Observation & Warmup',
        durationMinutes: 5,
        teacherScript:
          'Welcome to Basic Science, my superstar! Look around you. Do you see plants outside? Do you hear the birds singing?',
        keyPoints: ['Observing nature', 'Sensory awareness'],
        whiteboardNotes: ['🌱 Living vs 🪨 Non-Living', 'Things with life move and grow!'],
      },
      introduction: {
        phase: 'introduction',
        phaseNumber: 2,
        title: 'Introduction to Living Things',
        durationMinutes: 5,
        teacherScript:
          'Living things are special! They can grow, they breathe air, and they need food and water just like you!',
        keyPoints: ['Characteristics of living things', 'Growth and feeding'],
      },
      teaching_explanation: {
        phase: 'teaching_explanation',
        phaseNumber: 3,
        title: 'Teacher Exploration with Interactive Science Board',
        durationMinutes: 15,
        teacherScript:
          'A goat can run and bleat "Meeh!" - it is a living thing. A stone cannot breathe or eat Agege bread - it is a non-living thing!',
        keyPoints: ['Examples comparison', 'Nigerian ecological context'],
      },
      guided_practice: {
        phase: 'guided_practice',
        phaseNumber: 4,
        title: 'Interactive Sorting Activity',
        durationMinutes: 10,
        teacherScript:
          'Touch the pictures on your whiteboard. Which ones are living things?',
        keyPoints: ['Active categorization', 'Encouraging prompt'],
      },
      assessment: {
        phase: 'assessment',
        phaseNumber: 5,
        title: 'Mastery Concept Check',
        durationMinutes: 5,
        teacherScript:
          'Let us answer our science challenge! Tap the living thing on the screen.',
        keyPoints: ['Concept verification'],
      },
      feedback_recommendation: {
        phase: 'feedback_recommendation',
        phaseNumber: 6,
        title: 'Teacher Praise & Home Nature Walk',
        durationMinutes: 5,
        teacherScript:
          'Wonderful observation! When you step outside into your compound today, point to one living plant for Mummy to see!',
        keyPoints: ['Practical outdoor connection'],
      },
    },
    assessmentQuestions: [
      {
        id: 'q_p1_sci_w1_1',
        prompt: 'Which of these is a LIVING thing that can grow and breathe?',
        questionType: 'multiple_choice',
        correctOptionId: 'opt_plant',
        hint: 'Living things need water and sunlight to grow tall!',
        patientRemediation:
          'Good thinking! A green plant or tree is a living thing because it grows. A chair or stone cannot grow.',
        options: [
          { id: 'opt_stone', text: '🪨 A smooth stone' },
          { id: 'opt_plant', text: '🌱 A green mango plant' },
          { id: 'opt_pencil', text: '✏️ A wooden pencil' },
        ],
      },
    ],
  },
];
