import { createClient, SupabaseClient, User as SupabaseUser, Session } from '@supabase/supabase-js';
import { Pupil, PupilProgress, Lesson, ParentProfile, AssessmentResult, User } from '../types';

// Lazy initialized Supabase client
let supabaseClient: SupabaseClient | null = null;

export function getSupabaseUrl(): string | undefined {
  return (
    (typeof import.meta !== 'undefined' && import.meta.env?.NEXT_PUBLIC_SUPABASE_URL) ||
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_URL) ||
    (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_SUPABASE_URL) ||
    (typeof process !== 'undefined' && process.env?.VITE_SUPABASE_URL) ||
    (typeof process !== 'undefined' && process.env?.SUPABASE_URL) ||
    undefined
  );
}

export function getSupabaseKey(): string | undefined {
  return (
    (typeof import.meta !== 'undefined' && import.meta.env?.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) ||
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY) ||
    (typeof import.meta !== 'undefined' && import.meta.env?.NEXT_PUBLIC_SUPABASE_ANON_KEY) ||
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_ANON_KEY) ||
    (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) ||
    (typeof process !== 'undefined' && process.env?.VITE_SUPABASE_ANON_KEY) ||
    (typeof process !== 'undefined' && process.env?.SUPABASE_ANON_KEY) ||
    (typeof process !== 'undefined' && process.env?.SUPABASE_KEY) ||
    undefined
  );
}

export function isSupabaseConfigured(): boolean {
  const url = getSupabaseUrl();
  const key = getSupabaseKey();
  return Boolean(url && key && url.startsWith('http'));
}

