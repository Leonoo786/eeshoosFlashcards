'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { generateFlashcards } from '@/ai/flows/generate-flashcards-from-document';
import { generateQuizFromDocument } from '@/ai/flows/generate-quiz-from-document';
import { DocumentUpload } from '@/components/DocumentUpload';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import type { Flashcard, Quiz } from '@/lib/types';

export default function MainPage() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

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
      // This is a placeholder for where you might store or handle the generated data.
      // For now, we'll just log it and show a success message.
      const [flashcards, quizResult] = await Promise.all([
        generateFlashcards({ documentDataUri: dataUri }),
        generateQuizFromDocument({ documentDataUri: dataUri, questionCount }),
      ]);
      
      const quiz = quizResult.quiz;

      console.log("Generated Flashcards:", flashcards);
      console.log("Generated Quiz:", quiz);

      toast({
        title: 'Generation Complete!',
        description: 'Your study materials have been created.',
      });

      // In a real app, you'd likely redirect to a page showing the materials
      // For now, we'll just stop the loading state.
       setIsLoading(false);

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
