'use client';

import { useFirebase } from '@/firebase';
import { Loader2 } from 'lucide-react';
import { Header } from './Header';
import { useEffect, useState } from 'react';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { auth, user, isUserLoading } = useFirebase();
  const [background, setBackground] = useState({ type: 'none', value: '' });

  useEffect(() => {
    if (!isUserLoading && !user && auth) {
      initiateAnonymousSignIn(auth);
    }
  }, [isUserLoading, user, auth]);


  useEffect(() => {
    const storedBg = localStorage.getItem('custom-background');
    if (storedBg) {
      try {
        setBackground(JSON.parse(storedBg));
      } catch (e) {
        console.error('Failed to parse background from localStorage', e);
      }
    }

    const handleStorageChange = () => {
      const updatedBg = localStorage.getItem('custom-background');
      if (updatedBg) {
        try {
          setBackground(JSON.parse(updatedBg));
        } catch (e) {
          console.error('Failed to parse updated background', e);
        }
      } else {
        setBackground({ type: 'none', value: '' });
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const backgroundStyle = {
    ...(background.type === 'color' && { backgroundColor: background.value }),
    ...(background.type === 'image' && { backgroundImage: `url(${background.value})` }),
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
  };

  if (isUserLoading) {
    return (
      <div className="flex h-screen flex-col items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="mt-4 text-muted-foreground">Loading application...</p>
      </div>
    );
  }

  return (
    <div
      id="custom-bg-wrapper"
      style={backgroundStyle}
      className="bg-background min-h-screen transition-all duration-300"
    >
      <div className="flex min-h-screen flex-col bg-background/80 backdrop-blur-sm">
        <Header />
        {children}
      </div>
    </div>
  );
}
