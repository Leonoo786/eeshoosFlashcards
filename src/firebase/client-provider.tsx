'use client';
import { initializeFirebase, useFirebase } from '@/firebase';
import { FirebaseProvider, FirebaseProviderProps } from '@/firebase/provider';
import { useEffect, useState } from 'react';

export function FirebaseClientProvider({ children }: { children: React.ReactNode }) {
  const [firebaseServices, setFirebaseServices] = useState<FirebaseProviderProps | null>(null);

  useEffect(() => {
    const services = initializeFirebase();
    setFirebaseServices(services);
  }, []);

  if (!firebaseServices) {
    // You can return a loading spinner or null here
    return null;
  }

  return <FirebaseProvider {...firebaseServices}>{children}</FirebaseProvider>;
}
