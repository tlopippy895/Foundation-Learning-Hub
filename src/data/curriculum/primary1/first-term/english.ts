import { Lesson } from '../../../../types';

export const PRIMARY_1_TERM_1_ENGLISH: Lesson[] = [
  {
    id: 'pri1_term1_eng_week1',
    topic: 'Phonics: Letter Sounds /a/, /b/, /c/',
    subTopic: 'Sound identification, Nigerian vocabulary (Ant, Ball, Cat)',
    subject: 'English Language',
    classLevel: 'Primary 1',
    term: 'First Term',
    week: 1,
    standardDurationMinutes: 45,
    learningObjectives: [
      'Pronounce the phonics sounds /a/, /b/, /c/ clearly',
      'Identify beginning letter sounds in common words',
      'Blend simple initial sounds with enthusiasm',
    ],
    phases: {
      welcome_revision: {
        phase: 'welcome_revision',
        phaseNumber: 1,
        title: 'Phonics Warmup & Welcome Song',
        durationMinutes: 5,
        teacherScript:
          "Welcome back, my star! Today we are learning the magical sounds of letters: /a/, /b/, and /c/!",
        keyPoints: ['Song', 'Tongue exercise'],
      },
      introduction: {
        phase: 'introduction',
        phaseNumber: 2,
        title: 'Meet the Letter Sounds',
        durationMinutes: 5,
        teacherScript:
          "Letter A says /a/ as in Apple and Ant. Letter B says /b/ as in Ball and Bag!",
        keyPoints: ['Sound association', 'Visual flashcards'],
      },
      teaching_explanation: {
        phase: 'teaching_explanation',
        phaseNumber: 3,
        title: 'Teacher Phonics Demonstration',
        durationMinutes: 15,
        teacherScript:
          "Listen carefully: /a/ - /a/ - Apple. Open your mouth wide like you want to take a bite of sweet mango!",
        keyPoints: ['Mouth shape', 'Phonics blending'],
      },
      guided_practice: {
        phase: 'guided_practice',
        phaseNumber: 4,
        title: 'Sound & Picture Matching',
        durationMinutes: 10,
        teacherScript: 'Which picture starts with the /b/ sound? Ball or Apple?',
        keyPoints: ['Phonics practice'],
      },
      assessment: {
        phase: 'assessment',
        phaseNumber: 5,
        title: 'Phonics Assessment',
        durationMinutes: 5,
        teacherScript: 'Let us test your ears! Tap the word that starts with /c/.',
        keyPoints: ['Mastery evaluation'],
      },
      feedback_recommendation: {
        phase: 'feedback_recommendation',
        phaseNumber: 6,
        title: 'Teacher Praise & Home Activity',
        durationMinutes: 5,
        teacherScript:
          'Excellent pronunciation! Today at home, find 2 objects that start with /b/!',
        keyPoints: ['Encouragement', 'Home practice'],
      },
    },
    assessmentQuestions: [
      {
        id: 'q_p1_eng_w1_1',
        prompt: 'Which word starts with the sound /b/?',
        questionType: 'multiple_choice',
        correctOptionId: 'opt_ball',
        hint: 'Say /b/... /b/... Ball!',
        patientRemediation:
          'Great effort! /b/ makes the sound for Ball. Cat starts with /c/.',
        options: [
          { id: 'opt_apple', text: '🍎 Apple (/a/)' },
          { id: 'opt_ball', text: '⚽ Ball (/b/)' },
          { id: 'opt_cat', text: '🐱 Cat (/c/)' },
        ],
      },
    ],
  },
];
