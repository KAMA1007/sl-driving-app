export type Language = 'si' | 'ta' | 'en';
export type QuizCategory =
  | 'road_signs'
  | 'road_markings'
  | 'hand_signals'
  | 'rules_regulations'
  | 'general_knowledge';
export type QuizMode = 'practice' | 'exam' | 'revision';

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

export interface Question {
  id: string;
  category: QuizCategory;
  signId?: TrafficSignId;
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
  userAnswers: Record<string, number>;
  isPassed?: boolean;
}