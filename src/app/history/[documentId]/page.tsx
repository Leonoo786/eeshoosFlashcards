'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useDoc, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Document } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FlashcardCarousel } from '@/components/FlashcardCarousel';
import { QuizView } from '@/components/QuizView';
import { QuizResult } from '@/components/QuizResult';
import type { UserAnswer } from '@/lib/types';
import { ArrowLeft, BrainCircuit, Frown } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

function LoadingSkeleton() {
    return (
        <div className="w-full max-w-4xl mx-auto">
            <Skeleton className="h-8 w-1/4 mb-4" />
            <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-1/2" />
                </CardHeader>
                <CardContent className="space-y-6 p-6">
                    <div className="space-y-2">
                        <Skeleton className="h-8 w-1/4" />
                        <Skeleton className="h-4 w-1/2" />
                    </div>
                    <Skeleton className="h-64 w-full" />
                    <div className="flex justify-between">
                        <Skeleton className="h-10 w-24" />
                        <Skeleton className="h-10 w-24" />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

export default function DocumentDetailPage() {
  const router = useRouter();
  const params = useParams();
  const documentId = params.documentId as string;

  const { user } = useUser();
  const firestore = useFirestore();

  const docRef = useMemoFirebase(() => {
    if (!user || !firestore || !documentId) return null;
    return doc(firestore, 'users', user.uid, 'documents', documentId);
  }, [user, firestore, documentId]);

  const { data: documentData, isLoading, error } = useDoc<Document>(docRef);

  const [quizState, setQuizState] = useState<"taking" | "results">("taking");
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);

  const handleQuizFinish = (answers: UserAnswer[]) => {
    setUserAnswers(answers);
    setQuizState("results");
  };

  if (isLoading) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center p-4 sm:p-6 md:p-8">
        <LoadingSkeleton />
      </div>
    );
  }

  if (error) {
    return (
       <div className="flex flex-1 flex-col items-center justify-center p-4 sm:p-6 md:p-8">
         <Alert variant="destructive" className="max-w-lg">
           <Frown className="h-4 w-4" />
           <AlertTitle>Error Loading Document</AlertTitle>
           <AlertDescription>
             There was a problem fetching the document. It might have been deleted or you may not have permission to view it.
           </AlertDescription>
           <Button variant="outline" size="sm" className="mt-4" onClick={() => router.push('/history')}>Back to History</Button>
         </Alert>
       </div>
    );
  }
  
  if (!documentData) {
     return (
       <div className="flex flex-1 flex-col items-center justify-center p-4 sm:p-6 md:p-8 text-center">
         <Card className="max-w-lg">
            <CardHeader>
                <CardTitle>Document Not Found</CardTitle>
                <CardDescription>We couldn&apos;t find the study materials you&apos;re looking for.</CardDescription>
            </CardHeader>
            <CardContent>
                <Button onClick={() => router.push('/history')}>Back to History</Button>
            </CardContent>
         </Card>
       </div>
    );
  }

  const { flashcards, quiz } = documentData;

  return (
    <div className="container mx-auto py-8">
       <div className="mb-6">
            <Button variant="outline" size="sm" onClick={() => router.push('/history')}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to History
            </Button>
        </div>
      <div className="w-full max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold tracking-tight mb-4 truncate">{documentData.filename}</h1>
        <Tabs defaultValue="flashcards" className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="flashcards">Flashcards</TabsTrigger>
            <TabsTrigger value="quiz">Quiz</TabsTrigger>
          </TabsList>
          <TabsContent value="flashcards">
            <FlashcardCarousel flashcards={flashcards} />
          </TabsContent>
          <TabsContent value="quiz">
            {quizState === "taking" ? (
              <QuizView quiz={quiz} onFinish={handleQuizFinish} />
            ) : (
              <QuizResult quiz={quiz} userAnswers={userAnswers} onRestart={() => setQuizState('taking')} />
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
