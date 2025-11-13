
export type View = 'home' | 'chat' | 'flashcards' | 'quiz';

export interface Message {
  role: 'user' | 'model';
  content: string;
}

export interface Flashcard {
  id: number;
  term: string;
  definition: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
}
