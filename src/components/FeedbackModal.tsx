import { useState } from 'react';
interface FeedbackModalProps { open: boolean; onClose: () => void; contextLabel?: string; }
export function FeedbackModal({ open, onClose, contextLabel = 'General' }: FeedbackModalProps) {
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  if (!open) return null;
  const summary = '[SL DriveMaster Feedback - ' + contextLabel + ']\\n' + message.trim();
  const handleCopy = async () => { try { await navigator.clipboard.writeText(summary); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { setCopied(false); } };
  return (
    <div className='fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 p-4'>
      <div className='w-full max-w-md rounded-2xl bg-slate-900 text-white p-5 shadow-xl border border-slate-700'>
        <h2 className='text-lg font-semibold mb-2'>Send Feedback</h2>
        <p className='text-xs text-slate-300 mb-3'>Report a question, translation, or UI issue ({contextLabel}).</p>
        <textarea rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder='Describe what happened...' className='w-full rounded-xl bg-slate-800 border border-slate-700 p-3 text-sm text-white' />
        <div className='mt-4 flex gap-2 justify-end'>
          <button type='button' onClick={handleCopy} className='px-3 py-2 rounded-lg bg-amber-500 text-slate-950 text-xs font-semibold'>{copied ? 'Copied!' : 'Copy Report'}</button>
          <button type='button' onClick={onClose} className='px-3 py-2 rounded-lg bg-slate-800 text-xs'>Close</button>
        </div>
      </div>
    </div>
  );
}
