import { Pupil, PupilProgress, Lesson, TeachingAidConfig, AssessmentResult, ParentProfile, User, TeacherId } from '../types';
import { INITIAL_LESSONS, INITIAL_PUPILS, INITIAL_PROGRESS } from '../data/curriculum';
import { NIGERIAN_CURRICULUM_SUBJECTS, CURRICULUM_CATALOG, SubjectMetadata } from '../data/curriculumCatalog';
import { getSupabase } from './supabase';
import {
  registerParentAccount as fbRegisterParent,
  loginParentAccount as fbLoginParent,
  getPupilsByParentId as fbGetPupils,
  addPupilToFirestore as fbAddPupil,
  saveAssessmentResultToFirestore as fbSaveResult,
} from './firebase';

const LOCAL_STORAGE_KEY_PUPILS = 'flh_pupils_v1';
const LOCAL_STORAGE_KEY_PROGRESS = 'flh_progress_v1';
const LOCAL_STORAGE_KEY_LESSONS = 'flh_lessons_v1';
const LOCAL_STORAGE_KEY_CURRENT_USER = 'flh_current_user';

// -------------------------------------------------------------
// PARENT AUTHENTICATION & DASHBOARD
// -------------------------------------------------------------

export async function registerParent(params: {
  email: string;
  password: string;
  fullName: string;
  phoneNumber?: string;
  stateOfResidence?: string;
}): Promise<{ user: User; parent: ParentProfile }> {
  try {
    const res = await fetch('/api/auth/register-parent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    if (res.ok) {
      const data = await res.json();
      localStorage.setItem(LOCAL_STORAGE_KEY_CURRENT_USER, JSON.stringify(data.user));
      return data;
    }
  } catch (e) {
    console.warn('API register parent fallback to Firebase SDK', e);
  }

  // Fallback to Firebase client
  return fbRegisterParent(params);
}

export async function loginParent(params: { email: string; password?: string }): Promise<{ user: User; parent: ParentProfile }> {
  try {
    const res = await fetch('/api/auth/login-parent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    if (res.ok) {
      const data = await res.json();
      localStorage.setItem(LOCAL_STORAGE_KEY_CURRENT_USER, JSON.stringify(data.user));
      return data;
    }
  } catch (e) {
    console.warn('API login parent fallback to Firebase SDK', e);
  }

  return fbLoginParent(params.email, params.password || 'password123');
}

export async function fetchParentDashboard(parentId: string) {
  try {
    const res = await fetch(`/api/parents/${parentId}/dashboard`);
    if (res.ok) {
      return await res.json();
    }
  } catch (e) {
    console.warn('Parent dashboard fetch fallback', e);
  }

  const pupils = await fetchPupils();
  const progress = await fetchPupilProgress();
  return {
    parent: {
      id: parentId,
      fullName: 'Nigerian Parent',
      childrenCount: pupils.length,
      subscriptionTier: 'standard_monthly',
    },
    childrenOverview: pupils.map((p) => {
      const pProg = progress.filter((pr) => pr.pupilId === p.id);
      return {
        pupil: p,
        completedCount: pProg.length,
        averageScore: pProg.length > 0 ? Math.round(pProg.reduce((s, pr) => s + pr.score, 0) / pProg.length) : 0,
        weakTopics: Array.from(new Set(pProg.flatMap((pr) => pr.weakAreas))),
        strongTopics: Array.from(new Set(pProg.flatMap((pr) => pr.strongAreas))),
        recentProgress: pProg.slice(-3),
      };
    }),
  };
}

// -------------------------------------------------------------
// PUPILS (CHILDREN)
// -------------------------------------------------------------

