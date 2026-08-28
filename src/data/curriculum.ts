import { Lesson } from '../types';

export const INITIAL_LESSONS: Lesson[] = [
  // ==========================================
  // PRIMARY 1 - MATHEMATICS - FIRST TERM
  // ==========================================
  {
    id: 'p1_math_w1',
    classLevel: 'Primary 1',
    term: 1,
    week: 1,
    subject: 'Mathematics',
    topic: 'Numbers and Numeration (1 to 20)',
    subTopic: 'Counting and Identifying Numbers using Concrete Objects',
    standardDurationMinutes: 45,
    learningObjectives: [
      'Identify and name numbers from 1 to 20 correctly',
      'Count real-life Nigerian objects (oranges, mangoes, exercise books) up to 20',
      'Match written numerals with the corresponding number of objects',
      'Develop confidence in counting one by one without skipping'
    ],
    phases: {
      welcome_revision: {
        phase: 'welcome_revision',
        phaseNumber: 1,
        title: 'Welcome & Revision',
        durationMinutes: 5,
        teacherScript:
          'Welcome to our very first Mathematics home lesson! Today we are learning how to count sweet, juicy Nigerian oranges and pencils. Before we start, let us clap our hands 5 times together: 1, 2, 3, 4, 5! Are you smiling? Let us begin!',
        keyPoints: [
          'Clapping in rhythm to warm up our counting minds',
          'Recalling numbers we see at home and in the market',
          'Every number has a special name and quantity'
        ],
        teachingAid: {
          id: 'aid_p1m_w1_welcome',
          type: 'counters',
          title: 'Warm-up Counting Basket',
          description: 'Click on the fresh oranges to put them in your lesson basket!',
          interactiveData: {
            itemType: 'orange',
            initialCount: 5,
            targetCount: 5,
            label: 'Juicy Oranges'
          }
        }
      },
      introduction: {
        phase: 'introduction',
        phaseNumber: 2,
        title: 'Introduction to Numbers 1 to 20',
        durationMinutes: 10,
        teacherScript:
          'In Nigeria, whenever we go to the market with Mummy or Daddy, we see traders counting yams, eggs, and tomatoes. Numbers help us know exactly how many things we have. Look at our magic board. Each number from 1 to 20 has a symbol and a set of objects.',
        keyPoints: [
          'Numbers are everywhere: our age, shoes, fingers, and pencils',
          'Numeral 1 means one single item',
          'When we count, we touch or point to each item only once'
        ],
        teachingAid: {
          id: 'aid_p1m_w1_chart',
          type: 'number_chart',
          title: 'Numbers 1 to 20 Interactive Chart',
          description: 'Explore numbers from 1 to 20. Tap any number to hear its name and see objects.',
          interactiveData: {
            maxNumber: 20,
            highlightMultiples: 1,
            mode: 'explore'
          }
        }
      },
      teaching_explanation: {
        phase: 'teaching_explanation',
        phaseNumber: 3,
        title: 'Step-by-Step Counting & Number Association',
        durationMinutes: 10,
        teacherScript:
          'Watch carefully as I count our mangoes on the board. One, two, three, four, five, six, seven, eight, nine, ten! After 10 comes 11 (eleven), 12 (twelve), 13 (thirteen), 14 (fourteen), 15 (fifteen), 16 (sixteen), 17 (seventeen), 18 (eighteen), 19 (nineteen), and 20 (twenty). Notice how 14 has a 1 and a 4 together!',
        keyPoints: [
          'Teens numbers (11 to 19) all start with the digit 1',
          '20 is two full groups of 10 fingers',
          'Counting slowly helps us avoid mistakes'
        ],
        teachingAid: {
          id: 'aid_p1m_w1_counters',
          type: 'counters',
          title: 'Interactive Mango Counter',
          description: 'Tap on each mango to count along with the teacher!',
          interactiveData: {
            itemType: 'mango',
            initialCount: 0,
            maxCount: 20,
            targetCount: 12,
            label: 'Sweet Ripe Mangoes'
          }
        }
      },
      guided_practice: {
        phase: 'guided_practice',
        phaseNumber: 4,
        title: 'Guided Practice with Teacher',
        durationMinutes: 10,
        teacherScript:
          'Now it is your turn to shine! I will give you a small challenge, and we will solve it together. Take your time, count each item on the screen carefully.',
        keyPoints: [
          'Count items on screen by pointing to them',
          'Select the matching number card below',
          'If not sure, Teacher will help you count step-by-step'
        ],
        guidedQuestions: [
          {
            id: 'gp_p1m_w1_1',
            prompt: 'How many red exercise books can you count on the teacher\'s table?',
            subPrompt: 'Count carefully one by one.',
            questionType: 'multiple_choice',
            options: [
              { id: 'opt_a', text: '6 books' },
              { id: 'opt_b', text: '8 books' },
              { id: 'opt_c', text: '10 books' }
            ],
            correctOptionId: 'opt_b',
            hint: 'Point to the books from left to right: 1, 2, 3, 4, 5, 6, 7, 8!',
            patientRemediation:
              'Good attempt, my star! Let us count together: 1, 2, 3, 4, 5, 6, 7, and 8. The answer is 8 books!',
            teachingAidRef: {
              id: 'aid_gp_1',
              type: 'counters',
              title: 'Exercise Books on Table',
              description: '8 colorful exercise books',
              interactiveData: { itemType: 'book', initialCount: 8, readOnly: true }
            }
          },
          {
            id: 'gp_p1m_w1_2',
            prompt: 'Which number comes right after 14 when we are counting?',
            questionType: 'multiple_choice',
            options: [
              { id: 'opt_a', text: '13' },
              { id: 'opt_b', text: '15' },
              { id: 'opt_c', text: '16' }
            ],
            correctOptionId: 'opt_b',
            hint: 'Count forward from 12: 12, 13, 14, ...?',
            patientRemediation:
              'A very thoughtful try! Remember: 13, 14, then 15 comes next. Great effort!'
          }
        ]
      },
      assessment: {
        phase: 'assessment',
        phaseNumber: 5,
        title: 'Mastery Assessment',
        durationMinutes: 5,
        teacherScript:
          'You are doing wonderfully! Now let us do our 5 quick mastery questions so you can earn your golden star badge. Answer at your own pace!',
        keyPoints: [
          '5 questions to check your counting mastery',
          'Earn your golden badge and stars'
        ]
      },
      feedback_recommendation: {
        phase: 'feedback_recommendation',
        phaseNumber: 6,
        title: 'Feedback & Mastery Report',
        durationMinutes: 5,
        teacherScript:
          'Clap for yourself! You completed this lesson with great courage. Let us look at your mastery result and what to practice next.',
        keyPoints: [
          'Mastery analysis review',
          'Next recommended home practice'
        ]
      }
    },
    assessmentQuestions: [
      {
        id: 'aq_p1m_w1_1',
        prompt: 'Count the shiny stars in the box. How many are there?',
        questionType: 'multiple_choice',
        options: [
          { id: 'a1', text: '7' },
          { id: 'a2', text: '9' },
          { id: 'a3', text: '11' },
          { id: 'a4', text: '12' }
        ],
        correctOptionId: 'a2',
        hint: 'Touch each star in the box to count: 1, 2, 3... up to 9.',
        patientRemediation:
          'Good attempt! There are 9 bright stars in the box. Let us keep practicing!',
        teachingAidRef: {
          id: 'aid_aq_1',
          type: 'counters',
          title: 'Shiny Stars',
          description: 'Count the 9 stars',
          interactiveData: { itemType: 'star', initialCount: 9, readOnly: true }
        }
      },
      {
        id: 'aq_p1m_w1_2',
        prompt: 'Which number is spelled as "TWELVE"?',
        questionType: 'multiple_choice',
        options: [
          { id: 'b1', text: '20' },
          { id: 'b2', text: '12' },
          { id: 'b3', text: '2' },
          { id: 'b4', text: '11' }
        ],
        correctOptionId: 'b2',
        hint: 'Twelve has a 1 in the tens place and a 2 in the units place: 12.',
        patientRemediation:
          'Nice try! Twelve is written as 12 (one and two together).'
      },
      {
        id: 'aq_p1m_w1_3',
        prompt: 'Bayo has 4 pencils and Mummy bought him 3 more pencils. How many pencils does Bayo have in total?',
        questionType: 'multiple_choice',
        options: [
          { id: 'c1', text: '5 pencils' },
          { id: 'c2', text: '6 pencils' },
          { id: 'c3', text: '7 pencils' },
          { id: 'c4', text: '8 pencils' }
        ],
        correctOptionId: 'c3',
        hint: 'Put 4 pencils in your hand, then add 3 more: 4... 5, 6, 7!',
        patientRemediation:
          'Good effort! 4 plus 3 equals 7 pencils in total.'
      },
      {
        id: 'aq_p1m_w1_4',
        prompt: 'What number comes between 17 and 19?',
        questionType: 'multiple_choice',
        options: [
          { id: 'd1', text: '16' },
          { id: 'd2', text: '18' },
          { id: 'd3', text: '20' },
          { id: 'd4', text: '15' }
        ],
        correctOptionId: 'd2',
        hint: 'Count: 16, 17, [ ? ], 19, 20.',
        patientRemediation:
          'You are close! The number between 17 and 19 is 18.'
      },
      {
        id: 'aq_p1m_w1_5',
        prompt: 'Count the Nigerian 10 Naira notes. If there are 2 notes of 10 Naira, what is the total?',
        questionType: 'multiple_choice',
        options: [
          { id: 'e1', text: '₦12' },
          { id: 'e2', text: '₦15' },
          { id: 'e3', text: '₦20' },
          { id: 'e4', text: '₦30' }
        ],
        correctOptionId: 'e3',
        hint: '10 + 10 = 20 Naira!',
        patientRemediation:
          'Good attempt! 10 Naira plus another 10 Naira gives ₦20.'
      }
    ]
  },

  // PRIMARY 1 - MATHEMATICS - WEEK 2
  {
    id: 'p1_math_w2',
    classLevel: 'Primary 1',
    term: 1,
    week: 2,
    subject: 'Mathematics',
    topic: 'Counting in 2s, 3s, 5s and 10s',
    subTopic: 'Skip Counting Patterns using 100-Square Chart',
    standardDurationMinutes: 45,
    learningObjectives: [
      'Understand the idea of skip counting as jumping by equal steps',
      'Skip count in 2s up to 20 (2, 4, 6, 8, 10...)',
      'Skip count in 5s and 10s up to 50 on the number chart',
      'Identify missing numbers in a counting pattern'
    ],
    phases: {
      welcome_revision: {
        phase: 'welcome_revision',
        phaseNumber: 1,
        title: 'Welcome & Number Chart Jump',
        durationMinutes: 5,
        teacherScript:
          'Welcome back, my star! Today we are learning how to jump like a happy frog on our number chart. Instead of counting one by one, we will skip count in 2s, 5s, and 10s! It makes counting so fast!',
        keyPoints: [
          'Revision of numbers 1 to 20',
          'How pairs of shoes or socks come in 2s'
        ],
        teachingAid: {
          id: 'aid_p1m_w2_welcome',
          type: 'number_line',
          title: 'Froggy Jump Number Line',
          description: 'Watch the frog jump 2 steps at a time!',
          interactiveData: { start: 0, end: 20, step: 2 }
        }
      },
      introduction: {
        phase: 'introduction',
        phaseNumber: 2,
        title: 'Introduction to Skip Counting',
        durationMinutes: 10,
        teacherScript:
          'Look at your hands. Each hand has 5 fingers. When you hold up two hands, that is 5 and 10! When we count our toes and fingers in 5s, we get to 20 very quickly: 5, 10, 15, 20!',
        keyPoints: [
          'Counting in 2s: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20',
          'Counting in 5s: 5, 10, 15, 20, 25, 30',
          'Counting in 10s: 10, 20, 30, 40, 50'
        ],
        teachingAid: {
          id: 'aid_p1m_w2_chart',
          type: 'number_chart',
          title: '100-Square Chart with Skip Highlighting',
          description: 'Click "Highlight 2s", "Highlight 5s", or "Highlight 10s" to see patterns!',
          interactiveData: { maxNumber: 50, highlightMultiples: 2 }
        }
      },
      teaching_explanation: {
        phase: 'teaching_explanation',
        phaseNumber: 3,
        title: 'Finding Patterns in Numbers',
        durationMinutes: 10,
        teacherScript:
          'Look at the columns on the 100-chart when we count in 10s: 10, 20, 30, 40, 50! All of them end in zero (0). When we count in 5s, the numbers end in 5 or 0: 5, 10, 15, 20, 25, 30. That is the secret pattern!',
        keyPoints: [
          'Numbers in 10s end in 0',
          'Numbers in 5s alternate between 5 and 0',
          'Numbers in 2s are even numbers (they always have a pair)'
        ],
        teachingAid: {
          id: 'aid_p1m_w2_counters',
          type: 'counters',
          title: 'Pairs of Shoes Counter',
          description: 'Group items in pairs of 2 to count quickly!',
          interactiveData: { itemType: 'pair', initialCount: 6, label: 'Pairs of Shoes' }
        }
      },
      guided_practice: {
        phase: 'guided_practice',
        phaseNumber: 4,
        title: 'Guided Skip Practice',
        durationMinutes: 10,
        teacherScript:
          'Let us fill in the missing numbers in our Nigerian bus route together!',
        keyPoints: [
          'Look at the pattern step',
          'Find the missing jump'
        ],
        guidedQuestions: [
          {
            id: 'gp_p1m_w2_1',
            prompt: 'Complete the pattern: 2, 4, 6, [ ? ], 10.',
            questionType: 'multiple_choice',
            options: [
              { id: 'opt_a', text: '7' },
              { id: 'opt_b', text: '8' },
              { id: 'opt_c', text: '9' }
            ],
            correctOptionId: 'opt_b',
            hint: 'Add 2 to the number 6: 6 + 2 = ?',
            patientRemediation: 'Good try! 6 plus 2 steps gives 8. The pattern is 2, 4, 6, 8, 10!'
          }
        ]
      },
      assessment: {
        phase: 'assessment',
        phaseNumber: 5,
        title: 'Mastery Assessment',
        durationMinutes: 5,
        teacherScript: 'Let us test our skip counting speed and accuracy! You can do it!',
        keyPoints: ['Check understanding of 2s, 5s, and 10s patterns']
      },
      feedback_recommendation: {
        phase: 'feedback_recommendation',
        phaseNumber: 6,
        title: 'Feedback & Recommendation',
        durationMinutes: 5,
        teacherScript: 'Great work! You are now a master of skip counting patterns!',
        keyPoints: ['Review score and suggestions']
      }
    },
    assessmentQuestions: [
      {
        id: 'aq_p1m_w2_1',
        prompt: 'What is the next number in this sequence: 10, 20, 30, 40, [ ? ]',
        questionType: 'multiple_choice',
        options: [
          { id: 'w2_1a', text: '45' },
          { id: 'w2_1b', text: '50' },
          { id: 'w2_1c', text: '60' },
          { id: 'w2_1d', text: '41' }
        ],
        correctOptionId: 'w2_1b',
        hint: 'We are counting in 10s: 10, 20, 30, 40, 50!',
        patientRemediation: 'Good attempt! Counting in 10s gives 10, 20, 30, 40, 50.'
      },
      {
        id: 'aq_p1m_w2_2',
        prompt: 'If you have 4 pairs of shoes, how many single shoes do you have altogether?',
        questionType: 'multiple_choice',
        options: [
          { id: 'w2_2a', text: '6 shoes' },
          { id: 'w2_2b', text: '8 shoes' },
          { id: 'w2_2c', text: '10 shoes' },
          { id: 'w2_2d', text: '4 shoes' }
        ],
        correctOptionId: 'w2_2b',
        hint: 'Count in 2s for 4 pairs: 2, 4, 6, 8!',
        patientRemediation: 'Nice effort! 4 pairs means 2 + 2 + 2 + 2 = 8 shoes.'
      },
      {
        id: 'aq_p1m_w2_3',
        prompt: 'Fill in the missing number: 5, 10, 15, [ ? ], 25, 30.',
        questionType: 'multiple_choice',
        options: [
          { id: 'w2_3a', text: '16' },
          { id: 'w2_3b', text: '18' },
          { id: 'w2_3c', text: '20' },
          { id: 'w2_3d', text: '22' }
        ],
        correctOptionId: 'w2_3c',
        hint: 'Count in 5s: 5, 10, 15, 20, 25!',
        patientRemediation: 'Good try! 15 + 5 gives 20.'
      },
      {
        id: 'aq_p1m_w2_4',
        prompt: 'Which of these numbers is NOT part of counting in 2s starting from 2?',
        questionType: 'multiple_choice',
        options: [
          { id: 'w2_4a', text: '4' },
          { id: 'w2_4b', text: '7' },
          { id: 'w2_4c', text: '10' },
          { id: 'w2_4d', text: '12' }
        ],
        correctOptionId: 'w2_4b',
        hint: '7 is an odd number, it does not end in 0, 2, 4, 6, or 8.',
        patientRemediation: '7 cannot be paired evenly, so it is not in the 2s pattern.'
      },
      {
        id: 'aq_p1m_w2_5',
        prompt: 'If Chioma counts 3 groups of 5 mangoes, how many mangoes does she have in total?',
        questionType: 'multiple_choice',
        options: [
          { id: 'w2_5a', text: '10' },
          { id: 'w2_5b', text: '15' },
          { id: 'w2_5c', text: '20' },
          { id: 'w2_5d', text: '25' }
        ],
        correctOptionId: 'w2_5b',
        hint: 'Count 5 three times: 5, 10, 15!',
        patientRemediation: 'Well tried! 3 groups of 5 equals 15 mangoes.'
      }
    ]
  },

  // PRIMARY 1 - MATHEMATICS - WEEK 3
  {
    id: 'p1_math_w3',
    classLevel: 'Primary 1',
    term: 1,
    week: 3,
    subject: 'Mathematics',
    topic: 'Place Value (Tens and Units)',
    subTopic: 'Bundles of 10 and Single Units up to 99',
    standardDurationMinutes: 45,
    learningObjectives: [
      'Understand the meaning of "Tens" and "Units"',
      'Recognize that 10 single items form 1 bundle of Ten',
      'Identify the digit in Tens place and Units place for numbers up to 50',
      'Use place value cards and abacus to represent 2-digit numbers'
    ],
    phases: {
      welcome_revision: {
        phase: 'welcome_revision',
        phaseNumber: 1,
        title: 'Welcome & The Story of 10 Sticks',
        durationMinutes: 5,
        teacherScript:
          'Welcome, my superstar mathematician! Today we are learning the big secret of numbers: Place Value! When we have 10 single matchsticks, we tie them together with a rubber band to make 1 bundle of TEN. Let us explore together!',
        keyPoints: [
          'Revision of counting up to 20',
          'A bundle of 10 sticks = 1 Ten',
          'Single leftover sticks = Units'
        ],
        teachingAid: {
          id: 'aid_p1m_w3_blocks',
          type: 'place_value',
          title: 'Tens & Units Interactive Blocks',
          description: 'See how bundles of 10 (Tens) and single cubes (Units) build numbers.',
          interactiveData: { tens: 2, units: 4 }
        }
      },
      introduction: {
        phase: 'introduction',
        phaseNumber: 2,
        title: 'Understanding Tens (T) and Units (U)',
        durationMinutes: 10,
        teacherScript:
          'Look at the number 24. It has two digits: 2 and 4. The 2 on the left means 2 Tens (which is 20). The 4 on the right means 4 Units (4 singles). So 24 = 2 Tens and 4 Units!',
        keyPoints: [
          'Left digit = Tens (T)',
          'Right digit = Units (U)',
          'Example: 35 is 3 Tens and 5 Units'
        ],
        teachingAid: {
          id: 'aid_p1m_w3_place_chart',
          type: 'place_value',
          title: 'Place Value Abacus & Grid',
          description: 'Change the tens and units slider to see the number change instantly!',
          interactiveData: { tens: 3, units: 5, interactive: true }
        }
      },
      teaching_explanation: {
        phase: 'teaching_explanation',
        phaseNumber: 3,
        title: 'Decomposing Numbers into Tens and Units',
        durationMinutes: 10,
        teacherScript:
          'Let us practice with Teacher Amaka / Teacher Tunde. If I have 18 pencils, that is 1 bundle of 10 pencils and 8 single pencils. 1 Ten + 8 Units = 18. What about 30? That is 3 Tens and 0 Units!',
        keyPoints: [
          '1 Ten + 0 Units = 10',
          '2 Tens + 5 Units = 25',
          '4 Tens + 0 Units = 40'
        ],
        teachingAid: {
          id: 'aid_p1m_w3_counters',
          type: 'place_value',
          title: 'Place Value Bundles',
          description: 'Interactive visual blocks for Tens and Units.',
          interactiveData: { tens: 1, units: 8 }
        }
      },
      guided_practice: {
        phase: 'guided_practice',
        phaseNumber: 4,
        title: 'Guided Place Value Practice',
        durationMinutes: 10,
        teacherScript: 'Let us try one together! Tell me how many Tens and Units are in this number.',
        keyPoints: ['Identify the place value columns T and U'],
        guidedQuestions: [
          {
            id: 'gp_p1m_w3_1',
            prompt: 'In the number 47, what is the value of the digit 4?',
            questionType: 'multiple_choice',
            options: [
              { id: 'opt_a', text: '4 Units (4)' },
              { id: 'opt_b', text: '4 Tens (40)' },
              { id: 'opt_c', text: '400' }
            ],
            correctOptionId: 'opt_b',
            hint: '4 is in the Tens column, so it means 4 Tens or 40.',
            patientRemediation:
              'Good effort! Since 4 is on the left side (Tens), it stands for 4 Tens (40).'
          }
        ]
      },
      assessment: {
        phase: 'assessment',
        phaseNumber: 5,
        title: 'Mastery Assessment',
        durationMinutes: 5,
        teacherScript: 'You are doing great! Let us take our 5 place value mastery questions.',
        keyPoints: ['Test Tens and Units understanding']
      },
      feedback_recommendation: {
        phase: 'feedback_recommendation',
        phaseNumber: 6,
        title: 'Feedback & Next Steps',
        durationMinutes: 5,
        teacherScript: 'Well done! Place value will make addition and subtraction super easy for you!',
        keyPoints: ['Review report']
      }
    },
    assessmentQuestions: [
      {
        id: 'aq_p1m_w3_1',
        prompt: 'How many Tens and Units are in the number 36?',
        questionType: 'multiple_choice',
        options: [
          { id: 'w3_1a', text: '6 Tens and 3 Units' },
          { id: 'w3_1b', text: '3 Tens and 6 Units' },
          { id: 'w3_1c', text: '30 Tens and 6 Units' },
          { id: 'w3_1d', text: '9 Units' }
        ],
        correctOptionId: 'w3_1b',
        hint: 'First digit (3) is Tens, second digit (6) is Units.',
        patientRemediation: 'Good try! In 36, 3 is the Tens and 6 is the Units.'
      },
      {
        id: 'aq_p1m_w3_2',
        prompt: 'What number is made of 5 Tens and 2 Units?',
        questionType: 'multiple_choice',
        options: [
          { id: 'w3_2a', text: '25' },
          { id: 'w3_2b', text: '52' },
          { id: 'w3_2c', text: '7' },
          { id: 'w3_2d', text: '502' }
        ],
        correctOptionId: 'w3_2b',
        hint: '5 Tens = 50, plus 2 Units = 52.',
        patientRemediation: 'Nice attempt! 5 Tens (50) + 2 Units (2) = 52.'
      },
      {
        id: 'aq_p1m_w3_3',
        prompt: 'In the number 19, which digit represents the Units?',
        questionType: 'multiple_choice',
        options: [
          { id: 'w3_3a', text: '1' },
          { id: 'w3_3b', text: '9' },
          { id: 'w3_3c', text: '10' },
          { id: 'w3_3d', text: '19' }
        ],
        correctOptionId: 'w3_3b',
        hint: 'Units is the last digit on the right: 9.',
        patientRemediation: 'The rightmost digit in 19 is 9, which represents 9 Units.'
      },
      {
        id: 'aq_p1m_w3_4',
        prompt: 'What is 2 Tens equal to?',
        questionType: 'multiple_choice',
        options: [
          { id: 'w3_4a', text: '2' },
          { id: 'w3_4b', text: '12' },
          { id: 'w3_4c', text: '20' },
          { id: 'w3_4d', text: '200' }
        ],
        correctOptionId: 'w3_4c',
        hint: '1 Ten = 10, so 2 Tens = 10 + 10 = 20.',
        patientRemediation: 'Good try! 2 bundles of 10 gives 20.'
      },
      {
        id: 'aq_p1m_w3_5',
        prompt: 'If Emeka has 4 bundles of 10 rubber bands and 3 loose rubber bands, how many rubber bands does he have?',
        questionType: 'multiple_choice',
        options: [
          { id: 'w3_5a', text: '34' },
          { id: 'w3_5b', text: '43' },
          { id: 'w3_5c', text: '7' },
          { id: 'w3_5d', text: '403' }
        ],
        correctOptionId: 'w3_5b',
        hint: '4 Tens and 3 Units make 43!',
        patientRemediation: '4 Tens (40) + 3 Units (3) = 43.'
      }
    ]
  },

  // PRIMARY 1 - MATHEMATICS - WEEK 4
  {
    id: 'p1_math_w4',
    classLevel: 'Primary 1',
    term: 1,
    week: 4,
    subject: 'Mathematics',
    topic: 'Ordering Numbers (Ascending & Descending)',
    subTopic: 'Arranging Numbers from Smallest to Largest and Largest to Smallest',
    standardDurationMinutes: 45,
    learningObjectives: [
      'Understand the meaning of Ascending order (Smallest to Biggest / Climbing up stairs)',
      'Understand the meaning of Descending order (Biggest to Smallest / Coming down stairs)',
      'Compare numbers using greater than (>), less than (<), and equal to (=)',
      'Order sets of numbers up to 30 correctly'
    ],
    phases: {
      welcome_revision: {
        phase: 'welcome_revision',
        phaseNumber: 1,
        title: 'Welcome & Climbing the Number Stairs',
        durationMinutes: 5,
        teacherScript:
          'Welcome to our class! Imagine you are climbing the stairs to your classroom on the first floor. You step on step 1, then step 2, step 3, step 4. That is called ASCENDING order (from smallest to biggest)! When you come down, that is DESCENDING order!',
        keyPoints: ['Ascending = Going UP (Smallest to Biggest)', 'Descending = Going DOWN (Biggest to Smallest)'],
        teachingAid: {
          id: 'aid_p1m_w4_stairs',
          type: 'number_line',
          title: 'Ascending & Descending Number Ladder',
          description: 'Watch the steps go from 1 to 10 and back down!',
          interactiveData: { start: 1, end: 10, step: 1 }
        }
      },
      introduction: {
        phase: 'introduction',
        phaseNumber: 2,
        title: 'Comparing Numbers: Which is Bigger?',
        durationMinutes: 10,
        teacherScript:
          'Before we arrange numbers, we must know which number is bigger. If Zainab has 8 sweets and Femi has 3 sweets, Zainab has MORE sweets (8 is greater than 3). We write: 8 > 3.',
        keyPoints: ['Use number line to see which number is further to the right', 'Bigger numbers come later in counting'],
        teachingAid: {
          id: 'aid_p1m_w4_ladder',
          type: 'number_chart',
          title: 'Comparing Numbers Chart',
          description: 'Compare two numbers and see who has more counters.',
          interactiveData: { maxNumber: 20, mode: 'compare' }
        }
      },
      teaching_explanation: {
        phase: 'teaching_explanation',
        phaseNumber: 3,
        title: 'Step-by-Step Arranging Numbers',
        durationMinutes: 10,
        teacherScript:
          'Look at these numbers: 9, 2, 15, 6. To arrange in ASCENDING order (smallest to largest): First find the smallest (2), then next (6), then (9), and the biggest is (15). So we write: 2, 6, 9, 15. See how neat it is!',
        keyPoints: [
          'Ascending: 2, 6, 9, 15 (Smallest first)',
          'Descending: 15, 9, 6, 2 (Biggest first)'
        ],
        teachingAid: {
          id: 'aid_p1m_w4_interactive',
          type: 'number_line',
          title: 'Ordering Number Line',
          description: 'Place the numbers on the line from smallest to largest.',
          interactiveData: { numbers: [2, 6, 9, 15] }
        }
      },
      guided_practice: {
        phase: 'guided_practice',
        phaseNumber: 4,
        title: 'Guided Ordering Practice',
        durationMinutes: 10,
        teacherScript: 'Let us order these numbers together. Which one should come first?',
        keyPoints: ['Find the smallest number first for ascending order'],
        guidedQuestions: [
          {
            id: 'gp_p1m_w4_1',
            prompt: 'Which set of numbers is arranged in ASCENDING order (smallest to largest)?',
            questionType: 'multiple_choice',
            options: [
              { id: 'opt_a', text: '12, 8, 5, 2' },
              { id: 'opt_b', text: '3, 7, 11, 19' },
              { id: 'opt_c', text: '9, 3, 15, 1' }
            ],
            correctOptionId: 'opt_b',
            hint: 'Ascending starts from the smallest and grows bigger: 3, 7, 11, 19.',
            patientRemediation: 'Good try! 3, 7, 11, 19 goes up from smallest to biggest.'
          }
        ]
      },
      assessment: {
        phase: 'assessment',
        phaseNumber: 5,
        title: 'Mastery Assessment',
        durationMinutes: 5,
        teacherScript: 'Let us take our 5 questions to test your ordering power!',
        keyPoints: ['5 questions on ascending and descending order']
      },
      feedback_recommendation: {
        phase: 'feedback_recommendation',
        phaseNumber: 6,
        title: 'Feedback & Recommendation',
        durationMinutes: 5,
        teacherScript: 'Fantastic! You know how to arrange numbers neatly like a champion!',
        keyPoints: ['Review mastery score']
      }
    },
    assessmentQuestions: [
      {
        id: 'aq_p1m_w4_1',
        prompt: 'Arrange these numbers in ASCENDING order (smallest to largest): 14, 5, 20, 9',
        questionType: 'multiple_choice',
        options: [
          { id: 'w4_1a', text: '5, 9, 14, 20' },
          { id: 'w4_1b', text: '20, 14, 9, 5' },
          { id: 'w4_1c', text: '9, 5, 14, 20' },
          { id: 'w4_1d', text: '5, 14, 9, 20' }
        ],
        correctOptionId: 'w4_1a',
        hint: 'Start with 5 (smallest), then 9, then 14, and finally 20.',
        patientRemediation: 'Smallest is 5, then 9, 14, 20. That is ascending order.'
      },
      {
        id: 'aq_p1m_w4_2',
        prompt: 'What does DESCENDING order mean?',
        questionType: 'multiple_choice',
        options: [
          { id: 'w4_2a', text: 'Arranging from smallest to largest' },
          { id: 'w4_2b', text: 'Arranging from largest to smallest' },
          { id: 'w4_2c', text: 'Adding numbers together' },
          { id: 'w4_2d', text: 'Skip counting in 2s' }
        ],
        correctOptionId: 'w4_2b',
        hint: 'Descending is like walking down the stairs (from highest to lowest).',
        patientRemediation: 'Descending means starting with the biggest number down to the smallest.'
      },
      {
        id: 'aq_p1m_w4_3',
        prompt: 'Which number is LARGER: 18 or 21?',
        questionType: 'multiple_choice',
        options: [
          { id: 'w4_3a', text: '18' },
          { id: 'w4_3b', text: '21' },
          { id: 'w4_3c', text: 'They are equal' }
        ],
        correctOptionId: 'w4_3b',
        hint: '21 has 2 Tens, while 18 has only 1 Ten.',
        patientRemediation: '21 is bigger than 18 because 2 Tens is more than 1 Ten.'
      },
      {
        id: 'aq_p1m_w4_4',
        prompt: 'Arrange in DESCENDING order (largest to smallest): 3, 18, 12, 25',
        questionType: 'multiple_choice',
        options: [
          { id: 'w4_4a', text: '3, 12, 18, 25' },
          { id: 'w4_4b', text: '25, 18, 12, 3' },
          { id: 'w4_4c', text: '25, 12, 18, 3' },
          { id: 'w4_4d', text: '18, 25, 12, 3' }
        ],
        correctOptionId: 'w4_4b',
        hint: 'Start with 25 (largest), then 18, 12, and 3.',
        patientRemediation: '25 is biggest, down to 18, 12, and 3.'
      },
      {
        id: 'aq_p1m_w4_5',
        prompt: 'Which symbol correctly completes the sentence: 15 [ ? ] 11',
        questionType: 'multiple_choice',
        options: [
          { id: 'w4_5a', text: '> (greater than)' },
          { id: 'w4_5b', text: '< (less than)' },
          { id: 'w4_5c', text: '= (equal to)' }
        ],
        correctOptionId: 'w4_5a',
        hint: '15 is bigger than 11, so 15 > 11.',
        patientRemediation: '15 is greater than 11, so we write 15 > 11.'
      }
    ]
  },

  // ==========================================
  // PRIMARY 1 - ENGLISH LANGUAGE - FIRST TERM
  // ==========================================
  {
    id: 'p1_eng_w1',
    classLevel: 'Primary 1',
    term: 1,
    week: 1,
    subject: 'English Language',
    topic: 'Alphabet Revision & Phonics Sounds',
    subTopic: 'Letter Sounds /a/, /b/, /c/, /d/, /e/, /f/ with Familiar Nigerian Objects',
    standardDurationMinutes: 45,
    learningObjectives: [
      'Identify uppercase and lowercase letters of the English alphabet',
      'Produce pure phonic letter sounds (e.g. /a/ as in apple, /b/ as in ball, /c/ as in cat)',
      'Connect letter sounds with Nigerian words (e.g. /y/ for yam, /m/ for mango)',
      'Build phonemic awareness to prepare for reading'
    ],
    phases: {
      welcome_revision: {
        phase: 'welcome_revision',
        phaseNumber: 1,
        title: 'Welcome & The Alphabet Song',
        durationMinutes: 5,
        teacherScript:
          'Good day, my brilliant student! Welcome to our English Language home lesson. Letters are like magic keys that unlock all the storybooks in the world! Today we are learning the sounds that letters make. Let us sing our alphabet song with big smiles!',
        keyPoints: [
          'Singing A-B-C-D-E-F-G',
          'Every letter has a name AND a sound',
          'We use sounds to read words'
        ],
        teachingAid: {
          id: 'aid_p1e_w1_phonics',
          type: 'phonics_cards',
          title: 'Interactive Phonics Board',
          description: 'Tap on any letter card to hear its sound and see an illustrated picture!',
          interactiveData: {
            letters: [
              { letter: 'A a', sound: '/æ/', word: 'Apple / Ant', icon: '🍎' },
              { letter: 'B b', sound: '/b/', word: 'Ball / Bag', icon: '⚽' },
              { letter: 'C c', sound: '/k/', word: 'Cat / Cup', icon: '🐱' },
              { letter: 'D d', sound: '/d/', word: 'Dog / Drum', icon: '🥁' },
              { letter: 'E e', sound: '/e/', word: 'Egg / Elephant', icon: '🥚' },
              { letter: 'F f', sound: '/f/', word: 'Fish / Fan', icon: '🐟' }
            ]
          }
        }
      },
      introduction: {
        phase: 'introduction',
        phaseNumber: 2,
        title: 'Letters vs Sounds',
        durationMinutes: 10,
        teacherScript:
          'Listen carefully: The letter name is "B", but the letter sound is /b/, /b/, /b/ like in "Ball" or "Basket". The letter name is "M", but its sound is /m/, /m/, /m/ like in "Mango" or "Market"!',
        keyPoints: [
          'Letter Name is what we call it (e.g., "A")',
          'Letter Sound is how it talks (e.g., /æ/ in apple)',
          'Phonics helps us sound out new words independently'
        ],
        teachingAid: {
          id: 'aid_p1e_w1_soundcards',
          type: 'phonics_cards',
          title: 'Letter Sound Flashcards',
          description: 'Interactive flashcards showing uppercase, lowercase, and sound cues.',
          interactiveData: { activeLetter: 'A' }
        }
      },
      teaching_explanation: {
        phase: 'teaching_explanation',
        phaseNumber: 3,
        title: 'Pronouncing Vowels and Consonants',
        durationMinutes: 10,
        teacherScript:
          'There are 5 special vowel letters in English: A, E, I, O, U! When we say /a/, our mouth opens wide like taking a bite of a sweet pawpaw! When we say /b/, our lips pop together: /b/ /b/ /b/! Try it with me!',
        keyPoints: [
          'Vowels: a, e, i, o, u',
          'Consonants: b, c, d, f, g, h, j, k, l, m, n, p, q, r, s, t, v, w, x, y, z',
          'Lip and tongue position for clear pronunciation'
        ],
        teachingAid: {
          id: 'aid_p1e_w1_vowels',
          type: 'word_family',
          title: 'The 5 Vowel Friends',
          description: 'See the 5 vowel stars: A, E, I, O, U with picture words.',
          interactiveData: { vowels: ['A', 'E', 'I', 'O', 'U'] }
        }
      },
      guided_practice: {
        phase: 'guided_practice',
        phaseNumber: 4,
        title: 'Guided Letter Sound Matching',
        durationMinutes: 10,
        teacherScript:
          'Let us play our picture and sound game! I will show you a picture, and you will tell me what sound it starts with.',
        keyPoints: ['Identify the beginning sound of everyday objects'],
        guidedQuestions: [
          {
            id: 'gp_p1e_w1_1',
            prompt: 'What beginning sound do you hear when you say "DRUM" (🥁)?',
            questionType: 'multiple_choice',
            options: [
              { id: 'opt_a', text: '/b/ sound' },
              { id: 'opt_b', text: '/d/ sound' },
              { id: 'opt_c', text: '/m/ sound' }
            ],
            correctOptionId: 'opt_b',
            hint: 'Say "D-D-Drum". It starts with letter D!',
            patientRemediation:
              'Good try, my champion! "Drum" begins with the /d/ sound for letter D.'
          }
        ]
      },
      assessment: {
        phase: 'assessment',
        phaseNumber: 5,
        title: 'Mastery Assessment',
        durationMinutes: 5,
        teacherScript: 'Show me your sound superpower in our 5 mastery questions!',
        keyPoints: ['Test letter sounds and beginning phonics']
      },
      feedback_recommendation: {
        phase: 'feedback_recommendation',
        phaseNumber: 6,
        title: 'Feedback & Recommendation',
        durationMinutes: 5,
        teacherScript: 'Clap for yourself! You are speaking and sounding letters clearly!',
        keyPoints: ['Review phonics score']
      }
    },
    assessmentQuestions: [
      {
        id: 'aq_p1e_w1_1',
        prompt: 'Which letter makes the sound /æ/ as in "Apple"?',
        questionType: 'multiple_choice',
        options: [
          { id: 'e1_1a', text: 'Letter A' },
          { id: 'e1_1b', text: 'Letter B' },
          { id: 'e1_1c', text: 'Letter C' },
          { id: 'e1_1d', text: 'Letter D' }
        ],
        correctOptionId: 'e1_1a',
        hint: 'Letter A says /æ/ as in apple and ant.',
        patientRemediation: 'Letter A makes the /æ/ sound in apple.'
      },
      {
        id: 'aq_p1e_w1_2',
        prompt: 'Which word starts with the letter sound /f/?',
        questionType: 'multiple_choice',
        options: [
          { id: 'e1_2a', text: 'Cat' },
          { id: 'e1_2b', text: 'Fish' },
          { id: 'e1_2c', text: 'Dog' },
          { id: 'e1_2d', text: 'Boy' }
        ],
        correctOptionId: 'e1_2b',
        hint: 'F-F-Fish starts with the /f/ sound.',
        patientRemediation: '"Fish" starts with the /f/ sound for letter F.'
      },
      {
        id: 'aq_p1e_w1_3',
        prompt: 'How many vowels are there in the English alphabet?',
        questionType: 'multiple_choice',
        options: [
          { id: 'e1_3a', text: '3' },
          { id: 'e1_3b', text: '5 (A, E, I, O, U)' },
          { id: 'e1_3c', text: '10' },
          { id: 'e1_3d', text: '26' }
        ],
        correctOptionId: 'e1_3b',
        hint: 'Count them: A, E, I, O, U = 5 vowels!',
        patientRemediation: 'There are 5 vowels: A, E, I, O, and U.'
      },
      {
        id: 'aq_p1e_w1_4',
        prompt: 'Which of these is the LOWERCASE version of letter "B"?',
        questionType: 'multiple_choice',
        options: [
          { id: 'e1_4a', text: 'd' },
          { id: 'e1_4b', text: 'b' },
          { id: 'e1_4c', text: 'p' },
          { id: 'e1_4d', text: 'q' }
        ],
        correctOptionId: 'e1_4b',
        hint: 'Lowercase "b" has its belly pointing to the right.',
        patientRemediation: 'Lowercase "b" has a straight line and a round belly to the right.'
      },
      {
        id: 'aq_p1e_w1_5',
        prompt: 'What sound does the letter "C" make in "Cat" and "Cup"?',
        questionType: 'multiple_choice',
        options: [
          { id: 'e1_5a', text: '/k/ sound' },
          { id: 'e1_5b', text: '/s/ sound' },
          { id: 'e1_5c', text: '/m/ sound' },
          { id: 'e1_5d', text: '/t/ sound' }
        ],
        correctOptionId: 'e1_5a',
        hint: 'C says /k/ like in cup and cap.',
        patientRemediation: 'Letter C makes the /k/ sound in words like cat, cup, and cap.'
      }
    ]
  },

  // PRIMARY 1 - ENGLISH LANGUAGE - WEEK 2
  {
    id: 'p1_eng_w2',
    classLevel: 'Primary 1',
    term: 1,
    week: 2,
    subject: 'English Language',
    topic: 'Simple Three-Letter Words (CVC Words)',
    subTopic: 'Blending Sounds in -at, -an, -in, and -og Word Families',
    standardDurationMinutes: 45,
    learningObjectives: [
      'Blend three individual letter sounds to form simple words (CVC: Consonant-Vowel-Consonant)',
      'Read words in the -at family (cat, mat, bat, rat, hat)',
      'Read words in the -an family (pan, van, man, can)',
      'Match three-letter words with clear visual pictures'
    ],
    phases: {
      welcome_revision: {
        phase: 'welcome_revision',
        phaseNumber: 1,
        title: 'Welcome & Phonics Sound Recap',
        durationMinutes: 5,
        teacherScript:
          'Welcome back, my little reader! Remember our sounds /c/, /a/, /t/? When we say them slowly: /c/ - /a/ - /t/. When we push them together fast: C-A-T makes CAT! Today we are learning how to build our own words!',
        keyPoints: ['Recap letter sounds', 'Blending sounds together to make words'],
        teachingAid: {
          id: 'aid_p1e_w2_blender',
          type: 'word_family',
          title: 'Word Blending Machine',
          description: 'Slide letter tiles together: C + A + T = CAT!',
          interactiveData: { initialWord: 'CAT', family: '-at' }
        }
      },
      introduction: {
        phase: 'introduction',
        phaseNumber: 2,
        title: 'The -AT Word Family',
        durationMinutes: 10,
        teacherScript:
          'Look at the word family "-at". All words in this family rhyme! If we put "c" in front, we get C-AT (Cat). If we put "m" in front, we get M-AT (Mat, like the mat we sit on). If we put "b" in front, we get B-AT (Bat)!',
        keyPoints: [
          'c + at = cat 🐱',
          'm + at = mat 🧶',
          'h + at = hat 👒',
          'b + at = bat 🏏'
        ],
        teachingAid: {
          id: 'aid_p1e_w2_wordcards',
          type: 'word_family',
          title: '-AT and -AN Family Cards',
          description: 'Tap each card to hear the word pronounced and see the picture.',
          interactiveData: {
            familyWords: [
              { word: 'CAT', image: '🐱', meaning: 'A friendly furry pet' },
              { word: 'MAT', image: '🧶', meaning: 'A woven mat on the floor' },
              { word: 'HAT', image: '👒', meaning: 'Worn on the head for sun' },
              { word: 'PAN', image: '🍳', meaning: 'Used to fry sweet plantains' },
              { word: 'VAN', image: '🚐', meaning: 'A vehicle that carries goods' }
            ]
          }
        }
      },
      teaching_explanation: {
        phase: 'teaching_explanation',
        phaseNumber: 3,
        title: 'Blending the -AN and -IN Families',
        durationMinutes: 10,
        teacherScript:
          'Let us try the -an family now! P-A-N is PAN (the frying pan Mummy uses to fry sweet dodo). M-A-N is MAN. V-A-N is VAN. When we change just the first letter, we get a brand new word!',
        keyPoints: [
          'Consonant + Vowel + Consonant (CVC)',
          'Change first letter to make rhymes',
          'Look at picture cues for word meaning'
        ],
        teachingAid: {
          id: 'aid_p1e_w2_slider',
          type: 'word_family',
          title: 'Interactive Rhyming Slider',
          description: 'Change the first letter and watch the picture change.',
          interactiveData: { baseEnding: 'AN', options: ['P', 'M', 'V', 'C'] }
        }
      },
      guided_practice: {
        phase: 'guided_practice',
        phaseNumber: 4,
        title: 'Guided Word Building',
        durationMinutes: 10,
        teacherScript: 'Let us build a word together! Look at the picture and choose the right word.',
        keyPoints: ['Sound out the letters in order'],
        guidedQuestions: [
          {
            id: 'gp_p1e_w2_1',
            prompt: 'Which word matches the picture of a cooking frying PAN (🍳)?',
            questionType: 'multiple_choice',
            options: [
              { id: 'opt_a', text: 'PIN' },
              { id: 'opt_b', text: 'PAN' },
              { id: 'opt_c', text: 'PEN' }
            ],
            correctOptionId: 'opt_b',
            hint: 'Sound it out: /p/ - /æ/ - /n/ = P-A-N (PAN).',
            patientRemediation: 'Good attempt! /p/ + /a/ + /n/ spells PAN.'
          }
        ]
      },
      assessment: {
        phase: 'assessment',
        phaseNumber: 5,
        title: 'Mastery Assessment',
        durationMinutes: 5,
        teacherScript: 'Let us see how many three-letter words you can read correctly!',
        keyPoints: ['Test CVC word reading and picture matching']
      },
      feedback_recommendation: {
        phase: 'feedback_recommendation',
        phaseNumber: 6,
        title: 'Feedback & Recommendation',
        durationMinutes: 5,
        teacherScript: 'Splendid reading! You are reading real English words all by yourself!',
        keyPoints: ['Mastery score review']
      }
    },
    assessmentQuestions: [
      {
        id: 'aq_p1e_w2_1',
        prompt: 'Blend the sounds /b/ - /æ/ - /t/. What word does it make?',
        questionType: 'multiple_choice',
        options: [
          { id: 'e2_1a', text: 'BAT' },
          { id: 'e2_1b', text: 'BET' },
          { id: 'e2_1c', text: 'BIT' },
          { id: 'e2_1d', text: 'BOT' }
        ],
        correctOptionId: 'e2_1a',
        hint: '/b/ + /a/ + /t/ = BAT.',
        patientRemediation: 'Good try! B-A-T makes BAT.'
      },
      {
        id: 'aq_p1e_w2_2',
        prompt: 'Which of these words rhymes with "CAT"?',
        questionType: 'multiple_choice',
        options: [
          { id: 'e2_2a', text: 'DOG' },
          { id: 'e2_2b', text: 'MAT' },
          { id: 'e2_2c', text: 'SUN' },
          { id: 'e2_2d', text: 'CUP' }
        ],
        correctOptionId: 'e2_2b',
        hint: 'CAT and MAT have the same -AT sound at the end.',
        patientRemediation: 'MAT rhymes with CAT because both end in -AT.'
      },
      {
        id: 'aq_p1e_w2_3',
        prompt: 'What word is spelled by D - O - G?',
        questionType: 'multiple_choice',
        options: [
          { id: 'e2_3a', text: 'DIG' },
          { id: 'e2_3b', text: 'DOG' },
          { id: 'e2_3c', text: 'DUG' },
          { id: 'e2_3d', text: 'BAG' }
        ],
        correctOptionId: 'e2_3b',
        hint: '/d/ - /o/ - /g/ = DOG.',
        patientRemediation: 'D-O-G spells DOG.'
      },
      {
        id: 'aq_p1e_w2_4',
        prompt: 'Fill in the missing letter to spell "SUN" (☀️): S - [ ? ] - N',
        questionType: 'multiple_choice',
        options: [
          { id: 'e2_4a', text: 'A' },
          { id: 'e2_4b', text: 'E' },
          { id: 'e2_4c', text: 'U' },
          { id: 'e2_4d', text: 'O' }
        ],
        correctOptionId: 'e2_4c',
        hint: 'S-U-N spells the bright sun in the sky.',
        patientRemediation: 'The middle vowel in SUN is letter U.'
      },
      {
        id: 'aq_p1e_w2_5',
        prompt: 'Which word means a big vehicle that carries children to school?',
        questionType: 'multiple_choice',
        options: [
          { id: 'e2_5a', text: 'BUS' },
          { id: 'e2_5b', text: 'BED' },
          { id: 'e2_5c', text: 'BUG' },
          { id: 'e2_5d', text: 'BOX' }
        ],
        correctOptionId: 'e2_5a',
        hint: 'B-U-S spells BUS!',
        patientRemediation: 'BUS (B-U-S) is the vehicle that carries children.'
      }
    ]
  },

  // PRIMARY 1 - ENGLISH LANGUAGE - WEEK 3
  {
    id: 'p1_eng_w3',
    classLevel: 'Primary 1',
    term: 1,
    week: 3,
    subject: 'English Language',
    topic: 'Simple Sentence Formation',
    subTopic: 'Building Sentences: Subject (Who) + Action (Does what) + Object',
    standardDurationMinutes: 45,
    learningObjectives: [
      'Understand that a sentence is a group of words that makes complete sense',
      'Identify the parts of a simple sentence (Naming word + Action word)',
      'Use capital letters at the beginning and a full stop (.) at the end',
      'Build sentences like "The boy runs." and "Mummy eats yam."'
    ],
    phases: {
      welcome_revision: {
        phase: 'welcome_revision',
        phaseNumber: 1,
        title: 'Welcome & Word Train',
        durationMinutes: 5,
        teacherScript:
          'Welcome, my star writer! Today we are putting our words together to make sentences. A sentence is like a train with train coaches hooked together. When words work together, they tell a story!',
        keyPoints: ['Words make sentences', 'Every sentence starts with a capital letter and ends with a full stop'],
        teachingAid: {
          id: 'aid_p1e_w3_builder',
          type: 'sentence_builder',
          title: 'Sentence Puzzle Train',
          description: 'Drag and click words into order to make a good sentence.',
          interactiveData: {
            sentenceParts: ['The boy', 'eats', 'a mango.']
          }
        }
      },
      introduction: {
        phase: 'introduction',
        phaseNumber: 2,
        title: 'The Two Golden Rules of Sentences',
        durationMinutes: 10,
        teacherScript:
          'Rule 1: Always start your sentence with a big CAPITAL letter (like "T" in "The"). Rule 2: Always finish your sentence with a small dot called a FULL STOP (.) to show we are done speaking!',
        keyPoints: [
          'Capital Letter at the start (e.g. "She loves school.")',
          'Full stop (.) at the very end',
          'Finger spaces between words'
        ],
        teachingAid: {
          id: 'aid_p1e_w3_rules',
          type: 'sentence_builder',
          title: 'Sentence Rules Inspector',
          description: 'Check if capital letter and full stop are in place.',
          interactiveData: { example: 'Kemi has a red bag.' }
        }
      },
      teaching_explanation: {
        phase: 'teaching_explanation',
        phaseNumber: 3,
        title: 'Who + Action + What',
        durationMinutes: 10,
        teacherScript:
          'To make a sentence, ask: 1. WHO is doing something? (e.g., "The cat" or "Chidi"). 2. WHAT are they doing? (e.g., "sits on" or "eats"). 3. WHAT is the object? ("the mat" or "sweet rice"). Together: "The cat sits on the mat."',
        keyPoints: [
          'Person / Animal + Action + Thing',
          'Example: "Bayo kicks the ball."',
          'Example: "Amina drinks water."'
        ],
        teachingAid: {
          id: 'aid_p1e_w3_interactive',
          type: 'sentence_builder',
          title: 'Interactive Sentence Creator',
          description: 'Select WHO, ACTION, and WHAT to generate illustrated sentences.',
          interactiveData: {
            actors: ['The girl', 'Tunde', 'The dog'],
            actions: ['reads', 'plays with', 'drinks'],
            objects: ['a book.', 'the ball.', 'cold water.']
          }
        }
      },
      guided_practice: {
        phase: 'guided_practice',
        phaseNumber: 4,
        title: 'Guided Sentence Fixing',
        durationMinutes: 10,
        teacherScript: 'Let us help Teacher fix this jumbled sentence so it makes complete sense!',
        keyPoints: ['Arrange words in the correct order'],
        guidedQuestions: [
          {
            id: 'gp_p1e_w3_1',
            prompt: 'Put these words in order: "mango. / eats / Binta / a"',
            questionType: 'multiple_choice',
            options: [
              { id: 'opt_a', text: 'Eats mango a Binta.' },
              { id: 'opt_b', text: 'Binta eats a mango.' },
              { id: 'opt_c', text: 'A mango Binta eats.' }
            ],
            correctOptionId: 'opt_b',
            hint: 'Start with the name: Binta -> eats -> a mango.',
            patientRemediation: 'Good try! "Binta eats a mango." makes complete sense.'
          }
        ]
      },
      assessment: {
        phase: 'assessment',
        phaseNumber: 5,
        title: 'Mastery Assessment',
        durationMinutes: 5,
        teacherScript: 'Let us test our sentence superpower in 5 quick questions!',
        keyPoints: ['Sentence formation and punctuation mastery']
      },
      feedback_recommendation: {
        phase: 'feedback_recommendation',
        phaseNumber: 6,
        title: 'Feedback & Recommendation',
        durationMinutes: 5,
        teacherScript: 'Excellent! You are now writing like a true scholar!',
        keyPoints: ['Review score']
      }
    },
    assessmentQuestions: [
      {
        id: 'aq_p1e_w3_1',
        prompt: 'Which punctuation mark belongs at the end of a telling sentence?',
        questionType: 'multiple_choice',
        options: [
          { id: 'e3_1a', text: 'Full stop (.)' },
          { id: 'e3_1b', text: 'Comma (,)' },
          { id: 'e3_1c', text: 'Question mark (?)' },
          { id: 'e3_1d', text: 'No mark needed' }
        ],
        correctOptionId: 'e3_1a',
        hint: 'A full stop (.) closes the sentence.',
        patientRemediation: 'A full stop (.) is put at the end of a complete sentence.'
      },
      {
        id: 'aq_p1e_w3_2',
        prompt: 'Which of these is a correctly written sentence?',
        questionType: 'multiple_choice',
        options: [
          { id: 'e3_2a', text: 'the dog barks' },
          { id: 'e3_2b', text: 'The dog barks.' },
          { id: 'e3_2c', text: 'The Dog Barks' },
          { id: 'e3_2d', text: 'dog the barks.' }
        ],
        correctOptionId: 'e3_2b',
        hint: 'It needs a capital "T" at the beginning and a full stop at the end.',
        patientRemediation: '"The dog barks." has a capital letter and a full stop.'
      },
      {
        id: 'aq_p1e_w3_3',
        prompt: 'Complete the sentence: "Musa [ ? ] to school every morning."',
        questionType: 'multiple_choice',
        options: [
          { id: 'e3_3a', text: 'walks' },
          { id: 'e3_3b', text: 'sleeping' },
          { id: 'e3_3c', text: 'table' },
          { id: 'e3_3d', text: 'pencil' }
        ],
        correctOptionId: 'e3_3a',
        hint: 'We need an action word: Musa walks to school.',
        patientRemediation: '"Walks" is the action word that completes the sentence.'
      },
      {
        id: 'aq_p1e_w3_4',
        prompt: 'What word should start this sentence with a capital letter: "[ ? ] is my best friend."',
        questionType: 'multiple_choice',
        options: [
          { id: 'e3_4a', text: 'she' },
          { id: 'e3_4b', text: 'She' },
          { id: 'e3_4c', text: 'sHe' },
          { id: 'e3_4d', text: 'SHE' }
        ],
        correctOptionId: 'e3_4b',
        hint: 'The first letter must be a capital S: "She".',
        patientRemediation: '"She" begins with a capital letter S.'
      },
      {
        id: 'aq_p1e_w3_5',
        prompt: 'Which word is the ACTION word in this sentence: "The baby sleeps."',
        questionType: 'multiple_choice',
        options: [
          { id: 'e3_5a', text: 'The' },
          { id: 'e3_5b', text: 'baby' },
          { id: 'e3_5c', text: 'sleeps' }
        ],
        correctOptionId: 'e3_5c',
        hint: 'What is the baby doing? The baby sleeps.',
        patientRemediation: '"Sleeps" is the action word (verb).'
      }
    ]
  },

  // PRIMARY 1 - ENGLISH LANGUAGE - WEEK 4
  {
    id: 'p1_eng_w4',
    classLevel: 'Primary 1',
    term: 1,
    week: 4,
    subject: 'English Language',
    topic: 'Reading Practice & Comprehension',
    subTopic: 'Reading Simple Nigerian Stories: "Chidi and the Sweet Mango Tree"',
    standardDurationMinutes: 45,
    learningObjectives: [
      'Read short, decodable Nigerian story passages with teacher guidance',
      'Answer simple comprehension questions (Who, What, Where)',
      'Identify new sight words: the, is, a, and, has, see',
      'Build reading fluency and love for storybooks'
    ],
    phases: {
      welcome_revision: {
        phase: 'welcome_revision',
        phaseNumber: 1,
        title: 'Welcome & Storytime Magic',
        durationMinutes: 5,
        teacherScript:
          'Welcome to our cozy story reading session! Today we are reading an exciting story about a boy named Chidi and his big mango tree. Sit comfortably, open your listening ears, and let us read together!',
        keyPoints: ['Reading along with the teacher', 'Tracking words with our finger'],
        teachingAid: {
          id: 'aid_p1e_w4_story',
          type: 'story_reader',
          title: 'Chidi and the Sweet Mango Tree',
          description: 'An illustrated Nigerian children\'s story with highlighted sentences.',
          interactiveData: {
            title: 'Chidi and the Sweet Mango Tree',
            paragraphs: [
              'Chidi is a happy boy in Primary 1.',
              'He has a big green tree in his compound.',
              'The tree has sweet, yellow mangoes.',
              'Chidi shares the sweet mangoes with his sister Amaka.'
            ],
            illustrationUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&auto=format&fit=crop&q=80'
          }
        }
      },
      introduction: {
        phase: 'introduction',
        phaseNumber: 2,
        title: 'Sight Words in Our Story',
        durationMinutes: 10,
        teacherScript:
          'Before we read, look at these 4 magic words that appear everywhere: "He", "has", "the", "with". When you see "the", you say "the" immediately without sounding it out. Let us say them together: He, has, the, with!',
        keyPoints: [
          'Sight words: He, has, the, with, is',
          'Recognizing words on sight helps us read smoothly'
        ],
        teachingAid: {
          id: 'aid_p1e_w4_sightwords',
          type: 'word_family',
          title: 'Sight Word Flashcards',
          description: 'Tap each sight word to hear it pronounced clearly.',
          interactiveData: {
            sightWords: ['He', 'has', 'the', 'with', 'is', 'a']
          }
        }
      },
      teaching_explanation: {
        phase: 'teaching_explanation',
        phaseNumber: 3,
        title: 'Reading & Understanding the Story',
        durationMinutes: 10,
        teacherScript:
          'Listen to Teacher read: "Chidi is a happy boy in Primary 1. He has a big green tree in his compound. The tree has sweet, yellow mangoes. Chidi shares the sweet mangoes with his sister Amaka." Who is in the story? Chidi and Amaka! What kind of tree does he have? A mango tree!',
        keyPoints: [
          'Characters: Chidi and his sister Amaka',
          'Setting: In their family compound',
          'Moral: Sharing good things brings joy'
        ],
        teachingAid: {
          id: 'aid_p1e_w4_interactive_story',
          type: 'story_reader',
          title: 'Interactive Story Explorer',
          description: 'Click each line to hear the teacher read it aloud.',
          interactiveData: { activeLine: 0 }
        }
      },
      guided_practice: {
        phase: 'guided_practice',
        phaseNumber: 4,
        title: 'Guided Comprehension Questions',
        durationMinutes: 10,
        teacherScript: 'Let us see what happened in our story together!',
        keyPoints: ['Recall details from the passage'],
        guidedQuestions: [
          {
            id: 'gp_p1e_w4_1',
            prompt: 'What fruit tree does Chidi have in his compound?',
            questionType: 'multiple_choice',
            options: [
              { id: 'opt_a', text: 'An apple tree' },
              { id: 'opt_b', text: 'A mango tree' },
              { id: 'opt_c', text: 'An orange tree' }
            ],
            correctOptionId: 'opt_b',
            hint: 'The story says: "The tree has sweet, yellow mangoes."',
            patientRemediation: 'Good try! Chidi has a big mango tree.'
          }
        ]
      },
      assessment: {
        phase: 'assessment',
        phaseNumber: 5,
        title: 'Mastery Assessment',
        durationMinutes: 5,
        teacherScript: 'You are ready for your reading comprehension star questions!',
        keyPoints: ['Test reading comprehension and vocabulary']
      },
      feedback_recommendation: {
        phase: 'feedback_recommendation',
        phaseNumber: 6,
        title: 'Feedback & Recommendation',
        durationMinutes: 5,
        teacherScript: 'You are becoming a fantastic reader! Mummy and Daddy will be so proud of you!',
        keyPoints: ['Review reading mastery score']
      }
    },
    assessmentQuestions: [
      {
        id: 'aq_p1e_w4_1',
        prompt: 'What class is Chidi in according to our story?',
        questionType: 'multiple_choice',
        options: [
          { id: 'e4_1a', text: 'Nursery 2' },
          { id: 'e4_1b', text: 'Primary 1' },
          { id: 'e4_1c', text: 'Primary 5' },
          { id: 'e4_1d', text: 'Secondary school' }
        ],
        correctOptionId: 'e4_1b',
        hint: 'The story starts: "Chidi is a happy boy in Primary 1."',
        patientRemediation: 'Chidi is in Primary 1.'
      },
      {
        id: 'aq_p1e_w4_2',
        prompt: 'What color are the ripe mangoes on the tree?',
        questionType: 'multiple_choice',
        options: [
          { id: 'e4_2a', text: 'Blue' },
          { id: 'e4_2b', text: 'Yellow' },
          { id: 'e4_2c', text: 'Purple' },
          { id: 'e4_2d', text: 'Black' }
        ],
        correctOptionId: 'e4_2b',
        hint: 'The story says: "sweet, yellow mangoes."',
        patientRemediation: 'The ripe mangoes are yellow.'
      },
      {
        id: 'aq_p1e_w4_3',
        prompt: 'Who does Chidi share his mangoes with?',
        questionType: 'multiple_choice',
        options: [
          { id: 'e4_3a', text: 'His sister Amaka' },
          { id: 'e4_3b', text: 'A wandering goat' },
          { id: 'e4_3c', text: 'Nobody' },
          { id: 'e4_3d', text: 'The bus driver' }
        ],
        correctOptionId: 'e4_3a',
        hint: 'He shares with his sweet sister Amaka.',
        patientRemediation: 'Chidi shares his mangoes with his sister Amaka.'
      },
      {
        id: 'aq_p1e_w4_4',
        prompt: 'Which of these is a sight word from the story?',
        questionType: 'multiple_choice',
        options: [
          { id: 'e4_4a', text: 'the' },
          { id: 'e4_4b', text: 'xyz' },
          { id: 'e4_4c', text: '789' },
          { id: 'e4_4d', text: 'qqq' }
        ],
        correctOptionId: 'e4_4a',
        hint: '"the" is one of the most common sight words in English.',
        patientRemediation: '"the" is a sight word.'
      },
      {
        id: 'aq_p1e_w4_5',
        prompt: 'What good character lesson do we learn from Chidi in the story?',
        questionType: 'multiple_choice',
        options: [
          { id: 'e4_5a', text: 'It is good to share with others' },
          { id: 'e4_5b', text: 'It is good to hide your fruits' },
          { id: 'e4_5c', text: 'Never talk to family' },
          { id: 'e4_5d', text: 'Throw fruits away' }
        ],
        correctOptionId: 'e4_5a',
        hint: 'Chidi shares his fruits kindly.',
        patientRemediation: 'The story teaches us the beauty of sharing with others.'
      }
    ]
  }
];

