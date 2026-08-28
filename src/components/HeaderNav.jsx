import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';

export const HeaderNav = () => {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('shady_portfolio_theme');
    if (savedTheme) return savedTheme;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });

  const [activeSection, setActiveSection] = useState('hero');
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('shady_portfolio_theme', theme);
  }, [theme]);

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
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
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
      className="py-2"
      style={{
        backgroundColor: 'var(--nav-bg)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border-color)',
        transition: 'background-color 0.3s ease, border-color 0.3s ease'
      }}
    >
      <Container className="d-flex align-items-center justify-content-between">
        <Navbar.Brand
          href="#hero"
          onClick={handleNavClick}
          className="fw-bold fs-5 font-mono d-flex align-items-center gap-1.5 text-nowrap my-0 py-0"
          style={{ color: 'var(--text-main)' }}
        >
          <span className="text-info">&lt;</span>ShadyHawwary <span className="text-info">/&gt;</span>
        </Navbar.Brand>

        <Navbar.Toggle
          aria-controls="main-navbar-nav"
          className="border-0 shadow-none p-0 text-light focus-ring ms-auto"
          aria-label="Toggle navigation menu"
        >
          <div
            className="d-flex align-items-center justify-content-center px-2 py-1 rounded-3"
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-color)'
            }}
          >
            <i className={`bi ${expanded ? 'bi-x-lg' : 'bi-list'} fs-3`} style={{ color: 'var(--accent-cyan)' }}></i>
          </div>
        </Navbar.Toggle>

        <Navbar.Collapse id="main-navbar-nav">
          <Nav className="ms-auto align-items-center nav-desktop-gap pt-3 pt-md-0">
            <Nav.Link
              href="#hero"
              onClick={handleNavClick}
              className={`nav-link-custom text-nowrap px-2 py-2 py-md-1 fw-medium ${activeSection === 'hero' ? 'active text-info' : ''}`}
            >
              About
            </Nav.Link>
            <Nav.Link
              href="#projects"
              onClick={handleNavClick}
              className={`nav-link-custom text-nowrap px-2 py-2 py-md-1 fw-medium ${activeSection === 'projects' ? 'active text-info' : ''}`}
            >
              Projects
            </Nav.Link>
            <Nav.Link
              href="#certifications"
              onClick={handleNavClick}
              className={`nav-link-custom text-nowrap px-2 py-2 py-md-1 fw-medium ${activeSection === 'certifications' ? 'active text-info' : ''}`}
            >
              Credentials &amp; Experience
            </Nav.Link>
            <Nav.Link
              href="#resume"
              onClick={handleNavClick}
              className={`nav-link-custom text-nowrap px-2 py-2 py-md-1 fw-medium ${activeSection === 'resume' ? 'active text-info' : ''}`}
            >
              Resume / CV
            </Nav.Link>
            <Nav.Link
              href="#contact"
              onClick={handleNavClick}
              className={`nav-link-custom text-nowrap px-2 py-2 py-md-1 fw-medium ${activeSection === 'contact' ? 'active text-info' : ''}`}
            >
              Contact
            </Nav.Link>
            <Button
              variant="outline-tech"
              size="sm"
              onClick={() => {
                toggleTheme();
                handleNavClick();
              }}
              className="font-mono text-nowrap d-inline-flex align-items-center justify-content-center gap-1.5 w-100 w-md-auto mt-2 mt-md-0 py-1.5 px-2.5"
              style={{ fontSize: '0.825rem' }}
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? (
                <>
                  <i className="bi bi-sun-fill text-warning"></i> Light Mode
                </>
              ) : (
                <>
                  <i className="bi bi-moon-stars-fill text-info"></i> Dark Mode
                </>
              )}
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

