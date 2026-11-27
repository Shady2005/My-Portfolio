import React, { memo } from 'react';
import { Card } from 'react-bootstrap';

export const ProjectCard = memo(({ project }) => {
  return (
    <Card className="tech-card h-100 p-4 d-flex flex-column justify-content-between">
      <div>
        <div className="d-flex align-items-center justify-content-between mb-3 gap-2">
          <span className="font-mono small fw-semibold text-navy-accent">
            <i className="bi bi-folder2-open me-2" aria-hidden="true"></i>Web Application
          </span>
          {project.featured && (
            <span className="tech-badge py-1 px-2" style={{ fontSize: '0.7rem' }}>
              Featured
            </span>
          )}
        </div>
        <h3 className="h5 fw-bold mb-2" style={{ color: 'var(--text-main)' }}>
          {project.title}
        </h3>
        <p className="small mb-4" style={{ color: 'var(--text-muted)', lineHeight: '1.65', fontSize: '0.925rem' }}>
          {project.description}
        </p>
      </div>

      <div>
        <div className="d-flex flex-wrap gap-1 mb-4">
          {project.tags.map((tag) => (
            <span key={tag} className="tech-badge-soft">
              {tag}
            </span>
          ))}
        </div>

        <div className="pt-3" style={{ borderTop: '1px solid var(--border-color)' }}>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-navy btn-sm w-100 text-center d-flex align-items-center justify-content-center gap-2 font-mono py-2"
            aria-label={`View source code for ${project.title} on GitHub`}
          >
            <i className="bi bi-github fs-6" aria-hidden="true"></i> View Code
          </a>
        </div>
      </div>
    </Card>
  );
});

ProjectCard.displayName = 'ProjectCard';
