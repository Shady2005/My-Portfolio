import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { profileData } from '../data/profileData';
import { CvModal } from '../components/CvModal';

export const HeroSection = () => {
  const [showCvModal, setShowCvModal] = useState(false);

  return (
    <section id="hero" className="hero-section" role="region" aria-labelledby="hero-heading">
      <Container>
        <Row className="align-items-center gy-5 gx-lg-5">
          {/* Left Column: Role Badge, Main Headline, Focused Technical Brief & CTAs */}
          <Col lg={6} className="text-center text-lg-start">
            <div className="hero-left-content mx-auto mx-lg-0">
              <div className="mb-3">
                <span className="hero-role-badge">
                  <i className="bi bi-code-slash" aria-hidden="true"></i>
                  <span>Frontend &amp; Full-Stack Developer</span>
                </span>
              </div>

              <h1 id="hero-heading" className="hero-headline mb-3">
                Shady <span className="hero-headline-accent">Hawwary</span>
              </h1>

              <p className="hero-brief mb-4 mx-auto mx-lg-0">
                <strong>Frontend &amp; Full-Stack Developer</strong> specializing in building modern,
                responsive web interfaces and scalable server-side systems using{' '}
                <strong>React, PHP, Laravel, MySQL, and Networking</strong>. Focused on clean
                architecture, high performance, and polished user experiences.
              </p>

              {/* Action Buttons */}
              <div className="d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start gap-3 mb-4">
                <a
                  href="/Shady_Hawwary_CV.pdf"
                  download="Shady_Hawwary_CV.pdf"
                  className="btn btn-navy font-mono d-inline-flex align-items-center gap-2"
                  aria-label="Download Shady Hawwary CV PDF"
                >
                  <i className="bi bi-download" aria-hidden="true"></i>
                  <span>Download CV</span>
                </a>
                <a
                  href="#projects"
                  className="btn btn-outline-navy font-mono d-inline-flex align-items-center gap-2"
                  aria-label="Navigate to Projects section"
                >
                  <span>View Projects</span>
                  <i className="bi bi-arrow-right" aria-hidden="true"></i>
                </a>
                <button
                  type="button"
                  className="btn btn-outline-navy font-mono d-inline-flex align-items-center gap-2"
                  onClick={() => setShowCvModal(true)}
                  aria-label="Preview Shady Hawwary CV in modal"
                >
                  <i className="bi bi-file-earmark-pdf-fill" aria-hidden="true"></i>
                  <span>Preview CV</span>
                </button>
              </div>

              {/* Social Links */}
              <div className="d-flex align-items-center justify-content-center justify-content-lg-start flex-wrap gap-2 pt-1">
                <span className="small font-mono text-muted me-2">Connect:</span>
                {profileData.socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon-btn"
                    aria-label={`Visit ${profileData.name} on ${social.name}`}
                    title={social.name}
                  >
                    <i className={`bi ${social.icon}`} aria-hidden="true"></i>
                  </a>
                ))}
              </div>
            </div>
          </Col>

          {/* Right Column: Sleek Compact Terminal Window with Integrated Profile Photo */}
          <Col lg={6}>
            <div className="hero-terminal-window mx-auto" aria-label="Developer Profile Terminal">
              <div className="hero-terminal-header">
                <div className="terminal-dots" aria-hidden="true">
                  <span className="terminal-dot terminal-dot-red"></span>
                  <span className="terminal-dot terminal-dot-amber"></span>
                  <span className="terminal-dot terminal-dot-green"></span>
                </div>
                <span className="font-mono hero-terminal-title fw-semibold">
                  shady_alhawwary.sh
                </span>
                <span className="font-mono hero-terminal-badge">
                  zsh
                </span>
              </div>

              <div className="hero-terminal-body">
                {/* Integrated Profile Photo & Terminal Command Bar */}
                <div className="terminal-profile-bar">
                  <div className="terminal-avatar-wrap">
                    <img
                      src="/My Photo.jpeg"
                      alt={profileData.name}
                      width="72"
                      height="72"
                      className="terminal-avatar"
                    />
                    <span className="terminal-status-dot" aria-hidden="true" title="Available"></span>
                  </div>
                  <div className="terminal-profile-meta">
                    <div className="terminal-command-inline">
                      <span className="terminal-prompt-symbol" aria-hidden="true">$</span>
                      <span className="terminal-cmd">whoami</span>
                      <span className="terminal-flag">--profile</span>
                    </div>
                    <div className="terminal-path-label">
                      shady@alhawwary:~/portfolio
                    </div>
                  </div>
                </div>

                {/* Structured Full Profile Details */}
                <div className="terminal-grid">
                  <div className="terminal-entry">
                    <span className="terminal-key">&gt; Name:</span>
                    <span className="terminal-val terminal-val-highlight">
                      {profileData.name}
                    </span>
                  </div>

                  <div className="terminal-entry">
                    <span className="terminal-key">&gt; Age:</span>
                    <span className="terminal-val">{profileData.age}</span>
                  </div>

                  <div className="terminal-entry">
                    <span className="terminal-key">&gt; Education:</span>
                    <span className="terminal-val">{profileData.education}</span>
                  </div>

                  <div className="terminal-entry">
                    <span className="terminal-key">&gt; Role &amp; Stack:</span>
                    <div className="terminal-val">
                      <span>{profileData.roleSpecialization}</span>
                      <div className="terminal-stack-pills" aria-label="Core Technologies">
                        {profileData.stack.map((tech) => (
                          <span key={tech} className="terminal-stack-pill">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="terminal-footer-prompt" aria-hidden="true">
                  <span className="terminal-prompt-symbol">$</span>
                  <span>ready_to_build</span>
                  <span className="terminal-cursor"></span>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>

      {/* CV Modal Preview */}
      <CvModal show={showCvModal} onHide={() => setShowCvModal(false)} />
    </section>
  );
};
