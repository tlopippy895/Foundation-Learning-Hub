import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Modality } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { INITIAL_LESSONS } from './src/data/curriculum';
import { CURRICULUM_CATALOG, NIGERIAN_CURRICULUM_SUBJECTS, PRIMARY_CLASS_LEVELS, SCHOOL_TERMS } from './src/data/curriculumCatalog';
import { TEACHERS } from './src/data/teachers';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Supabase Server Client (Lazy / Optional)
let serverSupabase: SupabaseClient | null = null;
function getSupabase(): SupabaseClient | null {
  if (serverSupabase) return serverSupabase;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.VITE_SUPABASE_ANON_KEY;

  if (url && key && url.startsWith('http')) {
    try {
      serverSupabase = createClient(url, key);
      return serverSupabase;
    } catch (e) {
      console.warn('Could not initialize Supabase on server:', e);
    }
  }
  return null;
}

// Initialize Google GenAI client (Server-Side only)
let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY || '',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// -------------------------------------------------------------
// IN-MEMORY BACKEND REPOSITORY (Synced with Firebase/Supabase/Client)
// -------------------------------------------------------------

let storedParents = [
  {
    id: 'parent_1',
    email: 'parent@example.com',
    fullName: 'Mrs. Folashade Adeyemi',
    phoneNumber: '+2348031234567',
    stateOfResidence: 'Lagos',
    childrenCount: 2,
    childrenIds: ['pupil_daniel', 'pupil_chiamaka'],
    preferredLanguage: 'English / Nigerian English',
    whatsappReportsEnabled: true,
    subscriptionTier: 'standard_monthly',
    createdAt: new Date(Date.now() - 86400000 * 30).toISOString(),
  },
];

let storedPupils = [
  {
    id: 'pupil_daniel',
    parentId: 'parent_1',
    name: 'Daniel Adeyemi',
    age: 6,
    classLevel: 'Primary 1',
    learningLevel: 'Needs Extra Support',
    selectedTeacherId: 'teacher_amaka',
    avatarSeed: 'daniel',
    starsCount: 14,
    completedLessonsCount: 3,
    learningPace: 'patient_slow',
    createdAt: new Date(Date.now() - 86400000 * 15).toISOString(),
  },
  {
    id: 'pupil_chiamaka',
    parentId: 'parent_1',
    name: 'Chiamaka Okonkwo',
    age: 7,
    classLevel: 'Primary 2',
    learningLevel: 'Intermediate',
    selectedTeacherId: 'teacher_tunde',
    avatarSeed: 'chiamaka',
    starsCount: 28,
    completedLessonsCount: 6,
    learningPace: 'standard',
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
  },
];

let storedProgress = [
  {
    id: 'prog_1',
    pupilId: 'pupil_daniel',
    parentId: 'parent_1',
    lessonId: 'p1_math_w1',
    subject: 'Mathematics',
    topic: 'Numbers and Numeration (1 to 20)',
    week: 1,
    classLevel: 'Primary 1',
    score: 80,
    correctCount: 4,
    totalQuestions: 5,
    masteryStatus: 'MASTERED',
    attempts: 2,
    weakAreas: ['Number names spelling'],
    strongAreas: ['Concrete object counting', 'Comparing quantities'],
    completedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    teacherFeedback: 'Well done, Daniel! You count oranges and stars very carefully. Keep up the high energy!',
    actionRecommendation: 'Ready to proceed to Week 2: Skip Counting in 2s, 3s, 5s and 10s.',
  },
  {
    id: 'prog_2',
    pupilId: 'pupil_daniel',
    parentId: 'parent_1',
    lessonId: 'p1_math_w2',
    subject: 'Mathematics',
    topic: 'Counting in 2s, 3s, 5s and 10s',
    week: 2,
    classLevel: 'Primary 1',
    score: 60,
    correctCount: 3,
    totalQuestions: 5,
    masteryStatus: 'NEEDS_SUPPORT',
    attempts: 1,
    weakAreas: ['Counting in 2s beyond 10', 'Even/Odd identification'],
    strongAreas: ['Counting in 10s up to 50'],
    completedAt: new Date(Date.now() - 86400000).toISOString(),
    teacherFeedback: 'Good attempt, Daniel. You know the 10s very well! Let us practice jumping in 2s together once more.',
    actionRecommendation: 'Repeat guided practice on 100-number chart before taking Week 3.',
  },
];

