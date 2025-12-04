import { getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import { Auth, getAuth } from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';

import { firebaseConfig } from './config';

export type FirebaseServices = {
  app: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
};

// This function is used to initialize Firebase and get the services.
// It's safe to call this multiple times, as it will only initialize
// the app once.
export function initializeFirebase(): FirebaseServices {
  const app =
    getApps().length > 0
      ? getApps()[0]
      : initializeApp(firebaseConfig, 'firebase-studio-app');

  return {
    app,
    auth: getAuth(app),
    firestore: getFirestore(app),
  };
}

export * from './provider';
