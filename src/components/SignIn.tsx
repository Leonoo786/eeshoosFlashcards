'use client';

import { useAuth } from '@/firebase';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Logo } from './icons';

export function SignIn() {
  const auth = useAuth();

  const handleGoogleSignIn = async () => {
    if (auth) {
      const provider = new GoogleAuthProvider();
      try {
        await signInWithPopup(auth, provider);
      } catch (error) {
        console.error('Error signing in with Google', error);
      }
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
           <div className="flex justify-center mb-4">
             <Logo className="w-16 h-16 text-primary" />
           </div>
          <CardTitle className="text-2xl">Welcome to StudyAI</CardTitle>
          <CardDescription>
            Sign in to generate and save your study materials.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full" onClick={handleGoogleSignIn}>
            <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 381.5 512 244 512 109.8 512 0 402.2 0 256S109.8 0 244 0c73.2 0 136 28.7 182.4 75.2L376.6 128H244v96h143.2c-12.9 69.9-70.2 121.6-143.2 121.6-84.5 0-153.2-68.6-153.2-153.2s68.6-153.2 153.2-153.2c47.7 0 88.5 19.3 118.8 48.1l53.8-53.8C389.2 38.3 323.8 0 244 0z"></path></svg>
            Sign in with Google
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