export function getSupabase(): SupabaseClient | null {
  if (supabaseClient) {
    return supabaseClient;
  }

  const url = getSupabaseUrl();
  const key = getSupabaseKey();

  if (!url || !key) {
    return null;
  }

  try {
    supabaseClient = createClient(url, key, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
    return supabaseClient;
  } catch (err) {
    console.warn('Failed to initialize Supabase client:', err);
    return null;
  }
}

// -------------------------------------------------------------
// 1. SUPABASE AUTHENTICATION FOR PARENTS
// -------------------------------------------------------------

export async function registerParentWithSupabase(params: {
  email: string;
  password: string;
  fullName: string;
  phoneNumber?: string;
  stateOfResidence?: string;
}): Promise<{ user: User; parent: ParentProfile }> {
  const client = getSupabase();
  let uid = `parent_${Date.now()}`;
  let userEmail = params.email;

  if (client) {
    try {
      const { data, error } = await client.auth.signUp({
        email: params.email,
        password: params.password,
        options: {
          data: {
            full_name: params.fullName,
            phone_number: params.phoneNumber || '',
            state_of_residence: params.stateOfResidence || 'Lagos',
            role: 'parent',
          },
        },
      });

      if (error) {
        // If user already exists, attempt login
        if (error.message.toLowerCase().includes('already registered')) {
          const loginRes = await client.auth.signInWithPassword({
            email: params.email,
            password: params.password,
          });
          if (loginRes.data?.user) {
            uid = loginRes.data.user.id;
            userEmail = loginRes.data.user.email || params.email;
          }
        } else {
          console.warn('Supabase auth sign up notice:', error.message);
        }
      } else if (data?.user) {
        uid = data.user.id;
        userEmail = data.user.email || params.email;
      }
    } catch (e) {
      console.warn('Supabase auth exception:', e);
    }
  }

  const parentProfile: ParentProfile = {
    id: uid,
    email: userEmail,
    fullName: params.fullName,
    phoneNumber: params.phoneNumber || '',
    stateOfResidence: params.stateOfResidence || 'Lagos',
    childrenCount: 0,
    childrenIds: [],
    preferredLanguage: 'English / Nigerian English',
    whatsappReportsEnabled: true,
    subscriptionTier: 'free_trial',
    createdAt: new Date().toISOString(),
  };

  const appUser: User = {
    id: uid,
    name: params.fullName,
    email: userEmail,
    phone: params.phoneNumber,
    role: 'parent',
    parentProfile,
  };

  // Sync to Supabase `parents` table
  if (client) {
    try {
      await client.from('parents').upsert({
        id: uid,
        email: userEmail,
        full_name: params.fullName,
        phone_number: params.phoneNumber || '',
        state_of_residence: params.stateOfResidence || 'Lagos',
        children_count: 0,
        children_ids: [],
        preferred_language: 'English / Nigerian English',
        whatsapp_reports_enabled: true,
        subscription_tier: 'free_trial',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });
    } catch (dbErr) {
      console.warn('Supabase parents table upsert notice:', dbErr);
    }
  }

  // Local storage cache
  localStorage.setItem('flh_current_user', JSON.stringify(appUser));
  localStorage.setItem(`flh_parent_${uid}`, JSON.stringify(parentProfile));

  return { user: appUser, parent: parentProfile };
}

export async function loginParentWithSupabase(
  email: string,
  password: string
): Promise<{ user: User; parent: ParentProfile }> {
  const client = getSupabase();
  let uid = 'parent_1';
  let emailAddr = email;
  let displayName = 'Nigerian Parent';

  if (client) {
    try {
      const { data, error } = await client.auth.signInWithPassword({
        email,
        password,
      });

      if (!error && data?.user) {
        uid = data.user.id;
        emailAddr = data.user.email || email;
        displayName = data.user.user_metadata?.full_name || displayName;
      }
    } catch (e) {
      console.warn('Supabase signInWithPassword notice:', e);
    }
  }

  let parentProfile: ParentProfile = {
    id: uid,
    email: emailAddr,
    fullName: displayName,
    childrenCount: 2,
    childrenIds: ['pupil_daniel', 'pupil_chiamaka'],
    stateOfResidence: 'Lagos',
    subscriptionTier: 'standard_monthly',
    createdAt: new Date().toISOString(),
  };

  // Try to load full profile from Supabase `parents` table
  if (client) {
    try {
      const { data: dbParent, error } = await client
        .from('parents')
        .select('*')
        .eq('id', uid)
        .single();

      if (!error && dbParent) {
        parentProfile = {
          id: dbParent.id,
          email: dbParent.email || emailAddr,
          fullName: dbParent.full_name || displayName,
          phoneNumber: dbParent.phone_number || '',
          stateOfResidence: dbParent.state_of_residence || 'Lagos',
          childrenCount: dbParent.children_count || 0,
          childrenIds: dbParent.children_ids || [],
          preferredLanguage: dbParent.preferred_language || 'English / Nigerian English',
          whatsappReportsEnabled: dbParent.whatsapp_reports_enabled ?? true,
          subscriptionTier: dbParent.subscription_tier || 'standard_monthly',
          createdAt: dbParent.created_at || new Date().toISOString(),
        };
      }
    } catch (err) {
      console.warn('Supabase fetch parent record notice:', err);
    }
  }

  const appUser: User = {
    id: uid,
    name: parentProfile.fullName,
    email: emailAddr,
    phone: parentProfile.phoneNumber,
    role: 'parent',
    parentProfile,
  };

  localStorage.setItem('flh_current_user', JSON.stringify(appUser));
  return { user: appUser, parent: parentProfile };
}

export async function logoutSupabaseUser(): Promise<void> {
  const client = getSupabase();
  if (client) {
    try {
      await client.auth.signOut();
    } catch (e) {
      console.warn('Supabase signOut notice:', e);
    }
  }
  localStorage.removeItem('flh_current_user');
}

export function subscribeToSupabaseAuth(
  callback: (session: Session | null, user: SupabaseUser | null) => void
) {
  const client = getSupabase();
  if (!client) return { unsubscribe: () => {} };

  const {
    data: { subscription },
  } = client.auth.onAuthStateChange((_event, session) => {
    callback(session, session?.user || null);
  });

  return subscription;
}

// -------------------------------------------------------------
// 2. PUPILS (CHILDREN) SUPABASE MANAGEMENT
// -------------------------------------------------------------

export async function getPupilsFromSupabase(parentId: string): Promise<Pupil[]> {
  const client = getSupabase();
  if (client) {
    try {
      let query = client.from('pupils').select('*');
      if (parentId) {
        query = query.eq('parent_id', parentId);
      }
      const { data, error } = await query;
      if (!error && data && data.length > 0) {
        const mappedPupils: Pupil[] = data.map((d: any) => ({
          id: d.id,
          parentId: d.parent_id || parentId,
          name: d.name,
          age: Number(d.age) || 6,
          classLevel: d.class_level || 'Primary 1',
          learningLevel: d.learning_level || 'Needs Extra Support',
          selectedTeacherId: d.selected_teacher_id || 'teacher_amaka',
          voicePattern: d.voice_pattern || 'nigerian',
          avatarSeed: d.avatar_seed || d.name.toLowerCase().replace(/\s+/g, '_'),
          starsCount: Number(d.stars_count) || 5,
          completedLessonsCount: Number(d.completed_lessons_count) || 0,
          learningPace: d.learning_pace || 'patient_slow',
          createdAt: d.created_at || new Date().toISOString(),
        }));
        localStorage.setItem('flh_pupils_v1', JSON.stringify(mappedPupils));
        return mappedPupils;
      }
    } catch (e) {
      console.warn('Supabase fetch pupils query notice:', e);
    }
  }

  // Local storage fallback
  const cached = localStorage.getItem('flh_pupils_v1');
  if (cached) {
    const list: Pupil[] = JSON.parse(cached);
    return list.filter((p) => !parentId || p.parentId === parentId || p.parentId === 'parent_1');
  }
  return [];
}

export async function addPupilToSupabase(pupil: Pupil): Promise<Pupil> {
  const client = getSupabase();
  if (client) {
    try {
      await client.from('pupils').upsert({
        id: pupil.id,
        parent_id: pupil.parentId,
        name: pupil.name,
        age: pupil.age,
        class_level: pupil.classLevel,
        learning_level: pupil.learningLevel,
        selected_teacher_id: pupil.selectedTeacherId,
        voice_pattern: pupil.voicePattern || 'nigerian',
        avatar_seed: pupil.avatarSeed,
        stars_count: pupil.starsCount,
        completed_lessons_count: pupil.completedLessonsCount,
        learning_pace: pupil.learningPace,
        created_at: pupil.createdAt || new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });
    } catch (e) {
      console.warn('Supabase add pupil notice:', e);
    }
  }

  // Local storage sync
  const cached = localStorage.getItem('flh_pupils_v1');
  const list: Pupil[] = cached ? JSON.parse(cached) : [];
  const updated = [pupil, ...list.filter((p) => p.id !== pupil.id)];
  localStorage.setItem('flh_pupils_v1', JSON.stringify(updated));

  return pupil;
}

// -------------------------------------------------------------
// 3. PROGRESS & ASSESSMENT RESULTS SUPABASE SYNC
// -------------------------------------------------------------

export async function saveAssessmentResultToSupabase(
  result: AssessmentResult
): Promise<AssessmentResult> {
  const client = getSupabase();
  if (client) {
    try {
      await client.from('assessment_results').upsert({
        id: result.id,
        pupil_id: result.pupilId,
        parent_id: result.parentId || 'parent_1',
        lesson_id: result.lessonId,
        subject: result.subject,
        topic: result.topic,
        score: result.score,
        correct_count: result.correctCount,
        total_questions: result.totalQuestions,
        mastery_status: result.masteryStatus,
        time_spent_seconds: result.timeSpentSeconds,
        answers: result.answers,
        completed_at: result.completedAt || new Date().toISOString(),
      });

      // Upsert pupil progress table
      const progressId = `prog_${result.pupilId}_${result.lessonId}`;
      await client.from('pupil_progress').upsert({
        id: progressId,
        pupil_id: result.pupilId,
        parent_id: result.parentId || 'parent_1',
        lesson_id: result.lessonId,
        subject: result.subject,
        topic: result.topic,
        score: result.score,
        correct_count: result.correctCount,
        total_questions: result.totalQuestions,
        mastery_status: result.masteryStatus,
        completed_at: result.completedAt || new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });
    } catch (e) {
      console.warn('Supabase save assessment result notice:', e);
    }
  }

  // Local storage sync
  const cached = localStorage.getItem('flh_results_v1');
  const results: AssessmentResult[] = cached ? JSON.parse(cached) : [];
  localStorage.setItem('flh_results_v1', JSON.stringify([result, ...results]));

  return result;
}

export async function getPupilProgressFromSupabase(
  pupilId?: string
): Promise<PupilProgress[]> {
  const client = getSupabase();
  if (client) {
    try {
      let query = client.from('pupil_progress').select('*');
      if (pupilId) {
        query = query.eq('pupil_id', pupilId);
      }
      const { data, error } = await query;
      if (!error && data && data.length > 0) {
        const mapped: PupilProgress[] = data.map((d: any) => ({
          id: d.id,
          pupilId: d.pupil_id,
          parentId: d.parent_id || 'parent_1',
          lessonId: d.lesson_id,
          subject: d.subject,
          topic: d.topic,
          week: Number(d.week) || 1,
          classLevel: d.class_level || 'Primary 1',
          score: Number(d.score) || 0,
          correctCount: Number(d.correct_count) || 0,
          totalQuestions: Number(d.total_questions) || 5,
          masteryStatus: d.mastery_status || 'DEVELOPING',
          attempts: Number(d.attempts) || 1,
          weakAreas: d.weak_areas || [],
          strongAreas: d.strong_areas || [],
          completedAt: d.completed_at || new Date().toISOString(),
          teacherFeedback: d.teacher_feedback || 'Well done!',
          actionRecommendation: d.action_recommendation || 'Keep practicing.',
        }));
        return mapped;
      }
    } catch (e) {
      console.warn('Supabase get progress notice:', e);
    }
  }

  const cached = localStorage.getItem('flh_progress_v1');
  return cached ? JSON.parse(cached) : [];
}

/**
 * SQL Schema definition that users can run in their Supabase SQL editor.
 */
export const SUPABASE_SQL_SCHEMA = `
-- Brightly Home Lesson: Supabase PostgreSQL Schema

-- 1. Parents Table
CREATE TABLE IF NOT EXISTS parents (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT NOT NULL,
  phone_number TEXT,
  state_of_residence TEXT DEFAULT 'Lagos',
  children_count INTEGER DEFAULT 0,
  children_ids JSONB DEFAULT '[]'::jsonb,
  preferred_language TEXT DEFAULT 'English / Nigerian English',
  whatsapp_reports_enabled BOOLEAN DEFAULT true,
  subscription_tier TEXT DEFAULT 'free_trial',
  subscription_expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Pupils (Children) Table
CREATE TABLE IF NOT EXISTS pupils (
  id TEXT PRIMARY KEY,
  parent_id TEXT REFERENCES parents(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  age INTEGER DEFAULT 6,
  class_level TEXT DEFAULT 'Primary 1',
  learning_level TEXT DEFAULT 'Needs Extra Support',
  selected_teacher_id TEXT DEFAULT 'teacher_amaka',
  voice_pattern TEXT DEFAULT 'nigerian',
  avatar_seed TEXT,
  stars_count INTEGER DEFAULT 5,
  completed_lessons_count INTEGER DEFAULT 0,
  learning_pace TEXT DEFAULT 'patient_slow',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Pupil Progress Table
CREATE TABLE IF NOT EXISTS pupil_progress (
  id TEXT PRIMARY KEY,
  pupil_id TEXT REFERENCES pupils(id) ON DELETE CASCADE,
  parent_id TEXT,
  lesson_id TEXT NOT NULL,
  subject TEXT NOT NULL,
  topic TEXT NOT NULL,
  week INTEGER DEFAULT 1,
  class_level TEXT DEFAULT 'Primary 1',
  score INTEGER DEFAULT 0,
  correct_count INTEGER DEFAULT 0,
  total_questions INTEGER DEFAULT 5,
  mastery_status TEXT DEFAULT 'DEVELOPING',
  attempts INTEGER DEFAULT 1,
  weak_areas JSONB DEFAULT '[]'::jsonb,
  strong_areas JSONB DEFAULT '[]'::jsonb,
  teacher_feedback TEXT,
  action_recommendation TEXT,
  completed_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Assessment Results Table
CREATE TABLE IF NOT EXISTS assessment_results (
  id TEXT PRIMARY KEY,
  pupil_id TEXT REFERENCES pupils(id) ON DELETE CASCADE,
  parent_id TEXT,
  lesson_id TEXT NOT NULL,
  subject TEXT NOT NULL,
  topic TEXT NOT NULL,
  score INTEGER DEFAULT 0,
  correct_count INTEGER DEFAULT 0,
  total_questions INTEGER DEFAULT 5,
  mastery_status TEXT DEFAULT 'DEVELOPING',
  time_spent_seconds INTEGER DEFAULT 120,
  answers JSONB DEFAULT '[]'::jsonb,
  completed_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Paystack Transactions Table
CREATE TABLE IF NOT EXISTS paystack_transactions (
  id TEXT PRIMARY KEY,
  reference TEXT UNIQUE NOT NULL,
  parent_id TEXT,
  parent_email TEXT NOT NULL,
  parent_name TEXT,
  pupil_name TEXT,
  pupil_class TEXT,
  amount_ngn NUMERIC NOT NULL,
  amount_kobo NUMERIC NOT NULL,
  plan_id TEXT NOT NULL,
  plan_name TEXT NOT NULL,
  status TEXT DEFAULT 'pending',
  channel TEXT DEFAULT 'card',
  currency TEXT DEFAULT 'NGN',
  receipt_number TEXT,
  gateway_response TEXT,
  paid_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Row Level Security (RLS) policies
ALTER TABLE parents ENABLE ROW LEVEL SECURITY;
ALTER TABLE pupils ENABLE ROW LEVEL SECURITY;
ALTER TABLE pupil_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE assessment_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE paystack_transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read-write for demo applet" ON parents FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public read-write for pupils" ON pupils FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public read-write for progress" ON pupil_progress FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public read-write for results" ON assessment_results FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public read-write for transactions" ON paystack_transactions FOR ALL USING (true) WITH CHECK (true);
`;
