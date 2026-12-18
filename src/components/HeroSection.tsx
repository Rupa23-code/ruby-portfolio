import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, Download, ImagePlus, RotateCcw, Shield, Terminal } from 'lucide-react';
import { HERO_MEDIA, PROFILE_INFO, RESUME_FILE, type SecurityMode } from '../data/portfolioData';

interface HeroSectionProps {
  mode: SecurityMode;
  onToggleMode: (next: SecurityMode) => void;
}

const HUD_LABELS_COMMON = [
  { label: 'VAPT', position: 'top-4 left-4' },
  { label: 'WEB SECURITY', position: 'top-4 right-4' },
  { label: 'NETWORK ANALYSIS', position: 'bottom-20 left-4' },
  { label: 'SECURITY RESEARCH', position: 'bottom-20 right-4' },
];

export function HeroSection({ mode, onToggleMode }: HeroSectionProps) {
  const [customRedSrc, setCustomRedSrc] = useState<string | null>(() => {
    try {
      return localStorage.getItem('rupasri_hero_red');
    } catch {
      return null;
    }
  });
  const [customBlueSrc, setCustomBlueSrc] = useState<string | null>(() => {
    try {
      return localStorage.getItem('rupasri_hero_blue');
    } catch {
      return null;
    }
  });
  const [imageError, setImageError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeMedia = mode === 'red' ? HERO_MEDIA.red : HERO_MEDIA.blue;
  const currentSrc =
    mode === 'red' ? customRedSrc || HERO_MEDIA.red.src : customBlueSrc || HERO_MEDIA.blue.src;

  const hasCustomImage = mode === 'red' ? Boolean(customRedSrc) : Boolean(customBlueSrc);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const allowedTypes = ['image/png', 'image/jpeg', 'image/webp', 'image/avif'];
    if (!allowedTypes.includes(file.type) || file.size > 5 * 1024 * 1024) {
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string' && reader.result.startsWith('data:image/')) {
        setImageError(false);
        if (mode === 'red') {
          setCustomRedSrc(reader.result);
          try {
            localStorage.setItem('rupasri_hero_red', reader.result);
          } catch {
            // ignore storage quota errors
          }
        } else {
          setCustomBlueSrc(reader.result);
          try {
            localStorage.setItem('rupasri_hero_blue', reader.result);
          } catch {
            // ignore storage quota errors
          }
        }
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const resetCustomPhoto = () => {
    setImageError(false);
    if (mode === 'red') {
      setCustomRedSrc(null);
      try {
        localStorage.removeItem('rupasri_hero_red');
      } catch {}
    } else {
      setCustomBlueSrc(null);
      try {
        localStorage.removeItem('rupasri_hero_blue');
      } catch {}
    }
  };

  return (
    <section id="home" className="relative z-10 mx-auto max-w-6xl px-4 pt-6 pb-16 sm:px-6 lg:px-8 lg:pt-10 lg:pb-24">
      {/* Tactile Security Mode Access Switch & Security Status Bar */}
      <div
        className="mb-8 flex flex-col gap-4 border p-4 sm:flex-row sm:items-center sm:justify-between"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex flex-wrap items-center gap-4">
          <span
            className="font-mono text-xs tracking-wider"
            style={{ color: 'var(--text-secondary)' }}
          >
            SECURITY ACCESS MODE
          </span>

          <div
            role="group"
            aria-label="Security Mode Theme Switcher"
            className="relative inline-flex items-center border p-1"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-accent)',
            }}
          >
            <button
              type="button"
              onClick={() => {
                setImageError(false);
                onToggleMode('red');
              }}
              aria-pressed={mode === 'red'}
              className="relative z-10 px-3.5 py-1.5 font-mono text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors duration-200"
              style={{
                color: mode === 'red' ? '#F5EDEF' : 'var(--text-secondary)',
                backgroundColor: mode === 'red' ? '#B51F3A' : 'transparent',
              }}
            >
              RED TEAM · DARK
            </button>
            <button
              type="button"
              onClick={() => {
                setImageError(false);
                onToggleMode('blue');
              }}
              aria-pressed={mode === 'blue'}
              className="relative z-10 px-3.5 py-1.5 font-mono text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors duration-200"
              style={{
                color: mode === 'blue' ? '#FFFEFA' : 'var(--text-secondary)',
                backgroundColor: mode === 'blue' ? '#142641' : 'transparent',
              }}
            >
              BLUE TEAM · LIGHT
            </button>
          </div>
        </div>

        {/* Security Status Panel */}
        <div
          className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs tabular-nums"
          style={{ color: 'var(--text-secondary)' }}
        >
          <span>
            PROFILE: <strong style={{ color: 'var(--text-primary)' }}>ACTIVE</strong>
          </span>
          <span aria-hidden="true">/</span>
          <span>
            SPECIALIZATION: <strong style={{ color: 'var(--text-primary)' }}>VAPT</strong>
          </span>
          <span aria-hidden="true">/</span>
          <span>
            RESEARCH: <strong style={{ color: 'var(--text-primary)' }}>ONGOING</strong>
          </span>
          <span aria-hidden="true">/</span>
          <span>
            MODE:{' '}
            <strong style={{ color: 'var(--accent-bright)' }}>
              {mode === 'red' ? 'RED TEAM' : 'BLUE TEAM'}
            </strong>
          </span>
        </div>
      </div>

      {/* Split-Screen Cinematic Hero — Portrait sits directly next to Name */}
      <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-12 lg:gap-10">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between border p-6 sm:col-span-7 sm:p-8 lg:p-10"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div>
            <div
              className="mb-6 inline-flex items-center gap-2.5 border px-3 py-1.5 font-mono text-xs tracking-wider"
              style={{
                borderColor: 'var(--border-accent)',
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
              }}
            >
              <Shield className="h-3.5 w-3.5" style={{ color: 'var(--accent-bright)' }} />
              <span>{PROFILE_INFO.statusLabel}</span>
            </div>

            {/* Name row with inline portrait on ultra-narrow (<640px) screens so image stays next to name */}
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h1
                  className="font-display text-3xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
                  style={{ color: 'var(--text-primary)', lineHeight: 1.04 }}
                >
                  {PROFILE_INFO.brandMark}
                </h1>

                <div
                  className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tracking-wider sm:mt-4 sm:text-sm"
                  style={{ color: 'var(--accent-bright)' }}
                >
                  <span>CYBERSECURITY RESEARCHER</span>
                  <span aria-hidden="true">·</span>
                  <span>VAPT ANALYST</span>
                </div>
              </div>

              {/* Compact side-by-side portrait only for <640px mobile */}
              <div
                className="relative h-28 w-24 shrink-0 overflow-hidden border sm:hidden"
                style={{
                  backgroundColor: mode === 'red' ? '#090607' : '#142641',
                  borderColor: 'var(--border-accent)',
                }}
              >
                {!imageError ? (
                  <img
                    src={currentSrc}
                    alt={activeMedia.alt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <Terminal className="h-6 w-6" style={{ color: 'var(--accent-bright)' }} />
                  </div>
                )}
              </div>
            </div>

            <p
              className="mt-6 font-display text-xl font-medium sm:text-2xl"
              style={{ color: 'var(--text-primary)' }}
            >
              “{PROFILE_INFO.tagline}”
            </p>

            <p
              className="mt-4 max-w-xl text-base leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {PROFILE_INFO.heroDescription}
            </p>
          </div>

          <div className="mt-10">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex min-h-[44px] items-center gap-2 px-5 py-3 font-mono text-xs font-semibold tracking-wider text-white whitespace-nowrap shrink-0 transition-transform duration-200 hover:-translate-y-0.5"
                style={{ backgroundColor: 'var(--accent-primary)' }}
              >
                <span>EXPLORE MY WORK</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>

              <a
                href={RESUME_FILE.url}
                download={RESUME_FILE.downloadName}
                className="inline-flex min-h-[44px] items-center gap-2 border px-5 py-3 font-mono text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors duration-200"
                style={{
                  borderColor: 'var(--border-accent)',
                  backgroundColor: 'var(--bg-elevated)',
                  color: 'var(--text-primary)',
                }}
              >
                <Download className="h-3.5 w-3.5" style={{ color: 'var(--accent-bright)' }} />
                <span>DOWNLOAD RESUME</span>
              </a>

              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="inline-flex min-h-[44px] items-center border px-4 py-3 font-mono text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors duration-200"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'transparent',
                  color: 'var(--text-primary)',
                }}
              >
                <span>ACCESS MY PROFILE</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex min-h-[44px] items-center px-3 py-3 font-mono text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
                style={{ color: 'var(--accent-bright)' }}
              >
                [ LET&apos;S CONNECT ]
              </button>
            </div>

            <div
              className="mt-8 grid grid-cols-2 gap-4 border-t pt-6 sm:grid-cols-3"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div>
                <p className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                  ACADEMIC TRACK
                </p>
                <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                  B.E. Cyber Security
                </p>
              </div>
              <div>
                <p className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                  CORE FOCUS
                </p>
                <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Web &amp; VAPT Research
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                  BASE LOCATION
                </p>
                <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Chennai, India
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column — Dominant Editorial Masked Portrait Next to Name (sm+) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative hidden min-h-[520px] overflow-hidden border sm:col-span-5 sm:block lg:min-h-[580px]"
          style={{
            backgroundColor: mode === 'red' ? '#090607' : '#142641',
            borderColor: 'var(--border-accent)',
            boxShadow: `0 24px 70px -18px var(--glow-accent)`,
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${mode}-${currentSrc}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0"
            >
              {!imageError ? (
                <img
                  src={currentSrc}
                  alt={activeMedia.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                  <Terminal className="mb-3 h-10 w-10" style={{ color: 'var(--accent-bright)' }} />
                  <p className="font-mono text-xs" style={{ color: '#F5EDEF' }}>
                    {activeMedia.caption}
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Measured Contrast & Ambient Rim Scrims */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                mode === 'red'
                  ? 'linear-gradient(180deg, rgba(23,8,12,0.35) 0%, rgba(9,6,7,0.08) 40%, rgba(9,6,7,0.92) 100%)'
                  : 'linear-gradient(180deg, rgba(20,38,65,0.28) 0%, rgba(20,38,65,0.05) 42%, rgba(20,38,65,0.90) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              boxShadow:
                mode === 'red'
                  ? 'inset 0 0 80px rgba(181, 31, 58, 0.32)'
                  : 'inset 0 0 80px rgba(71, 133, 217, 0.28)',
            }}
          />

          {/* Subtle Corner HUD Technical Markers */}
          {HUD_LABELS_COMMON.map((hud) => (
            <div
              key={hud.label}
              aria-hidden="true"
              className={`pointer-events-none absolute ${hud.position} border px-2.5 py-1 font-mono text-[11px] tracking-widest backdrop-blur-sm`}
              style={{
                backgroundColor:
                  mode === 'red' ? 'rgba(23, 8, 12, 0.72)' : 'rgba(20, 38, 65, 0.76)',
                borderColor:
                  mode === 'red' ? 'rgba(229, 57, 80, 0.38)' : 'rgba(71, 133, 217, 0.45)',
                color: '#F5EDEF',
              }}
            >
              {hud.label}
            </div>
          ))}

          {/* Bottom Portrait Frame Identity Bar + Replaceable Photo Control */}
          <div
            className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t px-4 py-3 backdrop-blur-md"
            style={{
              backgroundColor:
                mode === 'red' ? 'rgba(23, 8, 12, 0.84)' : 'rgba(20, 38, 65, 0.86)',
              borderColor:
                mode === 'red' ? 'rgba(229, 57, 80, 0.32)' : 'rgba(71, 133, 217, 0.36)',
            }}
          >
            <div>
              <p className="font-mono text-[11px] tracking-wider text-white/90">
                {mode === 'red' ? 'RED TEAM // OFFENSIVE MINDSET' : 'BLUE TEAM // DEFENSIVE IMPACT'}
              </p>
              <p className="font-mono text-[11px] text-white/65">
                {PROFILE_INFO.altTagline}
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="sr-only"
                aria-label="Upload custom hero portrait"
              />
              {hasCustomImage && (
                <button
                  type="button"
                  onClick={resetCustomPhoto}
                  title="Restore default portrait"
                  aria-label="Restore default portrait"
                  className="inline-flex h-8 w-8 items-center justify-center border border-white/25 text-white/85 transition-colors hover:bg-white/10"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Replace hero portrait"
                aria-label="Replace hero portrait"
                className="inline-flex h-8 items-center gap-1.5 border border-white/25 px-2.5 font-mono text-[11px] text-white/90 transition-colors hover:bg-white/10"
              >
                <ImagePlus className="h-3.5 w-3.5" />
                <span className="hidden lg:inline">Swap</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
