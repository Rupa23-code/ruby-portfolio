import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import type { SecurityMode } from './data/portfolioData';
import { TerminalIntro } from './components/TerminalIntro';
import { CommandPalette } from './components/CommandPalette';
import { SecurityBackground } from './components/SecurityBackground';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificatesSection } from './components/CertificatesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [mode, setMode] = useState<SecurityMode>(() => {
    try {
      const stored = localStorage.getItem('rupasri_security_mode');
      return stored === 'blue' ? 'blue' : 'red';
    } catch {
      return 'red';
    }
  });

  const [showIntro, setShowIntro] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('rupasri_intro_seen') !== 'true';
    } catch {
      return true;
    }
  });

  const [consoleOpen, setConsoleOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (mode === 'red') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('rupasri_security_mode', mode);
    } catch {}
  }, [mode]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setConsoleOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setConsoleOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleDismissIntro = useCallback(() => {
    setShowIntro(false);
    try {
      sessionStorage.setItem('rupasri_intro_seen', 'true');
    } catch {}
  }, []);

  const handleReplayIntro = useCallback(() => {
    setShowIntro(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip">
        <TerminalIntro visible={showIntro} mode={mode} onComplete={handleDismissIntro} />
        <CommandPalette
          open={consoleOpen}
          onClose={() => setConsoleOpen(false)}
          mode={mode}
          onToggleMode={setMode}
          onReplayIntro={handleReplayIntro}
        />
        <SecurityBackground mode={mode} />

        <Navbar />

        <main>
          <HeroSection
            mode={mode}
            onToggleMode={setMode}
            onOpenConsole={() => setConsoleOpen(true)}
          />
          <AboutSection mode={mode} />
          <EducationSection />
          <ExperienceSection />
          <ProjectsSection />
          <CertificatesSection />
          <ContactSection />
        </main>

        <Footer
          onReplayIntro={handleReplayIntro}
          onOpenConsole={() => setConsoleOpen(true)}
        />
      </div>
    </MotionConfig>
  );
}
