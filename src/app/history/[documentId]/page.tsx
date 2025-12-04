'use client';

import { useFirestore, useUser } from '@/firebase';
import { useDocument } from 'react-firebase-hooks/firestore';
import { doc } from 'firebase/firestore';
import { useParams } from 'next/navigation';
import { Loader2, AlertTriangle, ArrowLeft } from 'lucide-react';
import { FlashcardCarousel } from '@/components/FlashcardCarousel';
import { QuizView } from '@/components/QuizView';
import { useState } from 'react';
import { QuizResult } from '@/components/QuizResult';
import type { Document, UserAnswer } from '@/lib/types';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function DocumentPage() {
  const { documentId } = useParams();
  const firestore = useFirestore();
  const { user } = useUser();
  const [showQuizResult, setShowQuizResult] = useState(false);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);

  const docRef = user
    ? doc(firestore, 'users', user.uid, 'documents', documentId as string)
    : null;

  const [value, loading, error] = useDocument(docRef);
  const document = value?.data() as Document | undefined;

  const handleQuizFinish = (answers: UserAnswer[]) => {
    setUserAnswers(answers);
    setShowQuizResult(true);
  };

  const handleQuizRestart = () => {
    setUserAnswers([]);
    setShowQuizResult(false);
  }

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !document) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4 text-center">
        <AlertTriangle className="h-12 w-12 text-destructive" />
        <h1 className="text-2xl font-semibold">
          {error ? 'Error Loading Document' : 'Document Not Found'}
        </h1>
        <p className="text-muted-foreground max-w-md">
          {error
            ? error.message
            : "We couldn't find the study material you're looking for."}
        </p>
         <Button asChild variant="outline">
          <Link href="/history">
            <ArrowLeft className="mr-2 h-4 w-4" /> Go Back to History
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Button asChild variant="outline">
          <Link href="/history">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to History
          </Link>
        </Button>
        <h1 className="text-3xl font-bold mt-4">{document.filename}</h1>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="lg:col-span-2">
          <FlashcardCarousel flashcards={document.flashcards} />
        </div>
        <div>
          {showQuizResult ? (
            <QuizResult quiz={document.quiz} userAnswers={userAnswers} onRestart={handleQuizRestart} />
          ) : (
            <QuizView quiz={document.quiz} onFinish={handleQuizFinish} />
          )}
        </div>
      </div>
    </div>
  );
}
