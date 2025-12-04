
'use client';

import { Button } from '@/components/ui/button';
import { Logo } from '@/components/icons';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center p-4 sm:p-6 md:p-8 text-center bg-background">
      <Card className="max-w-2xl w-full shadow-2xl">
        <CardHeader className="items-center">
          <Logo className="w-20 h-20 text-primary" />
          <CardTitle className="text-4xl font-bold tracking-tight mt-4">
            Welcome to StudyAI
          </CardTitle>
          <CardDescription className="text-lg text-muted-foreground mt-2">
            The smartest way to study. Upload your documents and instantly
            generate flashcards and quizzes.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Link href="/history" passHref>
            <Button size="lg" className="text-lg">
              Get Started
            </Button>
          </Link>
          <p className="text-xs text-muted-foreground mt-4">
            Begin by generating your first set of study materials.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
