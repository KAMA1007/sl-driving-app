import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { btnPrimary } from '../lib/styles';
import { ui } from '../lib/ui';
import { useQuizStore } from '../store/useQuizStore';

interface State {
  failed: boolean;
}

export default class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    const t = ui[useQuizStore.getState().language];
    return (
      <div role="alert" className="mx-auto grid min-h-dvh max-w-md place-content-center gap-4 p-6 text-center">
        <h1 className="text-2xl font-extrabold">{t.errorTitle}</h1>
        <p>{t.errorBody}</p>
        <button type="button" className={btnPrimary} onClick={() => window.location.reload()}>
          {t.reload}
        </button>
      </div>
    );
  }
}
