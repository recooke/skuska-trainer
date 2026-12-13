export type QuestionType = "single" | "multiple";

export type QuizOption = {
  id: string;
  text: string;
};

export type QuizTable = {
  headers: string[];
  rows: string[][];
};

export type QuizQuestion = {
  id: number;
  type: QuestionType;
  text: string;
  codeSnippet?: string;
  codeLanguage?: string;
  textBeforeTable?: string;
  textAfterImage?: string;
  textAfterTable?: string;
  options: QuizOption[];
  correctAnswers: string[];
  explanation?: string;
  image?: string;
  table?: QuizTable;
};

export type QuizCategory = {
  title: string;
  description: string;
  questions: QuizQuestion[];
};

export type QuizMode = "guaranteed" | "extra" | "dti" | "dtiBook" | "dtiBookExtra";

export type QuizData = Record<QuizMode, QuizCategory>;