let storedResults: any[] = [];
let customGeneratedLessons: any[] = [];

// -------------------------------------------------------------
// 1. HEALTH & METADATA APIS
// -------------------------------------------------------------

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    backend: 'Firebase + Gemini AI Primary Home Lesson Architecture',
    timestamp: new Date().toISOString(),
  });
});

// -------------------------------------------------------------
// 2. PARENT SYSTEM APIS
// -------------------------------------------------------------

app.post('/api/auth/register-parent', (req, res) => {
  const { email, password, fullName, phoneNumber, stateOfResidence } = req.body;
  if (!email || !fullName) {
    return res.status(400).json({ error: 'Email and full name are required' });
  }

  const newParent = {
    id: `parent_${Date.now()}`,
    email,
    fullName,
    phoneNumber: phoneNumber || '',
    stateOfResidence: stateOfResidence || 'Lagos',
    childrenCount: 0,
    childrenIds: [],
    preferredLanguage: 'English / Nigerian English',
    whatsappReportsEnabled: true,
    subscriptionTier: 'free_trial',
    createdAt: new Date().toISOString(),
  };

  storedParents.push(newParent);
  res.status(201).json({
    user: {
      id: newParent.id,
      name: newParent.fullName,
      email: newParent.email,
      role: 'parent',
      parentProfile: newParent,
    },
    parent: newParent,
  });
});

app.post('/api/auth/login-parent', (req, res) => {
  const { email } = req.body;
  const parent = storedParents.find((p) => p.email.toLowerCase() === (email || '').toLowerCase()) || storedParents[0];
  res.json({
    user: {
      id: parent.id,
      name: parent.fullName,
      email: parent.email,
      role: 'parent',
      parentProfile: parent,
    },
    parent,
  });
});

app.get('/api/parents/:parentId/children', (req, res) => {
  const { parentId } = req.params;
  const children = storedPupils.filter((p) => p.parentId === parentId || parentId === 'parent_1');
  res.json(children);
});

app.get('/api/parents/:parentId/dashboard', (req, res) => {
  const { parentId } = req.params;
  const parent = storedParents.find((p) => p.id === parentId) || storedParents[0];
  const children = storedPupils.filter((p) => p.parentId === parentId || parentId === 'parent_1');

  const childrenOverview = children.map((child) => {
    const childProgress = storedProgress.filter((pr) => pr.pupilId === child.id);
    const completedCount = childProgress.length;
    const avgScore =
      completedCount > 0
        ? Math.round(childProgress.reduce((sum, p) => sum + p.score, 0) / completedCount)
        : 0;

    const weakTopics = Array.from(new Set(childProgress.flatMap((p) => p.weakAreas)));
    const strongTopics = Array.from(new Set(childProgress.flatMap((p) => p.strongAreas)));

    return {
      pupil: child,
      completedCount,
      averageScore: avgScore,
      weakTopics,
      strongTopics,
      recentProgress: childProgress.slice(-3),
    };
  });

  res.json({
    parent,
    childrenOverview,
    totalChildren: children.length,
    subscriptionStatus: parent.subscriptionTier,
  });
});

// -------------------------------------------------------------
// 3. PUPIL (CHILD) SYSTEM APIS
// -------------------------------------------------------------

app.get('/api/pupils', async (req, res) => {
  const parentId = req.query.parentId as string;
  if (parentId) {
    return res.json(storedPupils.filter((p) => p.parentId === parentId));
  }
  res.json(storedPupils);
});

app.get('/api/pupils/:pupilId', (req, res) => {
  const pupil = storedPupils.find((p) => p.id === req.params.pupilId);
  if (!pupil) {
    return res.status(404).json({ error: 'Pupil not found' });
  }
  res.json(pupil);
});

