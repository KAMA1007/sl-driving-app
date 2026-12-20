import type { Question } from '../types/quiz';
import { signQuestions } from './questions/signs';
import { markingQuestions } from './questions/markings';
import { handSignalQuestions } from './questions/handSignals';
import { ruleQuestions } from './questions/rules';
import { safetyQuestions } from './questions/safety';

export const questionBank: Question[] = [
  ...signQuestions,
  ...markingQuestions,
  ...handSignalQuestions,
  ...ruleQuestions,
  ...safetyQuestions,
];
