export type Flashcard = {
  front: string;
  back: string;
};

export type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswerIndex: number;
};

export type Quiz = QuizQuestion[];

export type UserAnswer = {
  questionIndex: number;
  selectedOptionIndex: number;
};