app.post('/api/pupils', async (req, res) => {
  const { name, age, classLevel, learningLevel, selectedTeacherId, parentId } = req.body;
  if (!name) {
    return res.status(400).json({ error: 'Pupil name is required' });
  }

  const targetParentId = parentId || 'parent_1';
  const newPupil = {
    id: `pupil_${Date.now()}`,
    parentId: targetParentId,
    name,
    age: Number(age) || 6,
    classLevel: classLevel || 'Primary 1',
    learningLevel: learningLevel || 'Needs Extra Support',
    selectedTeacherId: selectedTeacherId || 'teacher_amaka',
    avatarSeed: name.toLowerCase().replace(/\s+/g, '_'),
    starsCount: 5,
    completedLessonsCount: 0,
    learningPace: 'patient_slow',
    createdAt: new Date().toISOString(),
  };

  storedPupils.push(newPupil);

  // Update parent profile child count
  const parent = storedParents.find((p) => p.id === targetParentId);
  if (parent) {
    parent.childrenIds = Array.from(new Set([...parent.childrenIds, newPupil.id]));
    parent.childrenCount = parent.childrenIds.length;
  }

  res.status(201).json(newPupil);
});

app.put('/api/pupils/:pupilId', (req, res) => {
  const { pupilId } = req.params;
  const index = storedPupils.findIndex((p) => p.id === pupilId);
  if (index === -1) {
    return res.status(404).json({ error: 'Pupil not found' });
  }
  storedPupils[index] = { ...storedPupils[index], ...req.body };
  res.json(storedPupils[index]);
});

app.get('/api/pupils/:pupilId/progress', (req, res) => {
  const { pupilId } = req.params;
  const progressList = storedProgress.filter((p) => p.pupilId === pupilId);
  res.json(progressList);
});

// -------------------------------------------------------------
// 4. CURRICULUM SYSTEM APIS (Primary 1 to Primary 6)
// -------------------------------------------------------------

app.get('/api/curriculum/subjects', (req, res) => {
  res.json(NIGERIAN_CURRICULUM_SUBJECTS);
});

app.get('/api/curriculum/classes', (req, res) => {
  res.json(PRIMARY_CLASS_LEVELS);
});

app.get('/api/curriculum/terms', (req, res) => {
  res.json(SCHOOL_TERMS);
});

app.get('/api/curriculum/topics', (req, res) => {
  const { classLevel, subject, term } = req.query;
  let results = CURRICULUM_CATALOG;
  if (classLevel) {
    results = results.filter((c) => c.classLevel === classLevel);
  }
  if (subject) {
    results = results.filter((c) => c.subject.toLowerCase() === (subject as string).toLowerCase());
  }
  if (term) {
    results = results.filter((c) => String(c.term) === String(term));
  }
  res.json(results);
});

// -------------------------------------------------------------
// 5. 45-MINUTE LESSON ENGINE APIS
// -------------------------------------------------------------

app.get('/api/lessons', (req, res) => {
  const { classLevel, subject, week, term } = req.query;
  let all = [...INITIAL_LESSONS, ...customGeneratedLessons];

  if (classLevel) {
    all = all.filter((l) => l.classLevel === classLevel);
  }
  if (subject) {
    all = all.filter((l) => l.subject.toLowerCase() === (subject as string).toLowerCase());
  }
  if (week) {
    all = all.filter((l) => Number(l.week) === Number(week));
  }
  res.json(all);
});

app.get('/api/lessons/:lessonId', (req, res) => {
  const { lessonId } = req.params;
  const all = [...INITIAL_LESSONS, ...customGeneratedLessons];
  const lesson = all.find((l) => l.id === lessonId);
  if (!lesson) {
    return res.status(404).json({ error: 'Lesson not found' });
  }
  res.json(lesson);
});

// -------------------------------------------------------------
// 6. AI TEACHER ENGINE (GEMINI API)
// -------------------------------------------------------------

