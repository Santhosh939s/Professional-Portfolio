import { useEffect } from 'react';
import { X, ExternalLink, GitBranch, Layers, Cpu, Sparkles } from 'lucide-react';

/**
 * Full-screen glassmorphic modal displaying a project's problem statement,
 * complete tech stack, operational architecture, and engineering highlights.
 */
export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="project-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="project-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="project-modal-header">
          <div>
            <div className="project-modal-meta">
              <span>#{project.id}</span>
              <span>·</span>
              <span>{project.domain}</span>
            </div>
            <h2 id="project-modal-title" className="project-modal-title">
              {project.name}
            </h2>
          </div>
          <button
            type="button"
            className="project-modal-close"
            onClick={onClose}
            aria-label="Close project architecture details"
          >
            <X size={20} />
          </button>
        </div>

        <div className="project-modal-body">
          <div className="project-modal-section">
            <h3 className="project-modal-subtitle">
              <Sparkles size={15} /> Problem Statement & Purpose
            </h3>
            <p className="project-modal-text">{project.problem}</p>
          </div>

          <div className="project-modal-section">
            <h3 className="project-modal-subtitle">
              <Cpu size={15} /> Complete Tech Stack
            </h3>
            <div className="project-tags">
              {project.techStack.map((tech) => (
                <span key={tech} className="tag tag-gold">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="project-modal-section">
            <h3 className="project-modal-subtitle">
              <Layers size={15} /> Architecture & Request Flow
            </h3>
            <ul className="project-modal-list">
              {project.architecture.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ul>
          </div>

          <div className="project-modal-section">
            <h3 className="project-modal-subtitle">
              <Sparkles size={15} /> Key Engineering Highlights
            </h3>
            <ul className="project-modal-list">
              {project.highlights.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="project-modal-footer">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary project-modal-btn"
            >
              <ExternalLink size={15} />
              {project.liveLabel || 'View Live'}
            </a>
          ) : (
            <span className="tag" style={{ margin: 0 }}>
              {project.liveLabel}
            </span>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline project-modal-btn"
          >
            <GitBranch size={15} />
            GitHub Repository
          </a>
        </div>
      </div>
    </div>
  );
}
