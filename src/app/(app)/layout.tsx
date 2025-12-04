'use client';

import { FirebaseClientProvider } from '@/firebase/client-provider';

export default function AppGroupLayout({ children }: { children: React.ReactNode }) {
  return (
      <FirebaseClientProvider>
        {children}
      </FirebaseClientProvider>
  );
}