// Realistic Nigerian Teacher Explanation
app.post('/api/ai-teacher/explain', async (req, res) => {
  try {
    const { teacherId, pupilName, topic, phaseTitle, childQuestion, classLevel } = req.body;

    const teacher = TEACHERS[teacherId === 'teacher_tunde' ? 'teacher_tunde' : 'teacher_amaka'] || TEACHERS.teacher_amaka;
    const teacherStyle =
      teacher.id === 'teacher_tunde'
        ? 'Calm, friendly, methodical, experienced Nigerian male primary school teacher (40 yrs) from Ibadan/Abuja.'
        : 'Warm, motherly, energetic, patient, encouraging Nigerian female primary school teacher (35 yrs) from Lagos/Enugu.';

    const systemPrompt = `You are ${teacher.name}, an expert Nigerian Primary School Home Lesson Teacher at Brightly Home Lesson.
Persona: ${teacherStyle}
Core Philosophy: "Teach for Mastery Before Speed. No rushing, no pressure."
Audience: A young Nigerian primary school child (${classLevel || 'Primary 1/2'}) named ${pupilName || 'my champion'}.
Current Topic: ${topic || 'Primary Lesson'}.
Lesson Phase: ${phaseTitle || 'AI Teacher Explanation (15 mins)'}.

Pedagogy Guidelines:
1. Speak in warm, rhythmic, accessible Nigerian English (e.g. "my star", "look at it carefully", "ehen!", "let us count together", "no shaking").
2. Use vivid Nigerian environmental examples (sweet oranges, ripe mangoes, exercise books, pencils, chin-chin, ₦100 notes, market stalls, Lagos yellow buses).
3. Teach step-by-step. Never rush to the formula without building the visual concept first.
4. Keep paragraphs short and inviting.
5. End with a loving check: "Are you following me, my star?"`;

    const userMessage = childQuestion
      ? `Pupil asks: "${childQuestion}". Please explain gently and clearly.`
      : `Please provide a warm, slow, step-by-step whiteboard explanation for the topic "${topic}" in our "${phaseTitle}" phase.`;

    const ai = getGenAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: userMessage,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      },
    });

    res.json({
      teacherName: teacher.name,
      explanation: response.text || 'Good attempt, my star! Let us look at the example together.',
    });
  } catch (error: any) {
    console.error('AI Teacher Explain Error:', error);
    const isTunde = req.body.teacherId === 'teacher_tunde';
    res.json({
      teacherName: isTunde ? 'Teacher Tunde' : 'Teacher Amaka',
      explanation: isTunde
        ? 'Well done, my friend! Let us take our time and look at the picture aid together step by step.'
        : 'Ehen! You are doing very well, my star. Let us count slowly and practice again with our visual counters.',
    });
  }
});

// Remedial Support for weak understanding
app.post('/api/ai-teacher/remediate', async (req, res) => {
  try {
    const { teacherId, pupilName, questionPrompt, selectedAnswer, correctAnswer, topic } = req.body;

    const teacher = TEACHERS[teacherId === 'teacher_tunde' ? 'teacher_tunde' : 'teacher_amaka'] || TEACHERS.teacher_amaka;
    const systemPrompt = `You are ${teacher.name}, a patient Nigerian home lesson teacher.
The pupil ${pupilName || 'my dear'} just attempted a question in "${topic}".
Question: "${questionPrompt}"
Selected Answer: "${selectedAnswer}"
Correct Answer: "${correctAnswer}"

Rules:
1. NEVER say "Wrong" or "You failed".
2. Start with a warm Nigerian praise: "Good attempt, my star!", "Nice try!", "You have great courage!".
3. Explain why "${correctAnswer}" is correct using a simple Nigerian real-life visual comparison (like counting fingers, fruits, or syllables).
4. Keep it under 45 words.`;

    const ai = getGenAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: 'Give a quick patient correction.',
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.6,
      },
    });

    res.json({
      remediation:
        response.text ||
        `Good attempt, my star! Let us count carefully together: ${correctAnswer} is the right answer. Clap for yourself for trying!`,
    });
  } catch (error) {
    res.json({
      remediation: `Good attempt, my champion! The correct answer is "${req.body.correctAnswer}". Let's solve the next one together!`,
    });
  }
});

