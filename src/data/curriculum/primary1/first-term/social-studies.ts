import { Lesson } from '../../../../types';

export const PRIMARY_1_TERM_1_SOCIAL_STUDIES: Lesson[] = [
  {
    id: 'pri1_term1_soc_week1',
    topic: 'My Family: Nuclear and Extended Family in Nigeria',
    subTopic: 'Members of the family, roles, showing respect (Ekaaro/Ina kwana/Bawoni)',
    subject: 'Social Studies',
    classLevel: 'Primary 1',
    term: 'First Term',
    week: 1,
    standardDurationMinutes: 45,
    learningObjectives: [
      'Define what a family is with simple words',
      'Name members of a nuclear family (Father, Mother, Children)',
      'Demonstrate traditional Nigerian greetings showing respect for elders',
    ],
    phases: {
      welcome_revision: {
        phase: 'welcome_revision',
        phaseNumber: 1,
        title: 'Family Greeting & Warmup',
        durationMinutes: 5,
        teacherScript:
          'Kedu! How are you doing today? Let us talk about the wonderful people in our homes: our family!',
        keyPoints: ['Respectful greeting', 'Family love'],
        whiteboardNotes: ['👨‍👩‍👧‍👦 Our Family', 'Father, Mother, Brother, Sister, Baby'],
      },
      introduction: {
        phase: 'introduction',
        phaseNumber: 2,
        title: 'Who is in Our Family?',
        durationMinutes: 5,
        teacherScript:
          'A nuclear family is made up of father, mother, and children. They live together, care for each other, and share meals!',
        keyPoints: ['Nuclear family definition'],
      },
      teaching_explanation: {
        phase: 'teaching_explanation',
        phaseNumber: 3,
        title: 'Teacher Explanation & Cultural Greetings',
        durationMinutes: 15,
        teacherScript:
          'In Nigeria, we respect our parents and elders. In Yoruba we say "E kaaro ma/sir", in Hausa "Ina kwana", in Igbo "Ututu oma". How do you greet Mummy in the morning?',
        keyPoints: ['Cultural pride and respect', 'Civic values'],
      },
      guided_practice: {
        phase: 'guided_practice',
        phaseNumber: 4,
        title: 'Interactive Family Tree Activity',
        durationMinutes: 10,
        teacherScript:
          'Tap the father and mother on the screen to help them hold hands with their children!',
        keyPoints: ['Interactive participation'],
      },
      assessment: {
        phase: 'assessment',
        phaseNumber: 5,
        title: 'Family Concept Mastery',
        durationMinutes: 5,
        teacherScript: 'Who are the members of a nuclear family?',
        keyPoints: ['Comprehension evaluation'],
      },
      feedback_recommendation: {
        phase: 'feedback_recommendation',
        phaseNumber: 6,
        title: 'Teacher Encouragement & Family Hug',
        durationMinutes: 5,
        teacherScript:
          'Wonderful answers! Give Mummy or Daddy a big warm hug today and say thank you for taking care of you!',
        keyPoints: ['Emotional bonding and values'],
      },
    },
    assessmentQuestions: [
      {
        id: 'q_p1_soc_w1_1',
        prompt: 'Which group makes up a NUCLEAR family?',
        questionType: 'multiple_choice',
        correctOptionId: 'opt_parents_kids',
        hint: 'Father, Mother, and their children!',
        patientRemediation:
          'Good try! A nuclear family consists of Father, Mother, and children.',
        options: [
          { id: 'opt_parents_kids', text: '👨‍👩‍👧 Father, Mother, and Children' },
          { id: 'opt_classmates', text: '🎒 School Classmates' },
          { id: 'opt_passersby', text: '🚶 People on the road' },
        ],
      },
    ],
  },
];
