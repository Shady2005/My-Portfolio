import React, { lazy, Suspense, useState, useCallback } from 'react';
import { Spinner } from 'react-bootstrap';
import { HeaderNav } from './components/HeaderNav';
import { FooterShell } from './components/FooterShell';
import { IntroSplash } from './components/IntroSplash';

// Code-split section components for optimal performance
const HeroSection = lazy(() => import('./sections/HeroSection').then((m) => ({ default: m.HeroSection })));
const ProjectsSection = lazy(() => import('./sections/ProjectsSection').then((m) => ({ default: m.ProjectsSection })));
const CertificationsSection = lazy(() => import('./sections/CertificationsSection').then((m) => ({ default: m.CertificationsSection })));
const ResumeSection = lazy(() => import('./sections/ResumeSection').then((m) => ({ default: m.ResumeSection })));
const ContactSection = lazy(() => import('./sections/ContactSection').then((m) => ({ default: m.ContactSection })));

const SectionLoader = () => (
  <div className="py-5 text-center d-flex align-items-center justify-content-center" style={{ minHeight: '300px' }}>
    <Spinner animation="border" role="status" style={{ color: 'var(--accent-primary)' }}>
      <span className="visually-hidden">Loading section...</span>
    </Spinner>
  </div>
);

export function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [introRunId, setIntroRunId] = useState(0);
  const [showSoundPill, setShowSoundPill] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const handleAutoplayBlocked = useCallback(() => {
    setShowSoundPill(true);
  }, []);

  const handleReplayIntro = useCallback(() => {
    setShowSoundPill(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIntroRunId((prev) => prev + 1);
    setShowIntro(true);
  }, []);

  return (
    <div className="app-shell min-vh-100 d-flex flex-column">
      {showIntro && (
        <IntroSplash
          key={introRunId}
          onComplete={handleIntroComplete}
          onAutoplayBlocked={handleAutoplayBlocked}
        />
      )}
      <HeaderNav onReplayIntro={handleReplayIntro} />
      <main className="flex-grow-1" id="main-content">
        <Suspense fallback={<SectionLoader />}>
          <HeroSection />
          <ProjectsSection />
          <CertificationsSection />
          <ResumeSection />
          <ContactSection />
        </Suspense>
      </main>
      <FooterShell />

      {!showIntro && showSoundPill && (
        <div className="intro-sound-pill-wrap" role="region" aria-label="Intro sound replay">
          <button
            type="button"
            className="intro-sound-pill-btn"
            onClick={handleReplayIntro}
          >
            <i className="bi bi-volume-up-fill" style={{ color: '#93C5FD' }} aria-hidden="true"></i>
            <span>Enable Sound / Replay Intro</span>
          </button>
          <button
            type="button"
            className="intro-sound-pill-close"
            onClick={() => setShowSoundPill(false)}
            aria-label="Dismiss sound button"
          >
            <i className="bi bi-x" aria-hidden="true"></i>
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
