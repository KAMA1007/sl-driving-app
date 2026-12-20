import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App';
import ErrorBoundary from '../components/ErrorBoundary';
import Timer from '../components/Timer';
import { allQuestions, questionsIn } from '../lib/quizUtils';
import { EXAM_SECONDS } from '../lib/config';
import { useQuizStore } from '../store/useQuizStore';
import { getQ, mockConfirm, resetStore, sessionOf } from './helpers';

const IDS = allQuestions.slice(0, 4).map((q) => q.id);
const state = () => useQuizStore.getState();

/** Buttons of the answer group for the question currently on screen, in display order. */
function optionButtons() {
  const s = sessionOf();
  const q = getQ(s.questionIds[s.index]);
  return within(screen.getByRole('group', { name: q.question.en })).getAllByRole('button');
}
const displayPos = (orig: number) => {
  const s = sessionOf();
  return s.optionOrder[s.questionIds[s.index]].indexOf(orig);
};
const rightIndex = () => {
  const s = sessionOf();
  return getQ(s.questionIds[s.index]).correctAnswerIndex;
};

beforeEach(() => resetStore());

describe('Home', () => {
  it('shows the hero, progress and all five topics with question counts', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: /Ready for your driving licence exam/ })).toBeInTheDocument();
    for (const name of ['Road signs', 'Road markings', 'Hand signals', 'Road rules', 'Safety & knowledge']) {
      expect(screen.getByRole('button', { name: new RegExp(name) })).toBeInTheDocument();
    }
    expect(screen.getByText(/No activity yet/)).toBeInTheDocument();
  });

  it('starts practice for the chosen topic only', async () => {
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: /Hand signals/ }));
    const ses = sessionOf();
    expect(ses.mode).toBe('practice');
    expect(ses.questionIds).toHaveLength(questionsIn('hand_signals').length);
    expect(ses.questionIds.every((id) => getQ(id).category === 'hand_signals')).toBe(true);
    expect(screen.getByText(/Question 1 of/)).toBeInTheDocument();
  });

  it('starts a timed mock exam', async () => {
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: /Start mock exam/ }));
    expect(sessionOf().mode).toBe('exam');
    expect(screen.getByRole('timer')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Questions' })).toBeInTheDocument();
  });

  it('disables review until there are mistakes, then starts a review session', async () => {
    const { unmount } = render(<App />);
    expect(screen.getByRole('button', { name: /Review mistakes/ })).toBeDisabled();
    unmount();
    resetStore({ mistakeIds: [IDS[0], IDS[1]] });
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: /Review mistakes/ }));
    expect(sessionOf().mode).toBe('revision');
    expect(sessionOf().questionIds.sort()).toEqual([IDS[0], IDS[1]].sort());
  });

  it('renders in Sinhala and Tamil', () => {
    resetStore({ language: 'si' });
    const { unmount } = render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('රියදුරු බලපත්‍ර විභාගයට සූදානම්ද?');
    expect(document.documentElement.lang).toBe('si');
    unmount();
    resetStore({ language: 'ta' });
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('ஓட்டுநர் உரிமத் தேர்வுக்குத் தயாரா?');
  });

  it('resets progress only after confirmation', async () => {
    resetStore({ mistakeIds: [IDS[0]] });
    render(<App />);
    mockConfirm(false);
    await userEvent.click(screen.getByRole('button', { name: /Reset progress/ }));
    expect(state().mistakeIds).toHaveLength(1);
    mockConfirm(true);
    await userEvent.click(screen.getByRole('button', { name: /Reset progress/ }));
    expect(state().mistakeIds).toHaveLength(0);
  });

  it('shows recent exams with pass / fail badges and best score', () => {
    resetStore({
      attempts: [
        { id: 'a', timestamp: Date.now(), mode: 'exam', score: 4, totalQuestions: 4, timeSpentSeconds: 60, questionIds: IDS, userAnswers: {}, isPassed: true },
        { id: 'b', timestamp: Date.now(), mode: 'exam', score: 1, totalQuestions: 4, timeSpentSeconds: 60, questionIds: IDS, userAnswers: {}, isPassed: false },
        { id: 'c', timestamp: Date.now(), mode: 'practice', score: 2, totalQuestions: 4, timeSpentSeconds: 60, questionIds: IDS, userAnswers: {} },
      ],
    });
    render(<App />);
    expect(screen.getByText('Passed')).toBeInTheDocument();
    expect(screen.getByText('Not passed')).toBeInTheDocument();
    expect(screen.getAllByText('100%').length).toBeGreaterThan(0);
  });
});

