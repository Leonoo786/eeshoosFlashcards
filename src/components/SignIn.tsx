'use client';

import { GoogleAuthProvider, signInWithRedirect } from 'firebase/auth';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { useFirebase } from '@/firebase';

export function SignIn() {
  const { auth } = useFirebase();

  const handleSignIn = () => {
    if (auth) {
      const provider = new GoogleAuthProvider();
      signInWithRedirect(auth, provider);
    }
  };

  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">Welcome to StudyAI</CardTitle>
        <CardDescription>
          Sign in to save your study materials and track your progress.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button className="w-full" onClick={handleSignIn}>
          <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
            <path fill="currentColor" d="M488 261.8C488 403.3 381.5 512 244 512 110.3 512 0 401.7 0 259.2 0 120.2 105.3 8.4 241.3 8.4c66.3 0 115.9 25.4 150.9 57.5l-64.4 62.1c-33.3-31.5-76.9-53.2-123.6-53.2-93.5 0-170.6 74.8-170.6 166.7s77.1 166.7 170.6 166.7c106.8 0 144.3-79.6 149-120.3H244V261.8h244z"></path>
          </svg>
          Sign in with Google
        </Button>
      </CardContent>
    </Card>
  );
}
