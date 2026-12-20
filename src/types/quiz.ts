export const LANGUAGES = ['si', 'en', 'ta'] as const;
export type Language = (typeof LANGUAGES)[number];

export const CATEGORIES = [
  'road_signs',
  'road_markings',
  'hand_signals',
  'rules_regulations',
  'general_knowledge',
] as const;
export type QuizCategory = (typeof CATEGORIES)[number];

export const QUIZ_MODES = ['practice', 'exam', 'revision'] as const;
export type QuizMode = (typeof QUIZ_MODES)[number];

export type Theme = 'dark' | 'light';

export type TrafficSignId =
  | 'stop'
  | 'give_way'
  | 'no_entry'
  | 'speed_50'
  | 'no_parking'
  | 'no_stopping'
  | 'sharp_left'
  | 'pedestrian_crossing'
  | 'road_narrow'
  | 'compulsory_left'
  | 'roundabout'
  | 'double_white_line'
  | 'broken_white_line'
  | 'hand_slow_down'
  | 'hand_turn_right';

export type LocalizedText = Record<Language, string>;
export type FourOptions = [string, string, string, string];
export type AnswerIndex = 0 | 1 | 2 | 3;

export interface Question {
  id: string;
  category: QuizCategory;
  signId?: TrafficSignId;
  question: LocalizedText;
  options: Record<Language, FourOptions>;
  /** Index into the options as authored. The UI shuffles the display order at runtime. */
  correctAnswerIndex: AnswerIndex;
  explanation: LocalizedText;
  /** Set to true once the content has been verified against the official DMT material. */
  reviewed?: boolean;
}

export interface ExamAttempt {
  id: string;
  timestamp: number;
  mode: QuizMode;
  score: number;
  totalQuestions: number;
  timeSpentSeconds: number;
  questionIds: string[];
  /** Answers are stored as authored option indices (not display positions). */
  userAnswers: Record<string, number>;
  isPassed?: boolean;
}
