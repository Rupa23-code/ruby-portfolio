import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShieldCheck, X } from 'lucide-react';
import type { SecurityMode } from '../data/portfolioData';

interface TerminalIntroProps {
  visible: boolean;
  mode: SecurityMode;
  onComplete: () => void;
}

const INTRO_LINES = [
  '> Initializing secure connection...',
  '> Loading researcher profile...',
  '> Verifying access...',
  '> Welcome, visitor.',
];

export function TerminalIntro({ visible, mode, onComplete }: TerminalIntroProps) {
  const [shownCount, setShownCount] = useState(1);

  useEffect(() => {
    if (!visible) {
      setShownCount(1);
      return;
    }

    const timers: number[] = [];
    timers.push(window.setTimeout(() => setShownCount(2), 380));
    timers.push(window.setTimeout(() => setShownCount(3), 780));
    timers.push(window.setTimeout(() => setShownCount(4), 1180));
    timers.push(window.setTimeout(() => onComplete(), 1950));

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        onComplete();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[70] flex items-center justify-center px-6"
          style={{
            backgroundColor: mode === 'red' ? 'rgba(9, 6, 7, 0.96)' : 'rgba(245, 241, 233, 0.96)',
            backdropFilter: 'blur(12px)',
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Security terminal initialization"
        >
          <div
            className="w-full max-w-lg border p-6 sm:p-8 shadow-2xl"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-accent)',
            }}
          >
            <div
              className="mb-6 flex items-center justify-between border-b pb-4"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div className="flex items-center gap-2.5 font-mono text-xs tracking-wider">
                <ShieldCheck className="h-4 w-4" style={{ color: 'var(--accent-bright)' }} />
                <span>RUPASRI.G // RESEARCH ACCESS</span>
              </div>
              <button
                type="button"
                onClick={onComplete}
                className="inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-xs transition-colors hover:opacity-85 whitespace-nowrap shrink-0"
                style={{
                  borderColor: 'var(--border-accent)',
                  color: 'var(--text-primary)',
                  backgroundColor: 'var(--bg-elevated)',
                }}
              >
                <span>Skip Intro</span>
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="space-y-3 font-mono text-sm sm:text-base">
              {INTRO_LINES.slice(0, shownCount).map((line, idx) => (
                <motion.p
                  key={line}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.22 }}
                  style={{
                    color:
                      idx === INTRO_LINES.length - 1
                        ? 'var(--accent-bright)'
                        : 'var(--text-primary)',
                  }}
                >
                  {line}
                  {idx === shownCount - 1 && (
                    <span
                      className="ml-1.5 inline-block h-4 w-2 align-middle"
                      style={{ backgroundColor: 'var(--accent-bright)' }}
                    />
                  )}
                </motion.p>
              ))}
            </div>

            <div
              className="mt-8 flex items-center justify-between border-t pt-4 font-mono text-xs"
              style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}
            >
              <span>PRESS ESC OR ENTER TO CONTINUE</span>
              <span className="tabular-nums">{Math.round((shownCount / INTRO_LINES.length) * 100)}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
