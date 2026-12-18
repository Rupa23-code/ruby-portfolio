import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import type { SecurityMode } from './data/portfolioData';
import { CustomCursor } from './components/CustomCursor';
import { TerminalIntro } from './components/TerminalIntro';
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
        <CustomCursor mode={mode} />
        <TerminalIntro visible={showIntro} mode={mode} onComplete={handleDismissIntro} />
        <SecurityBackground mode={mode} />

        <Navbar />

        <main>
          <HeroSection mode={mode} onToggleMode={setMode} />
          <AboutSection mode={mode} />
          <EducationSection />
          <ExperienceSection />
          <ProjectsSection />
          <CertificatesSection />
          <ContactSection />
        </main>

        <Footer onReplayIntro={handleReplayIntro} />
      </div>
    </MotionConfig>
  );
}
