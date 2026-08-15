import { Pupil, PupilProgress, Lesson, TeachingAidConfig } from '../types';
import { INITIAL_LESSONS, INITIAL_PUPILS, INITIAL_PROGRESS } from '../data/curriculum';

const LOCAL_STORAGE_KEY_PUPILS = 'flh_pupils_v1';
const LOCAL_STORAGE_KEY_PROGRESS = 'flh_progress_v1';
const LOCAL_STORAGE_KEY_LESSONS = 'flh_lessons_v1';

export async function fetchPupils(): Promise<Pupil[]> {
  try {
    const res = await fetch('/api/pupils');
    if (res.ok) {
      const data = await res.json();
      localStorage.setItem(LOCAL_STORAGE_KEY_PUPILS, JSON.stringify(data));
      return data;
    }
  } catch (e) {
    console.warn('Using local pupils data', e);
  }
  const cached = localStorage.getItem(LOCAL_STORAGE_KEY_PUPILS);
  if (cached) return JSON.parse(cached);
  localStorage.setItem(LOCAL_STORAGE_KEY_PUPILS, JSON.stringify(INITIAL_PUPILS));
  return INITIAL_PUPILS;
}

export async function createPupil(pupilData: Partial<Pupil>): Promise<Pupil> {
  try {
    const res = await fetch('/api/pupils', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pupilData),
    });
    if (res.ok) {
      const created = await res.json();
      const current = await fetchPupils();
      localStorage.setItem(LOCAL_STORAGE_KEY_PUPILS, JSON.stringify([...current, created]));
      return created;
    }
  } catch (e) {
    console.warn('Offline pupil creation fallback', e);
  }

  const fallbackPupil: Pupil = {
    id: `pupil_${Date.now()}`,
    parentId: pupilData.parentId || 'parent_1',
    name: pupilData.name || 'New Learner',
    age: pupilData.age || 6,
    classLevel: pupilData.classLevel || 'Primary 1',
    learningLevel: pupilData.learningLevel || 'Needs Extra Support',
    selectedTeacherId: pupilData.selectedTeacherId || 'teacher_amaka',
    avatarSeed: (pupilData.name || 'pupil').toLowerCase().replace(/\s+/g, '_'),
    createdAt: new Date().toISOString(),
  };
  const current = await fetchPupils();
  const updated = [...current, fallbackPupil];
  localStorage.setItem(LOCAL_STORAGE_KEY_PUPILS, JSON.stringify(updated));
  return fallbackPupil;
}

export async function fetchLessons(): Promise<Lesson[]> {
  const cached = localStorage.getItem(LOCAL_STORAGE_KEY_LESSONS);
  if (cached) {
    return JSON.parse(cached);
  }
  localStorage.setItem(LOCAL_STORAGE_KEY_LESSONS, JSON.stringify(INITIAL_LESSONS));
  return INITIAL_LESSONS;
}

export async function saveLesson(lesson: Lesson): Promise<Lesson[]> {
  const current = await fetchLessons();
  const index = current.findIndex((l) => l.id === lesson.id);
  let updated: Lesson[];
  if (index >= 0) {
    updated = [...current];
    updated[index] = lesson;
  } else {
    updated = [...current, lesson];
  }
  localStorage.setItem(LOCAL_STORAGE_KEY_LESSONS, JSON.stringify(updated));
  return updated;
}

export async function fetchPupilProgress(pupilId?: string): Promise<PupilProgress[]> {
  try {
    const url = pupilId ? `/api/progress?pupilId=${pupilId}` : '/api/progress';
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      localStorage.setItem(LOCAL_STORAGE_KEY_PROGRESS, JSON.stringify(data));
      return data;
    }
  } catch (e) {
    console.warn('Progress API fallback', e);
  }

  const cached = localStorage.getItem(LOCAL_STORAGE_KEY_PROGRESS);
  const all: PupilProgress[] = cached ? JSON.parse(cached) : INITIAL_PROGRESS;
  if (pupilId) {
    return all.filter((p) => p.pupilId === pupilId);
  }
  return all;
}