describe('theme and navigation', () => {
  it('toggles dark / light and updates the document', async () => {
    render(<App />);
    expect(document.documentElement).toHaveClass('dark');
    await userEvent.click(screen.getByRole('button', { name: 'Toggle theme' }));
    expect(state().theme).toBe('light');
    expect(document.documentElement).not.toHaveClass('dark');
  });

  it('asks before leaving a running quiz from the title', async () => {
    state().startSession('practice', IDS);
    render(<App />);
    mockConfirm(false);
    await userEvent.click(screen.getByRole('button', { name: /SL DriveMaster/ }));
    expect(state().view).toBe('quiz');
    mockConfirm(true);
    await userEvent.click(screen.getByRole('button', { name: /SL DriveMaster/ }));
    expect(state().view).toBe('home');
  });
});

describe('practice quiz', () => {
  it('gives instant feedback, locks the answer and finishes with a result', async () => {
    state().startSession('practice', IDS.slice(0, 2));
    render(<App />);

    // wrong answer on question 1
    const wrong = (rightIndex() + 1) % 4;
    await userEvent.click(optionButtons()[displayPos(wrong)]);
    expect(screen.getByRole('status')).toHaveTextContent('Not quite');
    expect(screen.getByRole('status')).toHaveTextContent(getQ(IDS[0]).explanation.en);
    optionButtons().forEach((b) => expect(b).toBeDisabled());
    expect(state().mistakeIds).toEqual([IDS[0]]);

    await userEvent.click(screen.getByRole('button', { name: /Next/ }));
    await userEvent.click(optionButtons()[displayPos(rightIndex())]);
    expect(screen.getByRole('status')).toHaveTextContent('Correct!');

    await userEvent.click(screen.getByRole('button', { name: 'Finish' }));
    expect(screen.getByRole('heading', { name: 'Practice complete' })).toBeInTheDocument();
    expect(screen.getByText(/1 \/ 2/)).toBeInTheDocument();
    expect(screen.getByText(getQ(IDS[0]).question.en)).toBeInTheDocument(); // wrong answers are reviewed
  });

  it('supports keyboard answers and navigation', async () => {
    state().startSession('practice', IDS);
    render(<App />);
    const order = sessionOf().optionOrder[IDS[0]];
    await userEvent.keyboard('1');
    expect(sessionOf().answers[IDS[0]]).toBe(order[0]);
    await userEvent.keyboard('{ArrowRight}');
    expect(sessionOf().index).toBe(1);
    await userEvent.keyboard('{ArrowLeft}');
    expect(sessionOf().index).toBe(0);
  });

  it('does not reveal the sign name to assistive technology', () => {
    const signQ = questionsIn('road_signs').find((q) => q.signId)!;
    state().startSession('practice', [signQ.id]);
    render(<App />);
    expect(screen.getByRole('img', { name: 'Traffic sign' })).toBeInTheDocument();
  });

  it('switches language in the middle of a quiz', async () => {
    state().startSession('practice', IDS);
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: 'தமிழ்' }));
    expect(screen.getByText(getQ(IDS[0]).question.ta)).toBeInTheDocument();
  });

  it('quits only after confirmation', async () => {
    state().startSession('practice', IDS);
    render(<App />);
    mockConfirm(false);
    await userEvent.click(screen.getByRole('button', { name: 'Quit quiz' }));
    expect(state().view).toBe('quiz');
    mockConfirm(true);
    await userEvent.click(screen.getByRole('button', { name: 'Quit quiz' }));
    expect(state().view).toBe('home');
  });
});

