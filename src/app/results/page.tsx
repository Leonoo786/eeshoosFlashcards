'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FlashcardCarousel } from '@/components/FlashcardCarousel';
import { QuizView } from '@/components/QuizView';
import { QuizResult } from '@/components/QuizResult';
import {
  Loader2,
  AlertTriangle,
  ArrowLeft,
  Save,
  PlusCircle,
} from 'lucide-react';
import { DocumentData, UserAnswer } from '@/lib/types';
import { format } from 'date-fns';
import Link from 'next/link';
import { useFirebase } from '@/firebase';
import { addDocumentNonBlocking } from '@/firebase';
import { collection } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
} from '@/components/ui/alert-dialog';
import { SignIn } from '@/components/SignIn';

export default function ResultsPage() {
  const [document, setDocument] = useState<DocumentData | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[] | null>(null);
  const [showSignInDialog, setShowSignInDialog] = useState(false);
  const router = useRouter();
  const { firestore, user } = useFirebase();
  const { toast } = useToast();

  useEffect(() => {
    const storedData = sessionStorage.getItem('studyMaterials');
    if (storedData) {
      setDocument(JSON.parse(storedData));
    }
    setLoading(false);
  }, []);
  
  useEffect(() => {
    // If the user logs in while the dialog is open, close it and save.
    if (user && showSignInDialog) {
      setShowSignInDialog(false);
      handleSave();
    }
  }, [user, showSignInDialog]);

  const handleQuizFinish = (answers: UserAnswer[]) => {
    setUserAnswers(answers);
  };

  const handleQuizRestart = () => {
    setUserAnswers(null);
  };

  const handleSave = async () => {
    if (!document) return;

    if (!firestore || !user) {
      setShowSignInDialog(true);
      return;
    }

    setIsSaving(true);
    try {
      const docData = {
        ...document,
        userId: user.uid,
        uploadDate: new Date(document.uploadDate),
      };

      const docRef = await addDocumentNonBlocking(
        collection(firestore, 'users', user.uid, 'documents'),
        docData
      );

      if (docRef) {
        toast({
          title: 'Study Set Saved!',
          description: 'Your materials have been saved to your history.',
        });
        sessionStorage.removeItem('studyMaterials');
        router.push(`/history/${docRef.id}`);
      } else {
        // Handle cases where docRef might not be returned, e.g., permission error handled by non-blocking function
        setIsSaving(false);
      }
    } catch (error) {
      console.error('Error saving document: ', error);
      toast({
        variant: 'destructive',
        title: 'Save Failed',
        description: 'There was a problem saving your study set.',
      });
      setIsSaving(false);
    }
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

  const formattedDate = format(
    new Date(document.uploadDate),
    "MMMM d, yyyy 'at' h:mm a"
  );

  return (
    <>
      <div className="container mx-auto max-w-4xl py-8 px-4 sm:px-6 lg:px-8">
        <Card className="mb-8">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-3xl break-all">
                {document.filename}
              </CardTitle>
              <CardDescription>Generated on {formattedDate}</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button onClick={handleSave} disabled={isSaving}>
                {isSaving ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Save className="mr-2 h-4 w-4" />
                )}
                Save Study Set
              </Button>
              <Button asChild variant="outline">
                <Link href="/">
                  <PlusCircle className="mr-2 h-4 w-4" />+ New Study
                </Link>
              </Button>
            </div>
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
              <QuizResult
                quiz={document.quiz}
                userAnswers={userAnswers}
                onRestart={handleQuizRestart}
              />
            ) : (
              <QuizView quiz={document.quiz} onFinish={handleQuizFinish} />
            )}
          </TabsContent>
        </Tabs>
      </div>
      <AlertDialog
        open={showSignInDialog}
        onOpenChange={setShowSignInDialog}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Save Your Study Set</AlertDialogTitle>
            <AlertDialogDescription>
              Please sign in to save your study materials and access them
              anytime.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <SignIn onSignIn={() => setShowSignInDialog(false)} />
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
