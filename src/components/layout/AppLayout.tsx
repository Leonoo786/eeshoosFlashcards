'use client';

import { useFirebase } from '@/firebase';
import { Loader2 } from 'lucide-react';
import { SignIn } from '../SignIn';
import { Header } from './Header';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useFirebase();

  if (isUserLoading) {
    return (
      <div className="flex h-screen flex-col items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="mt-4 text-muted-foreground">Loading application...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center p-4">
          <SignIn />
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      {children}
    </div>
  );
}
