import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, Copy, Pause, Play } from 'lucide-react';
import {
  CONTACT_INFO,
  PROFILE_INFO,
  SKILL_CATEGORIES,
  TOOLS_LIST,
  type SecurityMode,
} from '../data/portfolioData';
import { ScrambleText } from './ScrambleText';

interface AboutSectionProps {
  mode: SecurityMode;
}

function ToolGlyph({ id, color }: { id: string; color: string }) {
  switch (id) {
    case 'burp-suite':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" stroke={color} strokeWidth="1.75">
          <path d="M16 4L27 10v12L16 28 5 22V10L16 4z" />
          <path d="M16 9v14M11 13l5-4 5 4M11 19l5 4 5-4" />
        </svg>
      );
    case 'nmap':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" stroke={color} strokeWidth="1.75">
          <circle cx="16" cy="16" r="11" />
          <circle cx="16" cy="16" r="4" />
          <path d="M16 5v5M16 22v5M5 16h5M22 16h5" />
        </svg>
      );
    case 'wireshark':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" stroke={color} strokeWidth="1.75">
          <path d="M4 23h24" />
          <path d="M8 23c1.5-8.5 7-13 13-14-2 5-1.5 9.5 2 14" />
        </svg>
      );
    case 'nuclei':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" stroke={color} strokeWidth="1.75">
          <circle cx="16" cy="16" r="3" />
          <ellipse cx="16" cy="16" rx="12" ry="5" transform="rotate(30 16 16)" />
          <ellipse cx="16" cy="16" rx="12" ry="5" transform="rotate(-30 16 16)" />
        </svg>
      );
    case 'linux':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" stroke={color} strokeWidth="1.75">
          <rect x="4" y="6" width="24" height="20" rx="2" />
          <path d="M9 13l4 3-4 3M15 19h7" />
        </svg>
      );
    case 'git-github':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" stroke={color} strokeWidth="1.75">
          <circle cx="9" cy="8" r="2.5" />
          <circle cx="9" cy="24" r="2.5" />
          <circle cx="23" cy="13" r="2.5" />
          <path d="M9 10.5v11M9 21.5c0-4 14-2.5 14-6" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" stroke={color} strokeWidth="1.75">
          <path d="M16 5h5a4 4 0 0 1 4 4v5H11a4 4 0 0 0-4 4v5a4 4 0 0 0 4 4h5" />
          <path d="M11 10V9a4 4 0 0 1 4-4h1M21 22v1a4 4 0 0 1-4 4h-1" />
          <circle cx="13" cy="8.5" r="0.8" fill={color} />
          <circle cx="19" cy="23.5" r="0.8" fill={color} />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" stroke={color} strokeWidth="1.75">
          <path d="M16 4l10 4v7c0 6.5-4.3 11.4-10 13-5.7-1.6-10-6.5-10-13V8l10-4z" />
          <path d="M12 16l3 3 5-6" />
        </svg>
      );
  }
}

