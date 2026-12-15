import { useQuizStore } from './store/useQuizStore';
import Navbar from './components/Navbar';
import Home from './components/Home';
import QuizView from './components/QuizView';
import ResultsView from './components/ResultsView';

export default function App() {
  const view = useQuizStore((s) => s.view);
  const theme = useQuizStore((s) => s.theme);

  return (
    <div className={`min-h-screen flex flex-col p-4 font-sans transition-colors duration-200 ${
      theme === 'dark' ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      <Navbar />
      <main className="flex-1">
        {view === 'home' && <Home />}
        {view === 'quiz' && <QuizView />}
        {view === 'results' && <ResultsView />}
      </main>
      <footer className={`text-center text-xs py-2 transition-colors ${
        theme === 'dark' ? 'text-slate-500' : 'text-slate-400'
      }`}>
        SL Driving Exam Practice App
      </footer>
    </div>
  );
}