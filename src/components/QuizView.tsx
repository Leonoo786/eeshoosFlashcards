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

type QuizViewProps = {
  quiz: Quiz;
  onFinish: (answers: UserAnswer[]) => void;
};

export function QuizView({ quiz, onFinish }: QuizViewProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);

  const currentQuestion = quiz[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / quiz.length) * 100;

  const handleOptionSelect = (optionIndex: number) => {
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
  };

  const handleNext = () => {
    if (currentQuestionIndex < quiz.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      onFinish(answers);
    }
  };

  const selectedOption = answers.find(a => a.questionIndex === currentQuestionIndex)?.selectedOptionIndex;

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
          value={selectedOption !== undefined ? String(selectedOption) : undefined}
          className="space-y-4"
        >
          {currentQuestion.options.map((option, index) => (
            <div key={index} className="flex items-center space-x-3">
              <RadioGroupItem value={String(index)} id={`q${currentQuestionIndex}-o${index}`} />
              <Label htmlFor={`q${currentQuestionIndex}-o${index}`} className="font-normal text-base cursor-pointer">
                {option}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </CardContent>
      <CardFooter className="justify-end">
        <Button onClick={handleNext} disabled={selectedOption === undefined}>
          {currentQuestionIndex < quiz.length - 1 ? "Next" : "Finish Quiz"}
        </Button>
      </CardFooter>
    </Card>
  );
}
