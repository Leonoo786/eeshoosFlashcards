'use client';

import { FirebaseProvider, initializeFirebase } from '.';

// This provider is used to wrap the app and ensure that Firebase is
// initialized only on the client.
export function FirebaseClientProvider({ children }: { children: React.ReactNode }) {
  const firebase = initializeFirebase();
  return <FirebaseProvider {...firebase}>{children}</FirebaseProvider>;
}
