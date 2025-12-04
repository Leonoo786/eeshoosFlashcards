'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FlashcardCarousel } from '@/components/FlashcardCarousel';
import { QuizView } from '@/components/QuizView';
import { QuizResult } from '@/components/QuizResult';
import { Loader2, AlertTriangle, ArrowLeft } from 'lucide-react';
import { DocumentData, UserAnswer } from '@/lib/types';
import { format } from 'date-fns';
import Link from 'next/link';

export default function ResultsPage() {
  const [document, setDocument] = useState<DocumentData | null>(null);
  const [loading, setLoading] = useState(true);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[] | null>(null);
  const router = useRouter();

  useEffect(() => {
    const storedData = sessionStorage.getItem('studyMaterials');
    if (storedData) {
      setDocument(JSON.parse(storedData));
    }
    setLoading(false);
  }, []);

  const handleQuizFinish = (answers: UserAnswer[]) => {
    setUserAnswers(answers);
  };

  const handleQuizRestart = () => {
    setUserAnswers(null);
  };

  if (loading) {
    return (
      <div className="flex h-screen flex-col items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="mt-4 text-muted-foreground">Loading study materials...</p>
      </div>
    );
  }

  if (!document) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4 text-center">
        <AlertTriangle className="h-12 w-12 text-destructive" />
        <h1 className="text-2xl font-semibold">No Study Materials Found</h1>
        <p className="text-muted-foreground max-w-md">
          It looks like there are no study materials to display. Please go back
          and generate a new set.
        </p>
        <Button asChild variant="outline">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" /> Go Back to Upload
          </Link>
        </Button>
      </div>
    );
  }
  
  const formattedDate = format(new Date(document.uploadDate), "MMMM d, yyyy 'at' h:mm a");

  return (
    <div className="container mx-auto max-w-4xl py-8 px-4 sm:px-6 lg:px-8">
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-3xl break-all">{document.filename}</CardTitle>
          <CardDescription>
            Generated on {formattedDate}
          </CardDescription>
        </CardHeader>
      </Card>

      <Tabs defaultValue="flashcards" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="flashcards">Flashcards</TabsTrigger>
          <TabsTrigger value="quiz">Quiz</TabsTrigger>
        </TabsList>
        <TabsContent value="flashcards" className="mt-6">
           <FlashcardCarousel flashcards={document.flashcards} />
        </TabsContent>
        <TabsContent value="quiz" className="mt-6">
          {userAnswers ? (
            <QuizResult quiz={document.quiz} userAnswers={userAnswers} onRestart={handleQuizRestart} />
          ) : (
            <QuizView quiz={document.quiz} onFinish={handleQuizFinish} />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
