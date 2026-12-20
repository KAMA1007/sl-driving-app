import { MAX_ATTEMPTS_STORED } from '../lib/config';
import type { ExamAttempt, Language, QuizMode, Theme } from '../types/quiz';
import { LANGUAGES, QUIZ_MODES } from '../types/quiz';

export type View = 'home' | 'quiz' | 'results';

export interface Session {
  mode: QuizMode;
  questionIds: string[];
  answers: Record<string, number>;
  index: number;
  startedAt: number;
  endsAt: number | null;
  /** display position -> authored option index, per question */
  optionOrder: Record<string, number[]>;
  flagged: string[];
}

export interface PersistedState {
  language: Language;
  theme: Theme;
  view: View;
  session: Session | null;
  lastAttempt: ExamAttempt | null;
  attempts: ExamAttempt[];
  mistakeIds: string[];
}

type Known = (id: string) => boolean;
type Rec = Record<string, unknown>;

const isRec = (v: unknown): v is Rec => typeof v === 'object' && v !== null && !Array.isArray(v);
const isInt = (v: unknown, min: number, max: number): v is number =>
  typeof v === 'number' && Number.isInteger(v) && v >= min && v <= max;
const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
const isStr = (v: unknown, max = 200): v is string => typeof v === 'string' && v.length > 0 && v.length <= max;
const isMode = (v: unknown): v is QuizMode => (QUIZ_MODES as readonly unknown[]).includes(v);

function cleanAnswers(v: unknown, allowed?: Set<string>): Record<string, number> | null {
  if (!isRec(v)) return null;
  const out: Record<string, number> = {};
  for (const [k, val] of Object.entries(v)) {
    if (allowed && !allowed.has(k)) continue;
    if (!isInt(val, 0, 3)) return null;
    out[k] = val;
  }
  return out;
}

export function sanitizeAttempt(v: unknown): ExamAttempt | null {
  if (!isRec(v)) return null;
  const { id, timestamp, mode, score, totalQuestions, timeSpentSeconds, questionIds, userAnswers, isPassed } = v;
  if (!isStr(id) || !isNum(timestamp) || !isMode(mode)) return null;
  if (!isInt(totalQuestions, 1, 500) || !isInt(score, 0, totalQuestions)) return null;
  if (!isNum(timeSpentSeconds) || timeSpentSeconds < 0) return null;
  if (!Array.isArray(questionIds) || questionIds.length > 500 || !questionIds.every((q) => isStr(q))) return null;
  const answers = cleanAnswers(userAnswers);
  if (!answers) return null;
  return {
    id,
    timestamp,
    mode,
    score,
    totalQuestions,
    timeSpentSeconds,
    questionIds: questionIds as string[],
    userAnswers: answers,
    ...(typeof isPassed === 'boolean' ? { isPassed } : {}),
  };
}

export function sanitizeSession(v: unknown, known: Known): Session | null {
  if (!isRec(v)) return null;
  const { mode, questionIds, answers, index, startedAt, endsAt, optionOrder, flagged } = v;
  if (!isMode(mode) || !isNum(startedAt)) return null;
  if (!Array.isArray(questionIds) || questionIds.length === 0 || questionIds.length > 500) return null;
  if (!questionIds.every((q) => isStr(q) && known(q))) return null;
  const ids = questionIds as string[];
  if (!isInt(index, 0, ids.length - 1)) return null;
  const idSet = new Set(ids);
  const cleanA = cleanAnswers(answers, idSet);
  if (!cleanA) return null;
  if (!(endsAt === null || isNum(endsAt))) return null;
  const order: Record<string, number[]> = {};
  for (const id of ids) {
    const o = isRec(optionOrder) ? optionOrder[id] : undefined;
    const ok = Array.isArray(o) && o.length === 4 && [0, 1, 2, 3].every((i) => o.includes(i));
    order[id] = ok ? (o as number[]) : [0, 1, 2, 3];
  }
  const flags = Array.isArray(flagged) ? flagged.filter((f): f is string => isStr(f) && idSet.has(f)) : [];
  return {
    mode,
    questionIds: ids,
    answers: cleanA,
    index,
    startedAt,
    endsAt: endsAt as number | null,
    optionOrder: order,
    flagged: [...new Set(flags)],
  };
}

/** Validates whatever came out of localStorage. Anything invalid is dropped, never trusted. */
export function sanitizePersisted(raw: unknown, known: Known): Partial<PersistedState> {
  if (!isRec(raw)) return {};
  const out: Partial<PersistedState> = {};
  if ((LANGUAGES as readonly unknown[]).includes(raw.language)) out.language = raw.language as Language;
  if (raw.theme === 'dark' || raw.theme === 'light') out.theme = raw.theme;
  if (Array.isArray(raw.attempts)) {
    out.attempts = raw.attempts
      .map(sanitizeAttempt)
      .filter((a): a is ExamAttempt => a !== null)
      .slice(0, MAX_ATTEMPTS_STORED);
  }
  if (Array.isArray(raw.mistakeIds)) {
    out.mistakeIds = [...new Set(raw.mistakeIds.filter((id): id is string => isStr(id) && known(id)))];
  }
  const lastAttempt = raw.lastAttempt === null ? null : sanitizeAttempt(raw.lastAttempt);
  out.lastAttempt = lastAttempt;
  const session = sanitizeSession(raw.session, known);
  out.session = session;
  let view: View = raw.view === 'quiz' || raw.view === 'results' ? raw.view : 'home';
  if (view === 'quiz' && !session) view = 'home';
  if (view === 'results' && !lastAttempt) view = 'home';
  out.view = view;
  return out;
}
