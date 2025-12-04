import { initializeApp, getApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import { firebaseConfig } from './config';

let firebaseApp: FirebaseApp;
let auth: Auth;
let firestore: Firestore;

function initializeFirebase() {
  if (typeof window !== 'undefined') {
    if (!getApps().length) {
      firebaseApp = initializeApp(firebaseConfig);
      auth = getAuth(firebaseApp);
      firestore = getFirestore(firebaseApp);
    } else {
      firebaseApp = getApp();
      auth = getAuth(firebaseApp);
      firestore = getFirestore(firebaseApp);
    }
  }
  return { firebaseApp, auth, firestore, areServicesAvailable: true };
}

// These are now placeholders and will not provide a real user.
const useUser = () => ({ user: null, loading: false, error: undefined });
const useFirestore = (): Firestore | null => {
    // initializeFirebase();
    return null;
};
const useAuth = (): Auth | null => {
    // initializeFirebase();
    return null;
}


export {
  initializeFirebase,
  useUser,
  useFirestore,
  useAuth,
};
