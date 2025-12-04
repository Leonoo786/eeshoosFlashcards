'use client';

import { createContext, useContext } from 'react';
import type { FirebaseServices } from '.';

// Create a context to hold the Firebase services.
// This will be used by the hooks to get the services.
const FirebaseContext = createContext<FirebaseServices | null>(null);

// This provider is used to make the Firebase services available to the
// rest of the app. It should be used to wrap the app in the root layout.
export function FirebaseProvider({
  children,
  ...services
}: React.PropsWithChildren<FirebaseServices>) {
  return (
    <FirebaseContext.Provider value={services}>
      {children}
    </FirebaseContext.Provider>
  );
}

// These hooks are used to get the Firebase services in components.
export const useFirebase = () => useContext(FirebaseContext);
export const useFirebaseApp = () => useFirebase()?.app;
export const useAuth = () => useFirebase()?.auth;
export const useFirestore = () => useFirebase()?.firestore;
