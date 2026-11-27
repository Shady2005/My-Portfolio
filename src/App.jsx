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

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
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
    </div>
  );
}

export default App;
