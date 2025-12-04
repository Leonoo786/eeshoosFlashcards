'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { generateFlashcards } from '@/ai/flows/generate-flashcards-from-document';
import { generateQuizFromDocument } from '@/ai/flows/generate-quiz-from-document';
import { DocumentUpload } from '@/components/DocumentUpload';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useFirestore } from '@/firebase';

// A mock firestore for now since we removed user auth
const mockFirestore = {
  collection: () => ({
    add: () => Promise.resolve({ id: 'mock-id' })
  })
}

export default function MainPage() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  
  // We can't use the real firestore without a user, so we'll use a mock for now
  // const firestore = useFirestore();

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
      const [flashcards, quizResult] = await Promise.all([
        generateFlashcards({ documentDataUri: dataUri }),
        generateQuizFromDocument({ documentDataUri: dataUri, questionCount }),
      ]);
      
      const quiz = quizResult.quiz;

      // Since we don't have a user, we can't save to firestore right now.
      // This is a placeholder for where that logic would go.
      // For now, we'll just navigate to a mock results page.
      
      // const docRef = await addDoc(collection(firestore, 'users', user.uid, 'documents'), {
      //   userId: user.uid,
      //   filename: file.name,
      //   fileType: file.type,
      //   uploadDate: serverTimestamp(),
      //   flashcards,
      //   quiz,
      // });

      toast({
        title: 'Generation Complete!',
        description: 'Your study materials have been created.',
      });

      // We can't navigate to a real document, so for now we'll just stop loading.
      // In a real scenario, we might store this in local storage or ask the user to sign in.
      // router.push(`/history/mock-id`);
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
