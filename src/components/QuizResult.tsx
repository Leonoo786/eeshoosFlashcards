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
import { CheckCircle, XCircle } from "lucide-react";
import { Separator } from "./ui/separator";

type QuizResultProps = {
  quiz: Quiz;
  userAnswers: UserAnswer[];
  onRestart: () => void;
};

export function QuizResult({ quiz, userAnswers, onRestart }: QuizResultProps) {
  const correctAnswersCount = userAnswers.filter((answer) => {
    return (
      answer.selectedOptionIndex === quiz[answer.questionIndex].correctAnswerIndex
    );
  }).length;

  const score = (correctAnswersCount / quiz.length) * 100;

  return (
    <Card>
      <CardHeader className="items-center">
        <CardTitle className="text-3xl">Quiz Completed!</CardTitle>
        <CardDescription className="text-lg">
          You scored {correctAnswersCount} out of {quiz.length}
        </CardDescription>
        <p className="text-5xl font-bold text-primary">{score.toFixed(0)}%</p>
      </CardHeader>
      <CardContent className="space-y-6">
        <h3 className="text-lg font-semibold">Review Your Answers</h3>
        <div className="space-y-4 max-h-96 overflow-y-auto pr-4">
        {quiz.map((question, index) => {
          const userAnswer = userAnswers.find((a) => a.questionIndex === index);
          const isCorrect = userAnswer?.selectedOptionIndex === question.correctAnswerIndex;
          
          return (
            <div key={index}>
              <div className="flex items-start gap-4">
                {isCorrect ? (
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1 shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-destructive mt-1 shrink-0" />
                )}
                <div>
                  <p className="font-medium">{question.question}</p>
                  <div className="text-sm mt-2 space-y-1 text-muted-foreground">
                    <p>Correct answer: <span className="font-semibold text-foreground">{question.options[question.correctAnswerIndex]}</span></p>
                    {userAnswer !== undefined && !isCorrect && (
                      <p>Your answer: <span className="font-semibold text-destructive">{question.options[userAnswer.selectedOptionIndex]}</span></p>
                    )}
                  </div>
                </div>
              </div>
              {index < quiz.length - 1 && <Separator className="my-4" />}
            </div>
          )
        })}
        </div>
      </CardContent>
      <CardFooter className="justify-center">
        <Button onClick={onRestart}>Take Quiz Again</Button>
      </CardFooter>
    </Card>
  );
}
