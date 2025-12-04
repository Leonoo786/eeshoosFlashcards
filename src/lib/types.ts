import { Timestamp } from "firebase/firestore";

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

export type Document = {
  id: string;
  userId: string;
  filename: string;
  fileType: string;
  uploadDate: Timestamp; 
  flashcards: Flashcard[];
  quiz: Quiz;
};

export type DocumentData = {
  filename: string;
  fileType: string;
  uploadDate: string;
  flashcards: Flashcard[];
  quiz: Quiz;
}