// Dynamic AI 45-Minute Lesson Generator
app.post('/api/ai-teacher/generate-lesson', async (req, res) => {
  try {
    const { classLevel, subject, topic, term, week } = req.body;

    const prompt = `Generate a complete 45-minute Nigerian Primary School Home Lesson JSON structure.
Class Level: ${classLevel || 'Primary 1'}
Subject: ${subject || 'Mathematics'}
Topic: ${topic || 'Numbers & Daily Counting'}
Term: ${term || 'First Term'}
Week: ${week || 1}

The lesson MUST adhere strictly to the 45-Minute Structure:
1. 5 minutes: Introduction and revision (welcome_revision)
2. 15 minutes: AI teacher explanation (teaching_explanation)
3. 10 minutes: Teaching aid demonstration (teaching_aid_demo)
4. 10 minutes: Practice activity (guided_practice)
5. 5 minutes: Assessment (5 multiple choice questions)

Format Output strictly as JSON adhering to:
{
  "id": "generated_${Date.now()}",
  "classLevel": "${classLevel || 'Primary 1'}",
  "term": 1,
  "week": ${week || 1},
  "subject": "${subject || 'Mathematics'}",
  "topic": "${topic}",
  "standardDurationMinutes": 45,
  "learningObjectives": ["string", "string", "string"],
  "phases": {
    "welcome_revision": { "title": "Welcome & Warm-up Revision", "durationMinutes": 5, "teacherScript": "string", "keyPoints": ["string"] },
    "teaching_explanation": { "title": "Teacher Whiteboard Explanation", "durationMinutes": 15, "teacherScript": "string", "keyPoints": ["string"] },
    "teaching_aid_demo": { "title": "Concrete Visual Demonstration", "durationMinutes": 10, "teacherScript": "string", "keyPoints": ["string"] },
    "guided_practice": { "title": "Interactive Board Practice", "durationMinutes": 10, "teacherScript": "string", "keyPoints": ["string"] },
    "assessment": { "title": "5-Question Mastery Check", "durationMinutes": 5, "teacherScript": "string", "keyPoints": ["string"] }
  },
  "assessmentQuestions": [
    {
      "id": "q1",
      "prompt": "string",
      "questionType": "multiple_choice",
      "options": [{"id": "a", "text": "option 1"}, {"id": "b", "text": "option 2"}, {"id": "c", "text": "option 3"}],
      "correctOptionId": "a",
      "hint": "string",
      "patientRemediation": "string"
    }
  ]
}`;

    const ai = getGenAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.4,
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    customGeneratedLessons.push(parsed);
    res.json(parsed);
  } catch (error: any) {
    console.error('Lesson generation error:', error);
    res.status(500).json({ error: 'Failed to generate custom lesson plan' });
  }
});

// Parent Learning Report Generator
app.post('/api/ai-teacher/parent-report', async (req, res) => {
  try {
    const { pupilName, classLevel, strongTopics, weakTopics, averageScore } = req.body;

    const prompt = `Generate a supportive, constructive home learning report for the parent of ${pupilName} (${classLevel}).
Average Score: ${averageScore}%.
Mastered / Strong Areas: ${strongTopics?.join(', ') || 'Object counting, listening'}.
Needs Extra Support / Weak Topics: ${weakTopics?.join(', ') || 'Skip counting, place value'}.

Include:
1. Executive Summary (Praising the child's strengths and learning attitude).
2. Diagnostic Breakdown of Weak Topics (Explain why young children find this tricky).
3. 3 Practical 10-Minute Home Exercises using household Nigerian items (e.g. counting beans, bottle caps/crown corks, arranging shoes, bedtime rhyming).
4. Encouragement to the parent.`;

    const ai = getGenAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        systemInstruction:
          'You are the Chief Academic Director at Brightly Home Lesson Nigeria. Write warm, professional, actionable pedagogical advice for Nigerian parents.',
      },
    });

    res.json({ report: response.text });
  } catch (error) {
    res.json({
      report: `Parent Report for ${req.body.pupilName}:\n\nYour child is making steady progress! For weak areas, spend 10 minutes each evening using real objects like counting matchsticks or beans on the dining table. Consistency and patience will build complete mastery.`,
    });
  }
});

