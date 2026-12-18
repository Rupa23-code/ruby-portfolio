import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'certificates', label: 'CERTIFICATES' },
  { id: 'contact', label: 'CONTACT' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavigate = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-300"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 88%, transparent)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavigate('home');
          }}
          className="font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0 transition-opacity hover:opacity-85"
          style={{ color: 'var(--text-primary)' }}
        >
          {PROFILE_INFO.brandMark}
        </a>

        {/* Zone 2: Single-line Security-Inspired Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavigate(item.id);
              }}
              className="group relative py-1 font-mono text-xs tracking-wider whitespace-nowrap shrink-0 transition-colors duration-150"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span
                className="mr-1 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                style={{ color: 'var(--accent-bright)' }}
                aria-hidden="true"
              >
                [
              </span>
              <span className="transition-colors duration-150 group-hover:text-[var(--text-primary)]">
                {item.label}
              </span>
              <span
                className="ml-1 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                style={{ color: 'var(--accent-bright)' }}
                aria-hidden="true"
              >
                ]
              </span>
              <span
                className="absolute inset-x-1 bottom-0 h-[1px] origin-left scale-x-0 transition-transform duration-200 group-hover:scale-x-100"
                style={{ backgroundColor: 'var(--accent-bright)' }}
                aria-hidden="true"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate('contact');
            }}
            className="hidden sm:inline-flex items-center border px-4 py-2 font-mono text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5"
            style={{
              borderColor: 'var(--border-accent)',
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-primary)',
            }}
          >
            [ INITIATE CONTACT ]
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border lg:hidden"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-primary)',
            }}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="border-t px-4 py-4 lg:hidden"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(item.id);
                }}
                className="flex min-h-[44px] items-center justify-between border-b px-2 font-mono text-xs tracking-wider"
                style={{
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                }}
              >
                <span>{item.label}</span>
                <span style={{ color: 'var(--accent-bright)' }}>→</span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
