import React, { memo } from 'react';
import { Card, Row, Col } from 'react-bootstrap';

export const ProjectCard = memo(({ project, onSelectDetails }) => {
  const isFlagship = Boolean(project.flagship && project.featureGroups?.length);

  return (
    <Card className={`tech-card h-100 p-4 d-flex flex-column justify-content-between ${isFlagship ? 'project-card-flagship' : ''}`}>
      <div>
        <div className="d-flex align-items-center justify-content-between mb-3 gap-2 flex-wrap">
          <span className="font-mono small fw-semibold text-navy-accent">
            <i className={`bi ${isFlagship ? 'bi-layers-fill' : 'bi-folder2-open'} me-2`} aria-hidden="true"></i>
            {project.category || 'Web Application'}
          </span>
          {project.featured && (
            <span className="tech-badge py-1 px-2" style={{ fontSize: '0.7rem' }}>
              {isFlagship ? 'Featured Full-Stack' : 'Featured'}
            </span>
          )}
        </div>

        <h3 className={`${isFlagship ? 'h4' : 'h5'} fw-bold mb-2`} style={{ color: 'var(--text-main)' }}>
          {project.title}
        </h3>

        <p className="small mb-4" style={{ color: 'var(--text-muted)', lineHeight: '1.68', fontSize: isFlagship ? '0.96rem' : '0.925rem' }}>
          {project.description}
        </p>

        {/* Structured Feature Pillars Preview for Flagship Projects */}
        {isFlagship && (
          <Row className="g-3 mb-4">
            {project.featureGroups.map((group) => (
              <Col key={group.title} md={4}>
                <div className="project-pillar-card h-100 p-3">
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <i className={`bi ${group.icon} text-navy-accent`} aria-hidden="true"></i>
                    <h4 className="h6 fw-bold mb-0" style={{ color: 'var(--text-main)', fontSize: '0.88rem' }}>
                      {group.title}
                    </h4>
                  </div>
                  <p className="small mb-0" style={{ color: 'var(--text-muted)', lineHeight: '1.55', fontSize: '0.82rem' }}>
                    {group.summary}
                  </p>
                </div>
              </Col>
            ))}
          </Row>
        )}
      </div>

      <div>
        <div className="d-flex flex-wrap gap-1 mb-4">
          {project.tags.map((tag) => (
            <span key={tag} className="tech-badge-soft">
              {tag}
            </span>
          ))}
        </div>

        <div className="pt-3 project-actions" style={{ borderTop: '1px solid var(--border-color)' }}>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-navy btn-sm project-action-btn d-inline-flex align-items-center justify-content-center gap-2 font-mono"
            aria-label={`View source code for ${project.title} on GitHub`}
          >
            <i className="bi bi-github fs-6" aria-hidden="true"></i>
            <span>View Code</span>
          </a>

          <span
            className="project-demo-tooltip-wrap project-action-btn"
            title="Deployment coming soon"
          >
            <button
              type="button"
              disabled
              className="btn btn-sm btn-demo-soon w-100 d-inline-flex align-items-center justify-content-center gap-1 font-mono"
              title="Deployment coming soon"
              aria-label={`Live demo for ${project.title} coming soon`}
            >
              <i className="bi bi-globe2" aria-hidden="true"></i>
              <span>View Demo</span>
              <span className="demo-soon-dot" aria-hidden="true">·</span>
              <span className="demo-soon-label">Coming Soon</span>
            </button>
          </span>

          {project.featureGroups?.length > 0 && (
            <button
              type="button"
              onClick={() => onSelectDetails?.(project)}
              className="btn btn-outline-navy btn-sm project-action-btn d-inline-flex align-items-center justify-content-center gap-2 font-mono"
              aria-label={`Explore detailed features of ${project.title}`}
            >
              <i className="bi bi-list-check" aria-hidden="true"></i>
              <span>Key Features</span>
            </button>
          )}
        </div>
      </div>
    </Card>
  );
});

ProjectCard.displayName = 'ProjectCard';
