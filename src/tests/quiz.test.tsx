import '@testing-library/jest-dom/vitest';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { questionBank } from '../data/questionBank';
import { useQuizStore } from '../store/useQuizStore';
import QuestionCard from '../components/QuestionCard';

describe('1. Question Bank Data Integrity QA', () => {
  it('contains valid trilingual questions, 4 options per language, and valid answer index', () => {
    expect(questionBank.length).toBeGreaterThanOrEqual(20);

    for (const q of questionBank) {
      expect(q.id).toBeTruthy();
      expect(q.question.si.trim().length).toBeGreaterThan(0);
      expect(q.question.en.trim().length).toBeGreaterThan(0);
      expect(q.question.ta.trim().length).toBeGreaterThan(0);

      expect(q.options.si).toHaveLength(4);
      expect(q.options.en).toHaveLength(4);
      expect(q.options.ta).toHaveLength(4);

      expect(q.correctAnswerIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctAnswerIndex).toBeLessThanOrEqual(3);
    }
  });
});

describe('2. Store & Exam Logic QA', () => {
  beforeEach(() => {
    useQuizStore.setState({
      language: 'en',
      theme: 'dark',
      view: 'home',
      session: null,
      lastAttempt: null,
      attempts: [],
      mistakeIds: [],
    });
  });

  it('toggles theme between dark and light', () => {
    expect(useQuizStore.getState().theme).toBe('dark');
    useQuizStore.getState().toggleTheme();
    expect(useQuizStore.getState().theme).toBe('light');
    useQuizStore.getState().toggleTheme();
    expect(useQuizStore.getState().theme).toBe('dark');
  });

  it('locks answer in practice mode and records mistakes', () => {
    const sample = questionBank[0];
    const wrongIndex = sample.correctAnswerIndex === 0 ? 1 : 0;

    useQuizStore.getState().startSession('practice', [sample.id]);
    useQuizStore.getState().selectAnswer(sample, wrongIndex);

    expect(useQuizStore.getState().session?.answers[sample.id]).toBe(wrongIndex);
    expect(useQuizStore.getState().mistakeIds).toContain(sample.id);

    useQuizStore.getState().selectAnswer(sample, sample.correctAnswerIndex);
    expect(useQuizStore.getState().session?.answers[sample.id]).toBe(wrongIndex);
  });

  it('calculates exam score and pass status accurately', () => {
    const subset = questionBank.slice(0, 4);
    useQuizStore.getState().startSession('exam', subset.map((q) => q.id));

    subset.forEach((q) => {
      useQuizStore.getState().selectAnswer(q, q.correctAnswerIndex);
    });

    useQuizStore.getState().finish(questionBank);

    const { lastAttempt, view } = useQuizStore.getState();
    expect(view).toBe('results');
    expect(lastAttempt?.score).toBe(4);
    expect(lastAttempt?.totalQuestions).toBe(4);
    expect(lastAttempt?.isPassed).toBe(true);
  });
});

describe('3. UI Component Rendering QA', () => {
  it('renders SVG traffic sign and reveals explanation when answered', () => {
    const signQuestion = questionBank.find((q) => q.signId === 'stop')!;
    let selectedAnswer: number | undefined = undefined;

    const { rerender } = render(
      <QuestionCard
        question={signQuestion}
        language="en"
        index={0}
        total={1}
        selected={selectedAnswer}
        reveal={true}
        locked={false}
        onSelect={(idx) => {
          selectedAnswer = idx;
        }}
      />
    );

    expect(screen.getByRole('img', { name: /stop sign/i })).toBeInTheDocument();

    const firstOptionBtn = screen.getByText(signQuestion.options.en[0]);
    fireEvent.click(firstOptionBtn);
    expect(selectedAnswer).toBe(0);

    rerender(
      <QuestionCard
        question={signQuestion}
        language="en"
        index={0}
        total={1}
        selected={selectedAnswer}
        reveal={true}
        locked={true}
        onSelect={() => {}}
      />
    );

    expect(screen.getByText(signQuestion.explanation.en)).toBeInTheDocument();
  });
});