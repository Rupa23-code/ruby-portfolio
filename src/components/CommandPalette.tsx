import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  Moon,
  Search,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { CONTACT_INFO, PROFILE_INFO, RESUME_FILE, type SecurityMode } from '../data/portfolioData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  mode: SecurityMode;
  onToggleMode: (next: SecurityMode) => void;
  onReplayIntro: () => void;
}

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  category: 'NAVIGATION' | 'ACTIONS' | 'TERMINAL';
  action: () => void;
}

const TERMINAL_QUERIES: Record<string, string[]> = {
  whoami: [
    'USER: Rupasri G. (RUPASRI.G)',
    'ROLE: Cybersecurity Researcher | VAPT Analyst',
    'TRACK: B.E. CSE (Cyber Security) · CGPA 9.43 · 2024–2028',
  ],
  'skills --vapt': [
    'CORE: OWASP Top 10 · Burp Suite · Nmap · Wireshark · Nuclei · OWASP ZAP',
    'STACK: Python · Linux · TCP/IP · DNS · HTTP Request/Response Audits',
  ],
  'disclosure --policy': [
    'POLICY: Strictly confidential client findings & responsible disclosure.',
    'CONTACT: rupx.21@gmail.com (for authorized assessments & collaborations)',
  ],
};

export function CommandPalette({
  open,
  onClose,
  mode,
  onToggleMode,
  onReplayIntro,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [terminalLines, setTerminalLines] = useState<string[] | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setTerminalLines(null);
      return;
    }
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 40);
    return () => window.clearTimeout(timer);
  }, [open]);

  const scrollTo = (id: string) => {
    onClose();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${CONTACT_INFO.email}`;
    }
  };

  const commands: CommandItem[] = useMemo(
    () => [
      { id: 'nav-home', label: 'Go to Front Page', hint: '#home', category: 'NAVIGATION', action: () => scrollTo('home') },
      { id: 'nav-about', label: 'Go to Researcher Profile & Tools', hint: '#about', category: 'NAVIGATION', action: () => scrollTo('about') },
      { id: 'nav-education', label: 'Go to Academic Clearance', hint: '#education', category: 'NAVIGATION', action: () => scrollTo('education') },
      { id: 'nav-experience', label: 'Go to Operations Log', hint: '#experience', category: 'NAVIGATION', action: () => scrollTo('experience') },
      { id: 'nav-projects', label: 'Go to Research Archive', hint: '#projects', category: 'NAVIGATION', action: () => scrollTo('projects') },
      { id: 'nav-certificates', label: 'Go to Verified Credentials', hint: '#certificates', category: 'NAVIGATION', action: () => scrollTo('certificates') },
      { id: 'nav-contact', label: 'Initiate Secure Contact', hint: '#contact', category: 'NAVIGATION', action: () => scrollTo('contact') },
      {
        id: 'act-mode',
        label: mode === 'red' ? 'Switch to Blue Team (Light Mode)' : 'Switch to Red Team (Dark Mode)',
        hint: mode === 'red' ? 'BLUE' : 'RED',
        category: 'ACTIONS',
        action: () => {
          onToggleMode(mode === 'red' ? 'blue' : 'red');
          onClose();
        },
      },
      {
        id: 'act-resume',
        label: 'Download Resume PDF',
        hint: 'PDF',
        category: 'ACTIONS',
        action: () => {
          const link = document.createElement('a');
          link.href = RESUME_FILE.url;
          link.download = RESUME_FILE.downloadName;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          onClose();
        },
      },
      {
        id: 'act-email',
        label: copiedEmail ? 'Email Copied to Clipboard' : `Copy Direct Email (${CONTACT_INFO.email})`,
        hint: 'COPY',
        category: 'ACTIONS',
        action: handleCopyEmail,
      },
      {
        id: 'act-intro',
        label: 'Replay Terminal Initialization',
        hint: 'BOOT',
        category: 'ACTIONS',
        action: () => {
          onClose();
          onReplayIntro();
        },
      },
      {
        id: 'cmd-whoami',
        label: 'run: whoami',
        hint: 'PROFILE',
        category: 'TERMINAL',
        action: () => setTerminalLines(TERMINAL_QUERIES.whoami),
      },
      {
        id: 'cmd-skills',
        label: 'run: skills --vapt',
        hint: 'ARSENAL',
        category: 'TERMINAL',
        action: () => setTerminalLines(TERMINAL_QUERIES['skills --vapt']),
      },
      {
        id: 'cmd-policy',
        label: 'run: disclosure --policy',
        hint: 'ETHICS',
        category: 'TERMINAL',
        action: () => setTerminalLines(TERMINAL_QUERIES['disclosure --policy']),
      },
    ],
    [mode, copiedEmail, onClose, onToggleMode, onReplayIntro]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
    );
  }, [commands, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-start justify-center bg-black/70 px-4 pt-16 pb-8 backdrop-blur-md sm:pt-24"
          role="dialog"
          aria-modal="true"
          aria-label="Security Command Console"
        >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.985 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden border shadow-2xl"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-accent)',
            }}
          >
            {/* Header Input */}
            <div
              className="flex items-center gap-3 border-b px-4 py-3.5"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-bright)' }} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && filtered.length > 0) {
                    e.preventDefault();
                    filtered[0].action();
                  }
                }}
                placeholder="Type a command, section, or query (e.g. whoami, skills, resume)..."
                className="w-full bg-transparent font-mono text-xs outline-none sm:text-sm"
                style={{ color: 'var(--text-primary)' }}
                aria-label="Search commands"
              />
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center border"
                style={{
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-secondary)',
                }}
                aria-label="Close command console"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Inline Terminal Output if a run:* command is selected */}
            {terminalLines && (
              <div
                className="border-b px-4 py-3 font-mono text-xs leading-relaxed"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-accent)',
                  color: 'var(--text-primary)',
                }}
              >
                <div className="mb-1.5 flex items-center justify-between" style={{ color: 'var(--accent-bright)' }}>
                  <span className="inline-flex items-center gap-1.5">
                    <Terminal className="h-3.5 w-3.5" />
                    <span>CONSOLE OUTPUT</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setTerminalLines(null)}
                    className="text-[11px] underline"
                  >
                    Clear
                  </button>
                </div>
                {terminalLines.map((line) => (
                  <p key={line} className="py-0.5">
                    <span style={{ color: 'var(--accent-bright)' }}>&gt; </span>
                    {line}
                  </p>
                ))}
              </div>
            )}

            {/* Command List */}
            <div className="max-h-[54vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-6 text-center font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                  No matching command found for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <ul className="space-y-1">
                  {filtered.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={item.action}
                        className="group flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left transition-colors hover:bg-[var(--bg-elevated)]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className="w-20 shrink-0 font-mono text-[10px] tracking-wider"
                            style={{ color: 'var(--accent-bright)' }}
                          >
                            {item.category}
                          </span>
                          <span
                            className="truncate text-sm font-medium"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {item.label}
                          </span>
                        </div>
                        <span
                          className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px]"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {item.id === 'act-mode' &&
                            (mode === 'red' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />)}
                          {item.id === 'act-resume' && <Download className="h-3.5 w-3.5" />}
                          {item.id === 'act-email' &&
                            (copiedEmail ? (
                              <Check className="h-3.5 w-3.5" style={{ color: 'var(--accent-bright)' }} />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            ))}
                          <span>{item.hint}</span>
                          <ArrowRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Hint */}
            <div
              className="flex items-center justify-between border-t px-4 py-2.5 font-mono text-[11px]"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-secondary)',
              }}
            >
              <span>{PROFILE_INFO.brandMark} // QUICK ACCESS</span>
              <span>ESC TO CLOSE</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