export async function fetchPupils(parentId?: string): Promise<Pupil[]> {
  // First try Firebase Client
  if (parentId) {
    try {
      const fbPupils = await fbGetPupils(parentId);
      if (fbPupils && fbPupils.length > 0) {
        localStorage.setItem(LOCAL_STORAGE_KEY_PUPILS, JSON.stringify(fbPupils));
        return fbPupils;
      }
    } catch (e) {
      console.warn('Firebase getPupils fallback', e);
    }
  }

  // Next try backend API
  try {
    const url = parentId ? `/api/pupils?parentId=${parentId}` : '/api/pupils';
    const res = await fetch(url);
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
  const newPupilId = pupilData.id || `pupil_${Date.now()}`;
  const pupilToSave: Pupil = {
    id: newPupilId,
    parentId: pupilData.parentId || 'parent_1',
    name: pupilData.name || 'New Learner',
    age: pupilData.age || 6,
    classLevel: pupilData.classLevel || 'Primary 1',
    learningLevel: pupilData.learningLevel || 'Needs Extra Support',
    selectedTeacherId: pupilData.selectedTeacherId || 'teacher_amaka',
    voicePattern: pupilData.voicePattern || 'nigerian',
    avatarSeed: (pupilData.name || 'pupil').toLowerCase().replace(/\s+/g, '_'),
    starsCount: pupilData.starsCount || 5,
    completedLessonsCount: 0,
    learningPace: pupilData.learningPace || 'patient_slow',
    createdAt: new Date().toISOString(),
  };

  // Sync to Firebase Client
  try {
    await fbAddPupil(pupilToSave);
  } catch (e) {
    console.warn('Firebase addPupil notice', e);
  }

  // Sync to Backend Express API
  try {
    const res = await fetch('/api/pupils', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pupilToSave),
    });
    if (res.ok) {
      const created = await res.json();
      const current = await fetchPupils();
      const updated = [created, ...current.filter((p) => p.id !== created.id)];
      localStorage.setItem(LOCAL_STORAGE_KEY_PUPILS, JSON.stringify(updated));
      return created;
    }
  } catch (e) {
    console.warn('Offline pupil creation fallback', e);
  }

  const current = await fetchPupils();
  const updated = [pupilToSave, ...current.filter((p) => p.id !== pupilToSave.id)];
  localStorage.setItem(LOCAL_STORAGE_KEY_PUPILS, JSON.stringify(updated));
  return pupilToSave;
}

export async function updatePupilTeacher(
  pupilId: string,
  teacherId: TeacherId
): Promise<Pupil | null> {
  const current = await fetchPupils();
  const pupil = current.find((p) => p.id === pupilId);
  if (!pupil) return null;
  const updatedPupil = { ...pupil, selectedTeacherId: teacherId };
  const updatedList = current.map((p) => (p.id === pupilId ? updatedPupil : p));
  localStorage.setItem(LOCAL_STORAGE_KEY_PUPILS, JSON.stringify(updatedList));
  return updatedPupil;
}

export async function updatePupilVoicePattern(
  pupilId: string,
  voicePattern: 'nigerian' | 'phonics'
): Promise<Pupil | null> {
  const current = await fetchPupils();
  const pupil = current.find((p) => p.id === pupilId);
  if (!pupil) return null;
  const updatedPupil: Pupil = { ...pupil, voicePattern };
  const updatedList = current.map((p) => (p.id === pupilId ? updatedPupil : p));
  localStorage.setItem(LOCAL_STORAGE_KEY_PUPILS, JSON.stringify(updatedList));
  return updatedPupil;
}

// -------------------------------------------------------------
// CURRICULUM & 45-MINUTE LESSON ENGINE
// -------------------------------------------------------------

export function fetchSubjects(): SubjectMetadata[] {
  return NIGERIAN_CURRICULUM_SUBJECTS;
}

export function fetchCurriculumSubjects(): SubjectMetadata[] {
  return NIGERIAN_CURRICULUM_SUBJECTS;
}

export function fetchCurriculumCatalog() {
  return CURRICULUM_CATALOG;
}

export async function fetchLessons(filter?: { classLevel?: string; subject?: string; week?: number }): Promise<Lesson[]> {
  try {
    let url = '/api/lessons';
    const params = new URLSearchParams();
    if (filter?.classLevel) params.append('classLevel', filter.classLevel);
    if (filter?.subject) params.append('subject', filter.subject);
    if (filter?.week) params.append('week', String(filter.week));
    if (params.toString()) url += `?${params.toString()}`;

    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      localStorage.setItem(LOCAL_STORAGE_KEY_LESSONS, JSON.stringify(data));
      return data;
    }
  } catch (e) {
    console.warn('Fetch lessons API fallback', e);
  }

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

export async function fetchLessonById(lessonId: string): Promise<Lesson | null> {
  const lessons = await fetchLessons();
  return lessons.find((l) => l.id === lessonId) || null;
}

