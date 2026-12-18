import { Command, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

interface FooterProps {
  onReplayIntro: () => void;
  onOpenConsole?: () => void;
}

export function Footer({ onReplayIntro, onOpenConsole }: FooterProps) {
  return (
    <footer
      className="relative z-10 border-t"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
            Designed and secured by Rupasri G.
          </p>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
            Curiosity is the beginning of every discovery.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={CONTACT_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-10 w-10 items-center justify-center border transition-colors hover:opacity-80"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-primary)',
            }}
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={CONTACT_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-10 w-10 items-center justify-center border transition-colors hover:opacity-80"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-primary)',
            }}
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            aria-label="Send email to Rupasri G."
            className="inline-flex h-10 w-10 items-center justify-center border transition-colors hover:opacity-80"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-primary)',
            }}
          >
            <Mail className="h-4 w-4" />
          </a>
          {onOpenConsole && (
            <button
              type="button"
              onClick={onOpenConsole}
              className="inline-flex h-10 items-center gap-1.5 border px-3 font-mono text-xs transition-colors hover:border-[var(--accent-bright)]"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-secondary)',
              }}
            >
              <Command className="h-3.5 w-3.5" style={{ color: 'var(--accent-bright)' }} />
              <span>Console</span>
            </button>
          )}
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex h-10 items-center gap-1.5 border px-3 font-mono text-xs transition-colors hover:opacity-85"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-secondary)',
            }}
          >
            <Terminal className="h-3.5 w-3.5" style={{ color: 'var(--accent-bright)' }} />
            <span>Replay Intro</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