export const INITIAL_PUPILS = [
  {
    id: 'pupil_daniel',
    parentId: 'parent_1',
    name: 'Daniel Adeyemi',
    age: 6,
    classLevel: 'Primary 1' as const,
    learningLevel: 'Needs Extra Support' as const,
    selectedTeacherId: 'teacher_amaka' as const,
    voicePattern: 'nigerian' as const,
    avatarSeed: 'daniel',
    avatarUrl: '/images/pupil-emeka.jpg',
    createdAt: '2026-08-01T10:00:00.000Z'
  },
  {
    id: 'pupil_chiamaka',
    parentId: 'parent_1',
    name: 'Chiamaka Okonkwo',
    age: 7,
    classLevel: 'Primary 2' as const,
    learningLevel: 'Intermediate' as const,
    selectedTeacherId: 'teacher_tunde' as const,
    voicePattern: 'phonics' as const,
    avatarSeed: 'chiamaka',
    avatarUrl: '/images/pupil-amina.jpg',
    createdAt: '2026-08-05T14:30:00.000Z'
  }
];

export const INITIAL_PROGRESS = [
  {
    id: 'prog_1',
    pupilId: 'pupil_daniel',
    lessonId: 'p1_math_w1',
    subject: 'Mathematics' as const,
    topic: 'Numbers and Numeration (1 to 20)',
    week: 1,
    classLevel: 'Primary 1' as const,
    score: 80,
    correctCount: 4,
    totalQuestions: 5,
    masteryStatus: 'MASTERED' as const,
    attempts: 2,
    weakAreas: ['Number names spelling'],
    strongAreas: ['Concrete object counting', 'Comparing quantities'],
    completedAt: '2026-08-10T11:20:00.000Z',
    teacherFeedback: 'Well done, Daniel! You count oranges and stars very carefully. Keep up the high energy!',
    actionRecommendation: 'Ready to proceed to Week 2: Skip Counting in 2s, 3s, 5s and 10s.'
  },
  {
    id: 'prog_2',
    pupilId: 'pupil_daniel',
    lessonId: 'p1_math_w2',
    subject: 'Mathematics' as const,
    topic: 'Counting in 2s, 3s, 5s and 10s',
    week: 2,
    classLevel: 'Primary 1' as const,
    score: 60,
    correctCount: 3,
    totalQuestions: 5,
    masteryStatus: 'NEEDS_SUPPORT' as const,
    attempts: 1,
    weakAreas: ['Counting in 2s beyond 10', 'Even/Odd identification'],
    strongAreas: ['Counting in 10s up to 50'],
    completedAt: '2026-08-12T15:40:00.000Z',
    teacherFeedback: 'Good attempt, Daniel. You know the 10s very well! Let us practice jumping in 2s together once more.',
    actionRecommendation: 'Repeat guided practice on 100-number chart before taking Week 3.'
  }
];
