import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  User as FirebaseUser,
  Auth,
} from 'firebase/auth';
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  setDoc,
  getDocs,
  query,
  where,
  orderBy,
  updateDoc,
  deleteDoc,
  Firestore,
  serverTimestamp,
} from 'firebase/firestore';
import { Pupil, PupilProgress, Lesson, ParentProfile, AssessmentResult, User } from '../types';
import firebaseConfigJson from '../../firebase-applet-config.json';

// Initialize Firebase App
let firebaseApp: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

export function getFirebaseApp(): FirebaseApp | null {
  if (firebaseApp) return firebaseApp;
  try {
    const config = {
      projectId: firebaseConfigJson.projectId || process.env.VITE_FIREBASE_PROJECT_ID,
      appId: firebaseConfigJson.appId || process.env.VITE_FIREBASE_APP_ID,
      apiKey: firebaseConfigJson.apiKey || process.env.VITE_FIREBASE_API_KEY,
      authDomain: firebaseConfigJson.authDomain || `${firebaseConfigJson.projectId}.firebaseapp.com`,
      firestoreDatabaseId: firebaseConfigJson.firestoreDatabaseId,
      storageBucket: firebaseConfigJson.storageBucket || `${firebaseConfigJson.projectId}.firebasestorage.app`,
      messagingSenderId: firebaseConfigJson.messagingSenderId,
    };

    if (config.apiKey && config.projectId) {
      if (!getApps().length) {
        firebaseApp = initializeApp(config);
      } else {
        firebaseApp = getApp();
      }
      return firebaseApp;
    }
  } catch (err) {
    console.warn('Firebase initialization notice:', err);
  }
  return null;
}

export function getFirebaseAuth(): Auth | null {
  if (auth) return auth;
  const app = getFirebaseApp();
  if (app) {
    auth = getAuth(app);
    return auth;
  }
  return null;
}

export function getFirebaseDb(): Firestore | null {
  if (db) return db;
  const app = getFirebaseApp();
  if (app) {
    const databaseId = firebaseConfigJson.firestoreDatabaseId;
    db = databaseId && databaseId !== '(default)' ? getFirestore(app, databaseId) : getFirestore(app);
    return db;
  }
  return null;
}

// -------------------------------------------------------------
// AUTHENTICATION SERVICES
// -------------------------------------------------------------

