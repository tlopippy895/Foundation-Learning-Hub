import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Modality } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Supabase Server Client (Lazy)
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

// In-Memory Database Store for MVP with sample initial state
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
    createdAt: new Date().toISOString(),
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
    createdAt: new Date().toISOString(),
  },
];

let storedProgress = [
  {
    id: 'prog_1',
    pupilId: 'pupil_daniel',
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

// API Endpoints
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Pupils
app.get('/api/pupils', async (req, res) => {
  const sb = getSupabase();
  if (sb) {
    try {
      const { data, error } = await sb.from('pupils').select('*').order('created_at', { ascending: false });
      if (!error && data && data.length > 0) {
        return res.json(data);
      }
    } catch (e) {
      console.warn('Server Supabase pupils query failed, using in-memory', e);
    }
  }
  res.json(storedPupils);
});

app.post('/api/pupils', async (req, res) => {
  const { name, age, classLevel, learningLevel, selectedTeacherId, parentId } = req.body;
  if (!name) {
    return res.status(400).json({ error: 'Pupil name is required' });
  }
  const newPupil = {
    id: `pupil_${Date.now()}`,
    parentId: parentId || 'parent_1',
    name,
    age: Number(age) || 6,
    classLevel: classLevel || 'Primary 1',
    learningLevel: learningLevel || 'Needs Extra Support',
    selectedTeacherId: selectedTeacherId || 'teacher_amaka',
    avatarSeed: name.toLowerCase().replace(/\s+/g, '_'),
    createdAt: new Date().toISOString(),
  };

  const sb = getSupabase();
  if (sb) {
    try {
      const { data, error } = await sb.from('pupils').insert({
        id: newPupil.id,
        parent_id: newPupil.parentId,
        name: newPupil.name,
        age: newPupil.age,
        class_level: newPupil.classLevel,
        learning_level: newPupil.learningLevel,
        selected_teacher_id: newPupil.selectedTeacherId,
        avatar_seed: newPupil.avatarSeed,
        created_at: newPupil.createdAt,
      }).select().single();
      if (!error && data) {
        storedPupils.push(newPupil);
        return res.status(201).json(data);
      }
    } catch (e) {
      console.warn('Server Supabase pupil insert error:', e);
    }
  }

  storedPupils.push(newPupil);
  res.status(201).json(newPupil);
});

// Progress Records
app.get('/api/progress', async (req, res) => {
  const pupilId = req.query.pupilId as string;
  const sb = getSupabase();
  if (sb) {
    try {
      let query = sb.from('progress_records').select('*').order('completed_at', { ascending: false });
      if (pupilId) {
        query = query.eq('pupil_id', pupilId);
      }
      const { data, error } = await query;
      if (!error && data && data.length > 0) {
        return res.json(data);
      }
    } catch (e) {
      console.warn('Server Supabase progress query error:', e);
    }
  }

  if (pupilId) {
    const filtered = storedProgress.filter((p) => p.pupilId === pupilId);
    return res.json(filtered);
  }
  res.json(storedProgress);
});


app.post('/api/progress', (req, res) => {
  const {
    pupilId,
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

  // Determine Mastery Status according to product rules:
  // 80-100%: MASTERED
  // 70-79%: DEVELOPING
  // 50-69%: NEEDS_SUPPORT
  // Below 50%: INTERVENTION_REQUIRED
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

// AI Teacher Interaction Endpoints using Gemini
app.post('/api/ai-teacher/explain', async (req, res) => {
  try {
    const { teacherId, pupilName, topic, phaseTitle, childQuestion } = req.body;

    const teacherName = teacherId === 'teacher_tunde' ? 'Teacher Tunde' : 'Teacher Amaka';
    const teacherStyle =
      teacherId === 'teacher_tunde'
        ? 'Calm, friendly, methodical, experienced Nigerian male primary school teacher (40 yrs).'
        : 'Warm, motherly, energetic, patient, encouraging Nigerian female primary school teacher (35 yrs).';

    const systemPrompt = `You are ${teacherName}, an expert Nigerian Primary School Home Lesson Teacher.
Persona: ${teacherStyle}
Core Philosophy: "Teach for Mastery Before Speed."
Audience: A young Nigerian primary school pupil named ${pupilName || 'my champion'}.
Current Topic: ${topic || 'Primary School Lesson'}.
Lesson Phase: ${phaseTitle || 'Teaching Explanation'}.

Instructions:
1. Speak in warm, natural Nigerian English (e.g. "my star", "look at it carefully", "ehen!", "let us count together", "no shaking").
2. Use concrete Nigerian examples (mangoes, oranges, exercise books, pencils, naira coins, sharing with brothers/sisters).
3. Keep sentences short, rhythmic, and easy for a 6-8 year old to follow.
4. Always praise the child's effort and never make them feel rushed or silly for asking.
5. Limit response to 2 to 3 concise, friendly paragraphs.`;

    const userMessage = childQuestion
      ? `Pupil asks: "${childQuestion}". Please explain patiently.`
      : `Please provide a warm explanation for the topic "${topic}" in our "${phaseTitle}" phase.`;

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
      teacherName,
      explanation: response.text || 'Good attempt, my star! Let us look at the example together.',
    });
  } catch (error: any) {
    console.error('AI Teacher Explain Error:', error);
    // Graceful fallback if offline or no key
    const isTunde = req.body.teacherId === 'teacher_tunde';
    res.json({
      teacherName: isTunde ? 'Teacher Tunde' : 'Teacher Amaka',
      explanation: isTunde
        ? 'Well done, my friend! Let us take our time and look at the picture aid together step by step.'
        : 'Ehen! You are doing very well, my star. Let us count slowly and practice again with our visual counters.',
    });
  }
});

// Remediation endpoint when child makes a mistake
app.post('/api/ai-teacher/remediate', async (req, res) => {
  try {
    const { teacherId, pupilName, questionPrompt, selectedAnswer, correctAnswer, topic } = req.body;

    const teacherName = teacherId === 'teacher_tunde' ? 'Teacher Tunde' : 'Teacher Amaka';
    const systemPrompt = `You are ${teacherName}, a patient Nigerian home lesson teacher for Primary 1/2.
The child ${pupilName || 'my dear'} just answered a question in "${topic}".
Question: "${questionPrompt}"
Selected Answer: "${selectedAnswer}"
Correct Answer: "${correctAnswer}"

Rules:
1. NEVER say "Wrong" or "Incorrect" or "You failed".
2. Start with a warm Nigerian affirmation like "Good attempt, my star!", "Nice try!", "You are thinking well!".
3. Gently show why the correct answer is "${correctAnswer}" using a simple visual or counting clue (like counting fingers, fruits, or syllables).
4. Keep it under 50 words, super encouraging and clear.`;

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
        `Good attempt, my star! Let us look at it together: ${correctAnswer} is the right answer. Clap for yourself for trying!`,
    });
  } catch (error) {
    res.json({
      remediation: `Good attempt, my champion! Let us count carefully together: the correct answer is "${req.body.correctAnswer}". Let's try the next one!`,
    });
  }
});

// Parent Learning Report Generator
app.post('/api/ai-teacher/parent-report', async (req, res) => {
  try {
    const { pupilName, classLevel, strongTopics, weakTopics, averageScore } = req.body;

    const prompt = `Generate a supportive, highly constructive home learning report for the parent of ${pupilName} (${classLevel}).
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
          'You are the Chief Academic Director at Foundation Learning Hub Nigeria. Write warm, professional, actionable pedagogical advice for Nigerian parents.',
      },
    });

    res.json({ report: response.text });
  } catch (error) {
    res.json({
      report: `Parent Report for ${req.body.pupilName}:\n\nYour child is making steady progress! For weak areas, spend 10 minutes each evening using real objects like counting matchsticks or beans on the dining table. Consistency and patience will build complete mastery.`,
    });
  }
});

// Nigerian Voice Teacher TTS Endpoint using Gemini TTS with Nigerian accent/persona prompting
app.post('/api/ai-teacher/tts', async (req, res) => {
  try {
    const { text, teacherId } = req.body;
    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'Text prompt is required' });
    }

    const isAmaka = teacherId !== 'teacher_tunde';
    const teacherName = isAmaka ? 'Teacher Amaka' : 'Teacher Tunde';
    // 'Kore' delivers a warm maternal voice for Teacher Amaka; 'Zephyr' / 'Fenrir' delivers a calm resonant teacher voice for Teacher Tunde
    const voiceName = isAmaka ? 'Kore' : 'Zephyr';

    const prompt = isAmaka
      ? `Speak cheerfully with a warm, melodic Nigerian primary school teacher accent (Teacher Amaka): ${text}`
      : `Speak clearly with a calm, friendly Nigerian male primary school educator accent (Teacher Tunde): ${text}`;

    const ai = getGenAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-tts-preview',
      contents: [{ parts: [{ text: prompt }] }],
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
        accent: 'Nigerian English (en-NG)',
      });
    }
    res.status(404).json({ error: 'No audio returned' });
  } catch (error: any) {
    console.warn('Gemini TTS endpoint notice (will use browser Nigerian voice synthesis):', error?.message || error);
    res.status(500).json({ error: 'TTS unavailable, client will use browser Nigerian voice' });
  }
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
    console.log(`Foundation Learning Hub Home Lesson Server running on http://localhost:${PORT}`);
  });
}

startServer();