// Nigerian Voice & Phonics Voice Teacher TTS Endpoint
app.post('/api/ai-teacher/tts', async (req, res) => {
  try {
    const { text, teacherId, voicePattern } = req.body;
    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'Text prompt is required' });
    }

    const tId = teacherId || 'teacher_funmi';
    const isPhonics = voicePattern === 'phonics';
    let teacherName = 'Teacher Funmi';
    let voiceName = 'Kore';
    let promptInstruction = '';

    if (isPhonics) {
      if (tId === 'teacher_tunde') {
        teacherName = 'Teacher Tunde (Phonics)';
        voiceName = 'Charon'; // Crisp, articulate male phonics instructor
        promptInstruction = `Speak as a master Primary Literacy and Phonics Coach. Deliver pure isolated phonetic sounds, crystal-clear British English phonics diction, sharp letter sound articulation, and gentle patient pacing: "${text}"`;
      } else if (tId === 'teacher_amaka') {
        teacherName = 'Teacher Amaka (Phonics)';
        voiceName = 'Aoede'; // Bright, crisp female phonics specialist
        promptInstruction = `Speak as an enthusiastic Primary Phonics Specialist. Pronounce each phoneme, vowel, and consonant blend with crystal-clear Received Pronunciation (RP) phonics precision, crisp syllable isolation, and joyful encouraging clarity: "${text}"`;
      } else {
        teacherName = 'Teacher Funmi (Phonics)';
        voiceName = 'Aoede'; // Master female literacy lead
        promptInstruction = `Speak as a premier Primary School Phonics and Early Reading Instructor. Pronounce every phoneme, vowel, and consonant sound with crystal-clear Received Pronunciation (RP) phonics precision, crisp syllable isolation, and patient maternal cadence: "${text}"`;
      }
    } else {
      // Real Nigerian Voice Pattern
      if (tId === 'teacher_tunde') {
        teacherName = 'Teacher Tunde';
        voiceName = 'Zephyr'; // Calm, reassuring male baritone
        promptInstruction = `Speak with a friendly, patient, and methodical Nigerian male primary school teacher accent (Teacher Tunde). Use clear African English articulation, calm educational cadence, and reassuring educator warmth: "${text}"`;
      } else if (tId === 'teacher_amaka') {
        teacherName = 'Teacher Amaka';
        voiceName = 'Puck'; // Cheerful, energetic female voice
        promptInstruction = `Speak with a cheerful, melodic, and highly encouraging Nigerian female primary school teacher accent (Teacher Amaka). Use warm African English inflection, vibrant maternal warmth, and clear syllable pronunciation: "${text}"`;
      } else {
        teacherName = 'Teacher Funmi';
        voiceName = 'Kore'; // Warm, maternal lead educator
        promptInstruction = `Speak with a warm, maternal, crystal-clear Nigerian female primary school lead teacher accent (Teacher Funmi). Speak gently with steady cadence, patient encouraging inflection, and authentic Nigerian classroom warmth: "${text}"`;
      }
    }

    const ai = getGenAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-tts-preview',
      contents: [{ parts: [{ text: promptInstruction }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      return res.json({
        audio: base64Audio,
        format: 'pcm',
        sampleRate: 24000,
        teacher: teacherName,
        teacherId: tId,
        voicePattern: isPhonics ? 'phonics' : 'nigerian',
        accent: isPhonics ? 'Phonics British RP Standard' : 'Nigerian English (en-NG)',
      });
    }
    res.status(404).json({ error: 'No audio returned' });
  } catch (error: any) {
    console.warn('Gemini TTS endpoint notice:', error?.message || error);
    res.status(500).json({ error: 'TTS fallback to client speech engine' });
  }
});

// -------------------------------------------------------------
// 7. ASSESSMENT & PROGRESS ENGINE APIS
// -------------------------------------------------------------