export async function registerParentAccount(params: {
  email: string;
  password: string;
  fullName: string;
  phoneNumber?: string;
  stateOfResidence?: string;
}): Promise<{ user: User; parent: ParentProfile }> {
  const firebaseAuth = getFirebaseAuth();
  const firestore = getFirebaseDb();

  let uid = `parent_${Date.now()}`;
  let userEmail = params.email;

  if (firebaseAuth) {
    try {
      const userCredential = await createUserWithEmailAndPassword(firebaseAuth, params.email, params.password);
      uid = userCredential.user.uid;
      userEmail = userCredential.user.email || params.email;
    } catch (err: any) {
      console.warn('Firebase Auth signup warning (falling back to structured record):', err.message);
      // If user already exists, try signing in
      if (err.code === 'auth/email-already-in-use') {
        const cred = await signInWithEmailAndPassword(firebaseAuth, params.email, params.password);
        uid = cred.user.uid;
      }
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

  // Save to Firestore
  if (firestore) {
    try {
      await setDoc(doc(firestore, 'users', uid), {
        id: uid,
        email: userEmail,
        name: params.fullName,
        phone: params.phoneNumber || '',
        role: 'parent',
        state: params.stateOfResidence || 'Lagos',
        createdAt: serverTimestamp(),
      });

      await setDoc(doc(firestore, 'parents', uid), {
        ...parentProfile,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      console.warn('Firestore parent profile save notice:', err);
    }
  }

  // Local storage persistence
  localStorage.setItem('flh_current_user', JSON.stringify(appUser));
  localStorage.setItem(`flh_parent_${uid}`, JSON.stringify(parentProfile));

  return { user: appUser, parent: parentProfile };
}

export async function loginParentAccount(email: string, password: string): Promise<{ user: User; parent: ParentProfile }> {
  const firebaseAuth = getFirebaseAuth();
  const firestore = getFirebaseDb();

  let uid = 'parent_1';
  let emailAddr = email;
  let displayName = 'Nigerian Parent';

  if (firebaseAuth) {
    try {
      const cred = await signInWithEmailAndPassword(firebaseAuth, email, password);
      uid = cred.user.uid;
      emailAddr = cred.user.email || email;
      displayName = cred.user.displayName || displayName;
    } catch (err: any) {
      console.warn('Firebase login attempt:', err.message);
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

  if (firestore) {
    try {
      const parentDoc = await getDoc(doc(firestore, 'parents', uid));
      if (parentDoc.exists()) {
        parentProfile = parentDoc.data() as ParentProfile;
      }
    } catch (e) {
      console.warn('Firestore parent load notice:', e);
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

export async function logoutUser(): Promise<void> {
  const firebaseAuth = getFirebaseAuth();
  if (firebaseAuth) {
    try {
      await signOut(firebaseAuth);
    } catch (e) {
      console.warn('Sign out notice:', e);
    }
  }
  localStorage.removeItem('flh_current_user');
}

// -------------------------------------------------------------
// PUPILS (CHILDREN) FIRESTORE MANAGEMENT
// -------------------------------------------------------------

export async function getPupilsByParentId(parentId: string): Promise<Pupil[]> {
  const firestore = getFirebaseDb();
  if (firestore) {
    try {
      const q = query(collection(firestore, 'pupils'), where('parentId', '==', parentId));
      const snapshot = await getDocs(q);
      if (!snapshot.empty) {
        const pupils: Pupil[] = [];
        snapshot.forEach((d) => pupils.push(d.data() as Pupil));
        return pupils;
      }
    } catch (e) {
      console.warn('Firestore fetch pupils query notice:', e);
    }
  }

  // Fallback to local storage
  const cached = localStorage.getItem('flh_pupils_v1');
  if (cached) {
    const list: Pupil[] = JSON.parse(cached);
    return list.filter((p) => !parentId || p.parentId === parentId || p.parentId === 'parent_1');
  }
  return [];
}

export async function addPupilToFirestore(pupil: Pupil): Promise<Pupil> {
  const firestore = getFirebaseDb();
  if (firestore) {
    try {
      await setDoc(doc(firestore, 'pupils', pupil.id), {
        ...pupil,
        updatedAt: serverTimestamp(),
      });

      // Update parent children list
      const parentRef = doc(firestore, 'parents', pupil.parentId);
      const parentDoc = await getDoc(parentRef);
      if (parentDoc.exists()) {
        const currentData = parentDoc.data() as ParentProfile;
        const updatedIds = Array.from(new Set([...(currentData.childrenIds || []), pupil.id]));
        await updateDoc(parentRef, {
          childrenIds: updatedIds,
          childrenCount: updatedIds.length,
        });
      }
    } catch (e) {
      console.warn('Firestore add pupil notice:', e);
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
// PROGRESS & ASSESSMENT RESULT SUBMISSIONS
// -------------------------------------------------------------

export async function saveAssessmentResultToFirestore(result: AssessmentResult): Promise<AssessmentResult> {
  const firestore = getFirebaseDb();
  if (firestore) {
    try {
      await setDoc(doc(firestore, 'results', result.id), {
        ...result,
        createdAt: serverTimestamp(),
      });

      // Update pupil progress record
      const progressId = `prog_${result.pupilId}_${result.lessonId}`;
      await setDoc(
        doc(firestore, 'progress', progressId),
        {
          id: progressId,
          pupilId: result.pupilId,
          parentId: result.parentId || 'parent_1',
          lessonId: result.lessonId,
          subject: result.subject,
          topic: result.topic,
          score: result.score,
          correctCount: result.correctCount,
          totalQuestions: result.totalQuestions,
          masteryStatus: result.masteryStatus,
          completedAt: result.completedAt,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    } catch (e) {
      console.warn('Firestore save assessment result notice:', e);
    }
  }

  // Local storage sync
  const cached = localStorage.getItem('flh_results_v1');
  const results: AssessmentResult[] = cached ? JSON.parse(cached) : [];
  localStorage.setItem('flh_results_v1', JSON.stringify([result, ...results]));

  return result;
}