describe('mock exam', () => {
  it('gives no feedback, allows changing answers, flagging and jumping via the palette', async () => {
    state().startSession('exam', IDS);
    render(<App />);
    await userEvent.click(optionButtons()[displayPos(0)]);
    expect(screen.queryByRole('status')).toBeNull();
    await userEvent.click(optionButtons()[displayPos(1)]); // change answer
    expect(sessionOf().answers[IDS[0]]).toBe(1);

    const flag = screen.getByRole('button', { name: 'Flag for review' });
    await userEvent.click(flag);
    expect(sessionOf().flagged).toEqual([IDS[0]]);
    expect(screen.getByRole('button', { name: 'Remove flag' })).toHaveAttribute('aria-pressed', 'true');

    await userEvent.click(screen.getByRole('button', { name: 'Question 4 of 4' }));
    expect(sessionOf().index).toBe(3);
  });

  it('warns about unanswered questions before finishing', async () => {
    state().startSession('exam', IDS);
    state().goTo(3);
    render(<App />);
    const ask = mockConfirm(false);
    await userEvent.click(screen.getByRole('button', { name: 'Finish' }));
    expect(ask).toHaveBeenCalledWith('4 unanswered. Finish anyway?');
    expect(state().view).toBe('quiz');
    mockConfirm(true);
    await userEvent.click(screen.getByRole('button', { name: 'Finish' }));
    expect(screen.getByRole('heading', { name: 'Not passed' })).toBeInTheDocument();
    expect(state().mistakeIds.sort()).toEqual([...IDS].sort());
  });

  it('shows a pass with 100% and a perfect review', async () => {
    state().startSession('exam', IDS);
    for (const id of IDS) state().selectAnswer(getQ(id), getQ(id).correctAnswerIndex);
    state().goTo(3);
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: 'Finish' }));
    expect(screen.getByRole('heading', { name: 'Passed' })).toBeInTheDocument();
    expect(screen.getByText('No mistakes. Perfect!')).toBeInTheDocument();
  });

  it('retry starts a fresh exam', async () => {
    state().startSession('exam', IDS);
    state().finish();
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: /Try again/ }));
    expect(state().view).toBe('quiz');
    expect(sessionOf().mode).toBe('exam');
  });

  it('auto-finishes an exam that expired while the app was closed', () => {
    const now = Date.now();
    resetStore({
      view: 'quiz',
      session: {
        mode: 'exam', questionIds: IDS, answers: {}, index: 0, startedAt: now - 3_000_000, endsAt: now - 1000,
        optionOrder: {}, flagged: [],
      },
    });
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Not passed' })).toBeInTheDocument();
  });
});

describe('Timer', () => {
  it('counts down and calls onExpire exactly once', () => {
    vi.useFakeTimers();
    vi.setSystemTime(0);
    const onExpire = vi.fn();
    render(<Timer endsAt={2000} onExpire={onExpire} label="Time left" />);
    expect(screen.getByRole('timer')).toHaveTextContent('0:02');
    act(() => void vi.advanceTimersByTime(1000));
    expect(screen.getByRole('timer')).toHaveTextContent('0:01');
    expect(onExpire).not.toHaveBeenCalled();
    act(() => void vi.advanceTimersByTime(3000));
    expect(screen.getByRole('timer')).toHaveTextContent('0:00');
    expect(onExpire).toHaveBeenCalledTimes(1);
  });

  it('formats a full exam duration', () => {
    render(<Timer endsAt={Date.now() + EXAM_SECONDS * 1000} onExpire={() => {}} label="Time left" />);
    expect(screen.getByRole('timer')).toHaveTextContent('45:00');
  });
});

describe('ErrorBoundary', () => {
  it('shows a friendly fallback instead of a blank page', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const Boom = () => {
      throw new Error('boom');
    };
    render(
      <ErrorBoundary>
        <Boom />
      </ErrorBoundary>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong');
    expect(screen.getByRole('button', { name: 'Reload' })).toBeInTheDocument();
  });
});
