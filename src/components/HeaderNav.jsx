import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';

const STORAGE_KEY = 'shady_portfolio_theme';

const getSystemScheme = () => {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
};

const getStoredScheme = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'light' || saved === 'dark' ? saved : null;
  } catch {
    return null;
  }
};

const applyThemeToDocument = (override, resolvedScheme) => {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.content = override ?? 'light dark';
  }
  document.documentElement.setAttribute('data-theme', resolvedScheme);
};

export const HeaderNav = ({ onReplayIntro }) => {
  const [override, setOverride] = useState(() => getStoredScheme());
  const [systemScheme, setSystemScheme] = useState(() => getSystemScheme());
  const [activeSection, setActiveSection] = useState('hero');
  const [expanded, setExpanded] = useState(false);

  const resolvedTheme = override ?? systemScheme;

  useEffect(() => {
    applyThemeToDocument(override, resolvedTheme);
  }, [override, resolvedTheme]);

  // Listen for OS color-scheme changes and cross-tab localStorage updates
  useEffect(() => {
    const mediaQuery = window.matchMedia?.('(prefers-color-scheme: dark)');
    const handleMediaChange = (event) => {
      setSystemScheme(event.matches ? 'dark' : 'light');
    };
    const handleStorageChange = (event) => {
      if (event.key === STORAGE_KEY) {
        const next = event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : null;
        setOverride(next);
      }
    };

    mediaQuery?.addEventListener('change', handleMediaChange);
    window.addEventListener('storage', handleStorageChange);

    return () => {
      mediaQuery?.removeEventListener('change', handleMediaChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  useEffect(() => {
    const sectionIds = ['hero', 'projects', 'certifications', 'resume', 'contact'];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
      }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => {
      sections.forEach((sec) => observer.unobserve(sec));
    };
  }, []);

  const toggleTheme = () => {
    const target = resolvedTheme === 'dark' ? 'light' : 'dark';
    const currentSystem = getSystemScheme();

    if (target === currentSystem) {
      setOverride(null);
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors if blocked
      }
    } else {
      setOverride(target);
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // Ignore storage errors if blocked
      }
    }
  };

  const handleNavClick = () => {
    setExpanded(false);
  };

  return (
    <Navbar
      expand="md"
      expanded={expanded}
      onToggle={(nextExpanded) => setExpanded(nextExpanded)}
      fixed="top"
      className="py-2 portfolio-navbar"
    >
      <Container className="d-flex align-items-center justify-content-between">
        <Navbar.Brand
          href="#hero"
          onClick={(e) => {
            handleNavClick();
            if (onReplayIntro) {
              e.preventDefault();
              onReplayIntro();
            }
          }}
          title="Replay Intro"
          className="fw-bold fs-5 font-mono d-flex align-items-center gap-1 text-nowrap my-0 py-0 navbar-brand-navy"
        >
          <span className="nav-bracket">&lt;</span>ShadyHawwary <span className="nav-bracket">/&gt;</span>
        </Navbar.Brand>

        <Navbar.Toggle
          aria-controls="main-navbar-nav"
          className="border-0 shadow-none p-0 ms-auto"
          aria-label="Toggle navigation menu"
        >
          <div className="d-flex align-items-center justify-content-center px-2 py-1 rounded-3 nav-hamburger-box">
            <i className={`bi ${expanded ? 'bi-x-lg' : 'bi-list'} fs-3`} aria-hidden="true"></i>
          </div>
        </Navbar.Toggle>

        <Navbar.Collapse id="main-navbar-nav">
          <Nav className="ms-auto align-items-center nav-desktop-gap pt-3 pt-md-0">
            <Nav.Link
              href="#hero"
              onClick={handleNavClick}
              className={`nav-link-custom text-nowrap px-2 py-2 py-md-1 fw-medium ${activeSection === 'hero' ? 'active' : ''}`}
            >
              About
            </Nav.Link>
            <Nav.Link
              href="#projects"
              onClick={handleNavClick}
              className={`nav-link-custom text-nowrap px-2 py-2 py-md-1 fw-medium ${activeSection === 'projects' ? 'active' : ''}`}
            >
              Projects
            </Nav.Link>
            <Nav.Link
              href="#certifications"
              onClick={handleNavClick}
              className={`nav-link-custom text-nowrap px-2 py-2 py-md-1 fw-medium ${activeSection === 'certifications' ? 'active' : ''}`}
            >
              Credentials &amp; Experience
            </Nav.Link>
            <Nav.Link
              href="#resume"
              onClick={handleNavClick}
              className={`nav-link-custom text-nowrap px-2 py-2 py-md-1 fw-medium ${activeSection === 'resume' ? 'active' : ''}`}
            >
              Resume / CV
            </Nav.Link>
            <Nav.Link
              href="#contact"
              onClick={handleNavClick}
              className={`nav-link-custom text-nowrap px-2 py-2 py-md-1 fw-medium ${activeSection === 'contact' ? 'active' : ''}`}
            >
              Contact
            </Nav.Link>
            <Button
              type="button"
              variant="link"
              size="sm"
              onClick={() => {
                toggleTheme();
                handleNavClick();
              }}
              className="nav-theme-btn text-decoration-none font-mono text-nowrap d-inline-flex align-items-center justify-content-center gap-2 w-100 w-md-auto mt-2 mt-md-0 py-1 px-3"
              style={{ fontSize: '0.825rem' }}
              aria-label={resolvedTheme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {resolvedTheme === 'dark' ? (
                <>
                  <i className="bi bi-sun-fill" style={{ color: '#FDE047' }} aria-hidden="true"></i>
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <i className="bi bi-moon-stars-fill" style={{ color: '#93C5FD' }} aria-hidden="true"></i>
                  <span>Dark Mode</span>
                </>
              )}
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};
