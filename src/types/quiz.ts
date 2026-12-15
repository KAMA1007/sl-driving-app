export type Language = 'si' | 'ta' | 'en';
export type QuizCategory =
  | 'road_signs'
  | 'road_markings'
  | 'hand_signals'
  | 'rules_regulations'
  | 'general_knowledge';
export type QuizMode = 'practice' | 'exam' | 'revision';

export type LocalizedText = Record<Language, string>;
export type FourOptions = [string, string, string, string];

export interface Question {
  id: string;
  category: QuizCategory;
  image?: string;
  question: LocalizedText;
  options: Record<Language, FourOptions>;
  correctAnswerIndex: 0 | 1 | 2 | 3;
  explanation: LocalizedText;
}

export interface ExamAttempt {
  id: string;
  timestamp: number;
  mode: QuizMode;
  score: number;
  totalQuestions: number;
  timeSpentSeconds: number;
  questionIds: string[];
  userAnswers: Record<string, number>; // missing key = unanswered
  isPassed?: boolean;                  // exam mode only
}