export function AboutSection({ mode }: AboutSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [copiedId, setCopiedId] = useState(false);

  const handleCopyDossier = async () => {
    const summary = `Rupasri G. | Cybersecurity Researcher & VAPT Analyst | ${CONTACT_INFO.email}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 1800);
    } catch {
      setCopiedId(false);
    }
  };

  useEffect(() => {
    if (paused) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TOOLS_LIST.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [paused]);

  const prevTool = () => {
    setPaused(true);
    setActiveIndex((prev) => (prev - 1 + TOOLS_LIST.length) % TOOLS_LIST.length);
  };

  const nextTool = () => {
    setPaused(true);
    setActiveIndex((prev) => (prev + 1) % TOOLS_LIST.length);
  };

  const visibleTools = [0, 1, 2].map((offset) => TOOLS_LIST[(activeIndex + offset) % TOOLS_LIST.length]);
  const accentStroke = mode === 'red' ? '#E53950' : '#2457A6';

  return (
    <section
      id="about"
      className="relative z-10 mx-auto max-w-6xl border-t px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs tracking-widest" style={{ color: 'var(--accent-bright)' }}>
            <ScrambleText text="01. RESEARCHER PROFILE" />
          </p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: 'var(--text-primary)' }}
          >
            Behind the Firewall
          </h2>
        </div>
        <p className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
          OFFENSIVE CURIOSITY · DEFENSIVE PRECISION
        </p>
      </div>

      {/* Introduction + Profile Dossier */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div
          className="space-y-4 border p-6 sm:p-8 lg:col-span-7"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          {PROFILE_INFO.aboutParagraphs.map((para, idx) => (
            <p
              key={idx}
              className="text-base leading-relaxed"
              style={{ color: idx === 0 ? 'var(--text-primary)' : 'var(--text-secondary)' }}
            >
              {para}
            </p>
          ))}
        </div>

        <aside
          className="border p-6 sm:p-8 lg:col-span-5"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-accent)',
          }}
        >
          <div
            className="mb-6 flex items-center justify-between gap-2 border-b pb-4"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <h3 className="font-display text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
              Researcher Dossier
            </h3>
            <button
              type="button"
              onClick={handleCopyDossier}
              className="inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-xs transition-colors hover:border-[var(--accent-bright)]"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--accent-bright)',
              }}
              title="Copy researcher card details"
            >
              {copiedId ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
              <span>{copiedId ? 'COPIED' : 'ID: RG-SEC'}</span>
            </button>
          </div>

          <dl className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
            {PROFILE_INFO.dossier.map((item) => (
              <div
                key={item.label}
                className="flex items-baseline justify-between gap-4 px-1 py-3 transition-colors duration-150 hover:bg-[var(--bg-elevated)]"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <dt className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                  {item.label}
                </dt>
                <dd className="text-right text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                  <ScrambleText text={item.value} />
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      {/* Tools I Know — Interactive Rotating Showcase */}
      <div className="mt-16">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-widest" style={{ color: 'var(--accent-bright)' }}>
              SECURITY ARSENAL
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
              Tools I Know
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="inline-flex h-10 items-center gap-1.5 border px-3 font-mono text-xs transition-colors"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-secondary)',
              }}
              aria-label={paused ? 'Resume tool rotation' : 'Pause tool rotation'}
            >
              {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              <span>{paused ? 'Auto' : 'Pause'}</span>
            </button>
            <button
              type="button"
              onClick={prevTool}
              className="inline-flex h-10 w-10 items-center justify-center border transition-colors"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-primary)',
              }}
              aria-label="Previous tool"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={nextTool}
              className="inline-flex h-10 w-10 items-center justify-center border transition-colors"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-primary)',
              }}
              aria-label="Next tool"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Rotating 3-Card Technical Window */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleTools.map((tool, slotIdx) => (
              <motion.article
                key={tool.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between border p-6 transition-colors duration-200 hover:border-[var(--accent-bright)]"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: slotIdx === 0 ? 'var(--border-accent)' : 'var(--border-hairline)',
                }}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className="flex h-12 w-12 items-center justify-center border"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: 'var(--border-hairline)',
                      }}
                    >
                      <ToolGlyph id={tool.id} color={accentStroke} />
                    </div>
                    <span
                      className="font-mono text-xs tracking-wider"
                      style={{ color: 'var(--accent-bright)' }}
                    >
                      {tool.proficiency}
                    </span>
                  </div>

                  <h4
                    className="mt-5 font-display text-xl font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {tool.name}
                  </h4>
                  <p className="mt-1 font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                    {tool.category}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {tool.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Direct Tool Selector Strip */}
        <div
          className="mt-4 flex flex-wrap items-center gap-2 border p-3"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          {TOOLS_LIST.map((tool, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => {
                  setPaused(true);
                  setActiveIndex(idx);
                }}
                className="px-3 py-1.5 font-mono text-xs whitespace-nowrap shrink-0 transition-colors"
                style={{
                  backgroundColor: isSelected ? 'var(--accent-primary)' : 'transparent',
                  color: isSelected ? '#FFFFFF' : 'var(--text-secondary)',
                }}
              >
                {tool.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Technical Skills — Category Panels (No Fake Percentages) */}
      <div className="mt-16">
        <div className="mb-6">
          <p className="font-mono text-xs tracking-widest" style={{ color: 'var(--accent-bright)' }}>
            CAPABILITY MATRIX
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
            Technical Skills
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <div
              key={cat.id}
              className={`border p-6 transition-colors duration-200 hover:border-[var(--border-accent)] ${idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''}`}
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div
                className="mb-4 border-b pb-3"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <p className="font-mono text-xs" style={{ color: 'var(--accent-bright)' }}>
                  {cat.subtitle}
                </p>
                <h4
                  className="mt-1 font-display text-lg font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {cat.title}
                </h4>
              </div>

              <ul className="space-y-2.5">
                {cat.items.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-start gap-2.5 text-sm"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <span
                      className="mt-2 h-1 w-1 shrink-0"
                      style={{ backgroundColor: 'var(--accent-bright)' }}
                      aria-hidden="true"
                    />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