app.post('/api/assessments/submit', (req, res) => {
  const {
    pupilId,
    parentId,
    lessonId,
    subject,
    topic,
    classLevel,
    week,
    answers, // array of { questionId, selectedOptionId, isCorrect, timeTakenSeconds }
    timeSpentSeconds,
  } = req.body;

  const totalQuestions = answers ? answers.length : 5;
  const correctCount = answers ? answers.filter((a: any) => a.isCorrect).length : 0;
  const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  // Determine Mastery Status
  let masteryStatus: 'MASTERED' | 'DEVELOPING' | 'NEEDS_SUPPORT' | 'INTERVENTION_REQUIRED' = 'DEVELOPING';
  if (score >= 80) masteryStatus = 'MASTERED';
  else if (score >= 70) masteryStatus = 'DEVELOPING';
  else if (score >= 50) masteryStatus = 'NEEDS_SUPPORT';
  else masteryStatus = 'INTERVENTION_REQUIRED';

  const starsEarned = score >= 80 ? 5 : score >= 60 ? 3 : 1;

  // Update pupil stars in memory
  const pupilIndex = storedPupils.findIndex((p) => p.id === pupilId);
  if (pupilIndex >= 0) {
    storedPupils[pupilIndex].starsCount = (storedPupils[pupilIndex].starsCount || 0) + starsEarned;
    storedPupils[pupilIndex].completedLessonsCount = (storedPupils[pupilIndex].completedLessonsCount || 0) + 1;
  }

  const resultRecord = {
    id: `res_${Date.now()}`,
    pupilId,
    parentId: parentId || 'parent_1',
    lessonId,
    subject,
    topic,
    score,
    correctCount,
    totalQuestions,
    masteryStatus,
    starsEarned,
    timeSpentSeconds: timeSpentSeconds || 120,
    answers: answers || [],
    completedAt: new Date().toISOString(),
  };

  storedResults.push(resultRecord);

  // Update progress record
  const existingProgIndex = storedProgress.findIndex(
    (p) => p.pupilId === pupilId && p.lessonId === lessonId
  );
  const attempts = existingProgIndex >= 0 ? storedProgress[existingProgIndex].attempts + 1 : 1;

  const weakAreas = score < 80 ? [`Understanding tricky concepts in ${topic}`] : [];
  const strongAreas = score >= 60 ? [`Consistent effort in ${topic}`] : [];

  const progressRecord = {
    id: existingProgIndex >= 0 ? storedProgress[existingProgIndex].id : `prog_${Date.now()}`,
    pupilId,
    parentId: parentId || 'parent_1',
    lessonId,
    subject,
    topic,
    week: Number(week) || 1,
    classLevel: classLevel || 'Primary 1',
    score,
    correctCount,
    totalQuestions,
    masteryStatus,
    attempts,
    weakAreas,
    strongAreas,
    completedAt: new Date().toISOString(),
    teacherFeedback:
      masteryStatus === 'MASTERED'
        ? `Clap for yourself! You scored ${score}% and mastered this topic completely!`
        : `Well done for trying! You scored ${score}%. Let us review the visual cards together once more.`,
    actionRecommendation:
      masteryStatus === 'MASTERED'
        ? 'Great mastery! Move forward to next week.'
        : 'Repeat practice with visual aids.',
  };

  if (existingProgIndex >= 0) {
    storedProgress[existingProgIndex] = progressRecord;
  } else {
    storedProgress.push(progressRecord);
  }

  res.status(201).json({
    result: resultRecord,
    progress: progressRecord,
    starsEarned,
  });
});

app.get('/api/progress', async (req, res) => {
  const pupilId = req.query.pupilId as string;
  if (pupilId) {
    return res.json(storedProgress.filter((p) => p.pupilId === pupilId));
  }
  res.json(storedProgress);
});

app.post('/api/progress', (req, res) => {
  const {
    pupilId,
    parentId,
    lessonId,
    subject,
    topic,
    week,
    classLevel,
    score,
    correctCount,
    totalQuestions,
    weakAreas,
    strongAreas,
    teacherFeedback,
    actionRecommendation,
  } = req.body;

  let masteryStatus: 'MASTERED' | 'DEVELOPING' | 'NEEDS_SUPPORT' | 'INTERVENTION_REQUIRED' = 'DEVELOPING';
  if (score >= 80) masteryStatus = 'MASTERED';
  else if (score >= 70) masteryStatus = 'DEVELOPING';
  else if (score >= 50) masteryStatus = 'NEEDS_SUPPORT';
  else masteryStatus = 'INTERVENTION_REQUIRED';

  const existingIndex = storedProgress.findIndex(
    (p) => p.pupilId === pupilId && p.lessonId === lessonId
  );

  const attempts = existingIndex >= 0 ? storedProgress[existingIndex].attempts + 1 : 1;

  const record = {
    id: existingIndex >= 0 ? storedProgress[existingIndex].id : `prog_${Date.now()}`,
    pupilId,
    parentId: parentId || 'parent_1',
    lessonId,
    subject,
    topic,
    week: Number(week) || 1,
    classLevel: classLevel || 'Primary 1',
    score: Number(score) || 0,
    correctCount: Number(correctCount) || 0,
    totalQuestions: Number(totalQuestions) || 5,
    masteryStatus,
    attempts,
    weakAreas: weakAreas || [],
    strongAreas: strongAreas || [],
    completedAt: new Date().toISOString(),
    teacherFeedback: teacherFeedback || 'Splendid effort in today\'s home lesson!',
    actionRecommendation:
      actionRecommendation ||
      (masteryStatus === 'MASTERED'
        ? 'Great mastery! Move to the next topic.'
        : 'Practice with concrete counters and repeat assessment.'),
  };

  if (existingIndex >= 0) {
    storedProgress[existingIndex] = record;
  } else {
    storedProgress.push(record);
  }

  res.status(201).json(record);
});

// Vite middleware setup
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Brightly Home Lesson Server running on http://localhost:${PORT}`);
  });
}

startServer();
