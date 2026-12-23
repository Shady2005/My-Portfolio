import React, { useState } from 'react';
import { Container, Row, Col, Badge, Modal, Button } from 'react-bootstrap';
import { projectsData } from '../data/projectsData';
import { ProjectCard } from '../components/ProjectCard';

export const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleClose = () => setSelectedProject(null);

  return (
    <section id="projects" className="section-wrapper" role="region" aria-labelledby="projects-heading">
      <Container>
        <div className="text-center mb-5">
          <Badge className="tech-badge mb-2">Portfolio</Badge>
          <h2 id="projects-heading" className="display-6 fw-bold mb-3" style={{ color: 'var(--text-main)' }}>
            Featured Projects &amp; Applications
          </h2>
          <p className="text-muted mx-auto" style={{ maxWidth: '640px', fontSize: '1.05rem' }}>
            Full-stack platforms, responsive web applications, relational database architectures, and collaborative software systems.
          </p>
        </div>
        <Row className="g-4">
          {projectsData.map((project) => (
            <Col
              key={project.id}
              xs={12}
              md={project.flagship ? 12 : 6}
              lg={project.flagship ? 12 : 4}
            >
              <ProjectCard project={project} onSelectDetails={setSelectedProject} />
            </Col>
          ))}
        </Row>
      </Container>

      {/* Project Detailed Features Modal */}
      <Modal
        show={!!selectedProject}
        onHide={handleClose}
        centered
        size="lg"
        scrollable
        contentClassName="project-modal-content"
        aria-labelledby="project-modal-title"
      >
        {selectedProject && (
          <>
            <Modal.Header closeButton style={{ borderBottom: '1px solid var(--border-color)' }} className="py-3">
              <div>
                <span className="font-mono small fw-semibold text-navy-accent d-block mb-1">
                  {selectedProject.category || 'Full-Stack Web Application'}
                </span>
                <Modal.Title id="project-modal-title" className="h5 fw-bold mb-0" style={{ color: 'var(--text-main)' }}>
                  {selectedProject.title}
                </Modal.Title>
              </div>
            </Modal.Header>
            <Modal.Body className="p-4">
              <p className="small mb-3" style={{ color: 'var(--text-muted)', lineHeight: '1.7', fontSize: '0.95rem' }}>
                {selectedProject.description}
              </p>

              <div className="d-flex flex-wrap gap-1 mb-4">
                {selectedProject.tags.map((tag) => (
                  <span key={tag} className="tech-badge-soft">
                    {tag}
                  </span>
                ))}
              </div>

              {selectedProject.featureGroups?.map((group, idx) => (
                <div
                  key={group.title}
                  className={`project-pillar-card p-3 ${idx < selectedProject.featureGroups.length - 1 ? 'mb-3' : ''}`}
                >
                  <h4 className="h6 fw-bold mb-2 d-flex align-items-center gap-2" style={{ color: 'var(--text-main)' }}>
                    <i className={`bi ${group.icon} text-navy-accent`} aria-hidden="true"></i>
                    <span>{group.title}</span>
                  </h4>
                  <ul className="mb-0 ps-3 small" style={{ color: 'var(--text-muted)', lineHeight: '1.65' }}>
                    {group.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className={bIdx < group.bullets.length - 1 ? 'mb-2' : ''}>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </Modal.Body>
            <Modal.Footer
              style={{ borderTop: '1px solid var(--border-color)' }}
              className="py-3 d-flex justify-content-between flex-wrap gap-2"
            >
              <div className="d-flex flex-wrap gap-2">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm btn-navy font-mono d-inline-flex align-items-center gap-2"
                >
                  <i className="bi bi-github" aria-hidden="true"></i>
                  <span>View Code</span>
                </a>
                <span title="Deployment coming soon" className="project-demo-tooltip-wrap">
                  <button
                    type="button"
                    disabled
                    className="btn btn-sm btn-demo-soon font-mono d-inline-flex align-items-center gap-1"
                    title="Deployment coming soon"
                  >
                    <i className="bi bi-globe2" aria-hidden="true"></i>
                    <span>View Demo · Coming Soon</span>
                  </button>
                </span>
              </div>
              <Button variant="link" size="sm" className="btn-outline-navy text-decoration-none font-mono px-3 py-1" onClick={handleClose}>
                Close
              </Button>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </section>
  );
};