export async function generateAILesson(params: {
  classLevel: string;
  subject: string;
  topic: string;
  term?: string;
  week?: number;
}): Promise<Lesson> {
  try {
    const res = await fetch('/api/ai-teacher/generate-lesson', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    if (res.ok) {
      const newLesson: Lesson = await res.json();
      const current = await fetchLessons();
      const updated = [...current, newLesson];
      localStorage.setItem(LOCAL_STORAGE_KEY_LESSONS, JSON.stringify(updated));
      return newLesson;
    }
  } catch (e) {
    console.warn('AI lesson generation fallback', e);
  }

  // Return base lesson if offline
  const all = await fetchLessons();
  return all[0];
}

// -------------------------------------------------------------
// PROGRESS & ASSESSMENT SUBMISSIONS
// -------------------------------------------------------------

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

export async function submitAssessment(params: {
  pupilId: string;
  parentId?: string;
  lessonId: string;
  subject: string;
  topic: string;
  classLevel: string;
  week: number;
  answers: { questionId: string; selectedOptionId: string; isCorrect: boolean; timeTakenSeconds: number }[];
  timeSpentSeconds: number;
}): Promise<{ result: AssessmentResult; progress: PupilProgress; starsEarned: number }> {
  try {
    const res = await fetch('/api/assessments/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    if (res.ok) {
      const data = await res.json();
      // Sync to Firebase Client
      await fbSaveResult(data.result);
      return data;
    }
  } catch (e) {
    console.warn('Assessment submit API fallback', e);
  }

  const correctCount = params.answers.filter((a) => a.isCorrect).length;
  const totalQuestions = params.answers.length || 5;
  const score = Math.round((correctCount / totalQuestions) * 100);
  const masteryStatus = score >= 80 ? 'MASTERED' : score >= 70 ? 'DEVELOPING' : score >= 50 ? 'NEEDS_SUPPORT' : 'INTERVENTION_REQUIRED';
  const starsEarned = score >= 80 ? 5 : score >= 60 ? 3 : 1;

  const result: AssessmentResult = {
    id: `res_${Date.now()}`,
    pupilId: params.pupilId,
    parentId: params.parentId || 'parent_1',
    lessonId: params.lessonId,
    subject: params.subject as any,
    topic: params.topic,
    score,
    correctCount,
    totalQuestions,
    masteryStatus,
    timeSpentSeconds: params.timeSpentSeconds,
    answers: params.answers,
    completedAt: new Date().toISOString(),
  };

  const progress: PupilProgress = {
    id: `prog_${Date.now()}`,
    pupilId: params.pupilId,
    parentId: params.parentId || 'parent_1',
    lessonId: params.lessonId,
    subject: params.subject as any,
    topic: params.topic,
    week: params.week,
    classLevel: params.classLevel as any,
    score,
    correctCount,
    totalQuestions,
    masteryStatus,
    attempts: 1,
    weakAreas: score < 80 ? [`Tricky points in ${params.topic}`] : [],
    strongAreas: score >= 60 ? [`Consistent effort in ${params.topic}`] : [],
    completedAt: new Date().toISOString(),
    teacherFeedback: score >= 80 ? 'Splendid mastery!' : 'Good effort, let us review again!',
    actionRecommendation: score >= 80 ? 'Proceed to next week topic.' : 'Repeat practice with visual aid.',
  };

  await fbSaveResult(result);
  return { result, progress, starsEarned };
}

export async function recordLessonProgress(progressData: Partial<PupilProgress>): Promise<PupilProgress> {
  const score = progressData.score || 0;
  let masteryStatus: PupilProgress['masteryStatus'] = 'DEVELOPING';
  if (score >= 80) masteryStatus = 'MASTERED';
  else if (score >= 70) masteryStatus = 'DEVELOPING';
  else if (score >= 50) masteryStatus = 'NEEDS_SUPPORT';
  else masteryStatus = 'INTERVENTION_REQUIRED';

  const record: PupilProgress = {
    id: progressData.id || `prog_${Date.now()}`,
    pupilId: progressData.pupilId || 'pupil_daniel',
    parentId: progressData.parentId || 'parent_1',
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
      progressData.actionRecommendation ||
      (masteryStatus === 'MASTERED'
        ? 'Mastered! Move forward to next week.'
        : 'Repeat practice with visual aids.'),
  };

  try {
    const res = await fetch('/api/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
    });
    if (res.ok) {
      return await res.json();
    }
  } catch (e) {
    console.warn('Offline progress saving fallback', e);
  }

  const all = await fetchPupilProgress();
  const updated = [...all.filter((p) => !(p.pupilId === record.pupilId && p.lessonId === record.lessonId)), record];
  localStorage.setItem(LOCAL_STORAGE_KEY_PROGRESS, JSON.stringify(updated));
  return record;
}

// -------------------------------------------------------------
// AI TEACHER ENGINE (GEMINI API)
// -------------------------------------------------------------

export async function askAITeacher(params: {
  teacherId: string;
  pupilName: string;
  topic: string;
  phaseTitle: string;
  childQuestion?: string;
  classLevel?: string;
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
