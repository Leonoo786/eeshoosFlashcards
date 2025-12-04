"use client";

import { useState } from "react";
import type { Quiz, UserAnswer } from "@/lib/types";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { Progress } from "./ui/progress";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { CheckCircle, XCircle } from "lucide-react";

type QuizViewProps = {
  quiz: Quiz;
  onFinish: (answers: UserAnswer[]) => void;
};

export function QuizView({ quiz, onFinish }: QuizViewProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = quiz[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / quiz.length) * 100;
  const selectedAnswer = answers.find(
    (a) => a.questionIndex === currentQuestionIndex
  );
  const isCorrect =
    selectedAnswer?.selectedOptionIndex === currentQuestion.correctAnswerIndex;

  const handleOptionSelect = (optionIndex: number) => {
    if (showResult) return; // Don't allow changing answer after result is shown

    const existingAnswerIndex = answers.findIndex(
      (a) => a.questionIndex === currentQuestionIndex
    );
    const newAnswers = [...answers];

    if (existingAnswerIndex > -1) {
      newAnswers[existingAnswerIndex] = {
        questionIndex: currentQuestionIndex,
        selectedOptionIndex: optionIndex,
      };
    } else {
      newAnswers.push({
        questionIndex: currentQuestionIndex,
        selectedOptionIndex: optionIndex,
      });
    }
    setAnswers(newAnswers);
    setShowResult(true); // Show result immediately
  };

  const handleNext = () => {
    setShowResult(false);
    if (currentQuestionIndex < quiz.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      onFinish(answers);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="mb-4">
          <p className="text-sm font-medium text-muted-foreground">
            Question {currentQuestionIndex + 1} of {quiz.length}
          </p>
          <Progress value={progress} className="mt-2" />
        </div>
        <CardTitle className="text-xl">{currentQuestion.question}</CardTitle>
      </CardHeader>
      <CardContent>
        <RadioGroup
          onValueChange={(value) => handleOptionSelect(parseInt(value, 10))}
          value={selectedAnswer !== undefined ? String(selectedAnswer.selectedOptionIndex) : undefined}
          className="space-y-4"
        >
          {currentQuestion.options.map((option, index) => (
            <div key={index} className="flex items-center space-x-3">
              <RadioGroupItem value={String(index)} id={`q${currentQuestionIndex}-o${index}`} disabled={showResult} />
              <Label htmlFor={`q${currentQuestionIndex}-o${index}`} className="font-normal text-base cursor-pointer">
                {option}
              </Label>
            </div>
          ))}
        </RadioGroup>

        {showResult && (
          <div className="mt-6">
            {isCorrect ? (
              <Alert variant="default" className="bg-green-100 dark:bg-green-900/30 border-green-500 text-green-800 dark:text-green-300">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <AlertTitle>Correct!</AlertTitle>
                <AlertDescription>Great job!</AlertDescription>
              </Alert>
            ) : (
              <Alert variant="destructive">
                <XCircle className="h-5 w-5" />
                <AlertTitle>Incorrect</AlertTitle>
                <AlertDescription>
                  The correct answer is: <strong>{currentQuestion.options[currentQuestion.correctAnswerIndex]}</strong>
                </AlertDescription>
              </Alert>
            )}
          </div>
        )}

      </CardContent>
      <CardFooter className="justify-end">
        <Button onClick={handleNext} disabled={!showResult}>
          {currentQuestionIndex < quiz.length - 1 ? "Next" : "Finish Quiz"}
        </Button>
      </CardFooter>
    </Card>
  );
}
