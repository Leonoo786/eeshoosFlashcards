'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { generateFlashcards } from '@/ai/flows/generate-flashcards-from-document';
import { generateQuizFromDocument } from '@/ai/flows/generate-quiz-from-document';
import { DocumentUpload } from '@/components/DocumentUpload';
import { useToast } from '@/hooks/use-toast';
import { useFirestore, useUser } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import type { Flashcard, Quiz } from '@/lib/types';

export default function MainPage() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const firestore = useFirestore();
  const { user } = useUser();

  const handleDocumentLoad = async ({
    dataUri,
    questionCount,
    file,
  }: {
    dataUri: string;
    questionCount: number;
    file: File;
  }) => {
    setIsLoading(true);
    try {
      // Generate flashcards and quiz in parallel
      const [flashcards, quizResult] = await Promise.all([
        generateFlashcards({ documentDataUri: dataUri }),
        generateQuizFromDocument({ documentDataUri: dataUri, questionCount }),
      ]);
      
      const quiz = quizResult.quiz;

      if (!firestore || !user) {
        throw new Error("Firestore or user not available.");
      }

      const docData = {
        userId: user.uid,
        filename: file.name,
        fileType: file.type,
        uploadDate: serverTimestamp(),
        flashcards: flashcards as Flashcard[],
        quiz: quiz as Quiz,
      };

      const collectionRef = collection(firestore, 'users', user.uid, 'documents');
      const docRefPromise = addDocumentNonBlocking(collectionRef, docData);

      toast({
        title: 'Generation Complete!',
        description: 'Your study materials have been created and saved.',
      });

      // Navigate immediately, don't wait for save to complete on server
      const tempDocRef = await docRefPromise; // This resolves quickly from cache
      router.push(`/history/${tempDocRef.id}`);

    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'An error occurred.',
        description:
          'There was a problem generating your study materials. Please try again.',
      });
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-1 flex-col items-center justify-center p-4 sm:p-6 md:p-8">
      {isLoading ? (
        <div className="flex flex-col items-center gap-4 text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <h1 className="text-2xl font-semibold tracking-tight">
            Generating Your Materials
          </h1>
          <p className="text-muted-foreground max-w-md">
            This may take a moment. We're using AI to create your flashcards
            and quiz.
          </p>
        </div>
      ) : (
        <DocumentUpload onDocumentLoad={handleDocumentLoad} />
      )}
    </div>
  );
}