export async function recordLessonProgress(progressData: Partial<PupilProgress>): Promise<PupilProgress> {
  try {
    const res = await fetch('/api/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(progressData),
    });
    if (res.ok) {
      const saved = await res.json();
      return saved;
    }
  } catch (e) {
    console.warn('Offline progress saving fallback', e);
  }

  const score = progressData.score || 0;
  let masteryStatus: PupilProgress['masteryStatus'] = 'DEVELOPING';
  if (score >= 80) masteryStatus = 'MASTERED';
  else if (score >= 70) masteryStatus = 'DEVELOPING';
  else if (score >= 50) masteryStatus = 'NEEDS_SUPPORT';
  else masteryStatus = 'INTERVENTION_REQUIRED';

  const record: PupilProgress = {
    id: `prog_${Date.now()}`,
    pupilId: progressData.pupilId || 'pupil_daniel',
    lessonId: progressData.lessonId || 'p1_math_w1',
    subject: progressData.subject || 'Mathematics',
    topic: progressData.topic || 'Lesson Topic',
    week: progressData.week || 1,
    classLevel: progressData.classLevel || 'Primary 1',
    score,
    correctCount: progressData.correctCount || 0,
    totalQuestions: progressData.totalQuestions || 5,
    masteryStatus,
    attempts: (progressData.attempts || 0) + 1,
    weakAreas: progressData.weakAreas || [],
    strongAreas: progressData.strongAreas || [],
    completedAt: new Date().toISOString(),
    teacherFeedback: progressData.teacherFeedback || 'Well done for putting in your best effort!',
    actionRecommendation:
      masteryStatus === 'MASTERED'
        ? 'Mastered! Move forward to next week.'
        : 'Repeat practice with visual aids.',
  };

  const all = await fetchPupilProgress();
  const updated = [...all.filter((p) => !(p.pupilId === record.pupilId && p.lessonId === record.lessonId)), record];
  localStorage.setItem(LOCAL_STORAGE_KEY_PROGRESS, JSON.stringify(updated));
  return record;
}

export async function askAITeacher(params: {
  teacherId: string;
  pupilName: string;
  topic: string;
  phaseTitle: string;
  childQuestion?: string;
}): Promise<string> {
  try {
    const res = await fetch('/api/ai-teacher/explain', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    if (res.ok) {
      const data = await res.json();
      return data.explanation;
    }
  } catch (e) {
    console.warn('AI explain error fallback', e);
  }

  const isTunde = params.teacherId === 'teacher_tunde';
  return isTunde
    ? `Very good question, my friend ${params.pupilName}! Let us look closely at the teaching aid and take it one step at a time.`
    : `Ehen! Look at how sharp you are thinking, my star ${params.pupilName}! Let us count together slowly to make it super clear.`;
}

export async function getPatientRemediation(params: {
  teacherId: string;
  pupilName: string;
  questionPrompt: string;
  selectedAnswer: string;
  correctAnswer: string;
  topic: string;
}): Promise<string> {
  try {
    const res = await fetch('/api/ai-teacher/remediate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    if (res.ok) {
      const data = await res.json();
      return data.remediation;
    }
  } catch (e) {
    console.warn('AI remediation error fallback', e);
  }

  return `Good attempt, my champion! The correct answer is "${params.correctAnswer}". Let us try the next one with joy!`;
}

export async function generateParentReport(params: {
  pupilName: string;
  classLevel: string;
  strongTopics: string[];
  weakTopics: string[];
  averageScore: number;
}): Promise<string> {
  try {
    const res = await fetch('/api/ai-teacher/parent-report', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    if (res.ok) {
      const data = await res.json();
      return data.report;
    }
  } catch (e) {
    console.warn('Report error fallback', e);
  }

  return `Comprehensive Home Lesson Report for ${params.pupilName} (${params.classLevel})\n\nOverall Mastery Average: ${params.averageScore}%\n\nStrengths: ${params.strongTopics.join(', ')}\nAreas for Extra Practice: ${params.weakTopics.join(', ')}\n\nRecommendation: Practice 10 minutes daily with real counters and positive encouragement!`;
}
