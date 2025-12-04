"use client";

import { useState } from "react";
import {
  generateFlashcards,
  GenerateFlashcardsOutput,
} from "@/ai/flows/generate-flashcards-from-document";
import {
  generateQuizFromDocument,
  GenerateQuizFromDocumentOutput,
} from "@/ai/flows/generate-quiz-from-document";
import { DocumentUpload } from "@/components/DocumentUpload";
import { FlashcardCarousel } from "@/components/FlashcardCarousel";
import { QuizResult } from "@/components/QuizResult";
import { QuizView } from "@/components/QuizView";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import type { UserAnswer } from "@/lib/types";
import { BrainCircuit } from "lucide-react";

type GenerationState = "idle" | "loading" | "success" | "error";

export default function Home() {
  const [generationState, setGenerationState] =
    useState<GenerationState>("idle");
  const [flashcards, setFlashcards] =
    useState<GenerateFlashcardsOutput | null>(null);
  const [quiz, setQuiz] = useState<GenerateQuizFromDocumentOutput | null>(null);

  const [quizState, setQuizState] = useState<"taking" | "results">("taking");
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);

  const { toast } = useToast();

  const handleDocumentUpload = async ({
    dataUri,
  }: {
    dataUri: string;
    text: string; // Text is no longer needed here, but kept for type consistency
  }) => {
    setGenerationState("loading");
    setFlashcards(null);
    setQuiz(null);

    try {
      const [flashcardsResult, quizResult] = await Promise.all([
        generateFlashcards({ documentDataUri: dataUri }),
        generateQuizFromDocument({ documentDataUri: dataUri }),
      ]);

      if (!flashcardsResult || flashcardsResult.length === 0) {
        throw new Error("Failed to generate flashcards or no content found.");
      }
      if (!quizResult || !quizResult.quiz || quizResult.quiz.length === 0) {
        throw new Error("Failed to generate a quiz or no content found.");
      }

      setFlashcards(flashcardsResult);
      setQuiz(quizResult);
      setGenerationState("success");
    } catch (error) {
      console.error(error);
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred.";
      setGenerationState("error");
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description:
          `Could not generate study materials. ${errorMessage}. Please try another document.`,
      });
    }
  };

  const handleQuizFinish = (answers: UserAnswer[]) => {
    setUserAnswers(answers);
    setQuizState("results");
  };
  
  const handleRestart = () => {
    setGenerationState("idle");
    setFlashcards(null);
    setQuiz(null);
    setQuizState("taking");
    setUserAnswers([]);
  };

  const renderContent = () => {
    switch (generationState) {
      case "idle":
        return <DocumentUpload onDocumentLoad={handleDocumentUpload} />;
      case "loading":
        return (
          <div className="w-full max-w-4xl">
            <Card>
              <CardHeader className="items-center text-center">
                <BrainCircuit className="w-12 h-12 mb-4 text-primary animate-pulse" />
                <CardTitle className="text-2xl">
                  Generating Your Study Materials
                </CardTitle>
                <CardDescription>
                  Our AI is hard at work. This may take a moment...
                </CardDescription>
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
      case "success":
        if (!flashcards || !quiz) return null;
        return (
          <div className="w-full max-w-4xl">
            <Tabs defaultValue="flashcards" className="w-full">
              <div className="flex justify-between items-center mb-4">
                <TabsList>
                  <TabsTrigger value="flashcards">Flashcards</TabsTrigger>
                  <TabsTrigger value="quiz">Quiz</TabsTrigger>
                </TabsList>
                <Button variant="outline" onClick={handleRestart}>Start Over</Button>
              </div>
              <TabsContent value="flashcards">
                <FlashcardCarousel flashcards={flashcards} />
              </TabsContent>
              <TabsContent value="quiz">
                {quizState === "taking" ? (
                  <QuizView quiz={quiz.quiz} onFinish={handleQuizFinish} />
                ) : (
                  <QuizResult quiz={quiz.quiz} userAnswers={userAnswers} onRestart={() => setQuizState('taking')} />
                )}
              </TabsContent>
            </Tabs>
          </div>
        );
      case "error":
        return (
          <Card className="w-full max-w-md text-center">
            <CardHeader>
              <CardTitle>Something Went Wrong</CardTitle>
              <CardDescription>
                We couldn&apos;t generate your study materials.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={handleRestart}>Try Again</Button>
            </CardContent>
          </Card>
        );
    }
  };

  return (
    <main className="flex flex-1 flex-col items-center justify-center p-4 sm:p-6 md:p-8">
      {renderContent()}
    </main>
  );
}
