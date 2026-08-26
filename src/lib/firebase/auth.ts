import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser,
} from 'firebase/auth';
import { auth } from './config';

export async function loginParentFirebase(email: string, pass: string) {
  return signInWithEmailAndPassword(auth, email, pass);
}

export async function registerParentFirebase(email: string, pass: string) {
  return createUserWithEmailAndPassword(auth, email, pass);
}

export async function logoutFirebase() {
  return signOut(auth);
}

export function subscribeToAuth(callback: (user: FirebaseUser | null) => void) {
  return onAuthStateChanged(auth, callback);
}
