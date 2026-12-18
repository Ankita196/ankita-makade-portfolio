import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Layers,
  Play,
  Smartphone,
  X,
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';

const CATEGORIES = ['All', 'EdTech', 'HealthTech', 'FinTech'];

export default function ProjectsSection({ selectedProject, onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? projectsData
      : projectsData.filter((project) => project.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onSelectProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, onSelectProject]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section__header">
          <div>
            <p className="section__eyebrow">Production Apps &amp; Case Studies</p>
            <h2 className="section__title">Shipped Mobile Products</h2>
            <p className="section__subtitle">
              End-to-end iOS and Android applications across EdTech, HealthTech, and FinTech—from
              product architecture and AI/payment integrations to Play Store &amp; App Store releases.
            </p>
          </div>

          <div className="filter-pills" role="group" aria-label="Filter projects by domain">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-pill ${activeCategory === category ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-card__top">
                <span className="project-tag" style={{ color: project.accent }}>
                  <Smartphone size={13} />
                  {project.category}
                </span>
                <span className="project-period">{project.period}</span>
              </div>

              <div>
                <h3 className="project-card__title">{project.name}</h3>
                <p className="project-card__role">
                  {project.role} • {project.company}
                </p>
              </div>

              <p className="project-card__desc">{project.tagline}</p>

              <ul className="project-highlights">
                {project.engineeringHighlights.slice(0, 3).map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={15} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="tech-chips">
                {project.techStack.slice(0, 6).map((tech) => (
                  <span key={tech} className="tech-chip">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-card__footer">
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={() => onSelectProject(project)}
                >
                  <Layers size={15} />
                  <span>Case Study</span>
                </button>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {project.playStoreUrl && (
                    <a
                      href={project.playStoreUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn--secondary btn--sm"
                      title={`Open ${project.shortName} on Google Play Store`}
                    >
                      <Play size={13} />
                      <span>Play Store</span>
                    </a>
                  )}
                  {project.appStoreUrl && (
                    <a
                      href={project.appStoreUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn--secondary btn--sm"
                      title={`Open ${project.shortName} on Apple App Store`}
                    >
                      <Smartphone size={13} />
                      <span>App Store</span>
                    </a>
                  )}
                  {project.website && (
                    <a
                      href={project.website}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn--secondary btn--sm"
                      title={`Visit ${project.shortName} website`}
                    >
                      <span>Site</span>
                      <ExternalLink size={13} />
                    </a>
                  )}
                  {!project.playStoreUrl && !project.appStoreUrl && !project.website && (
                    <span className="project-period">{project.platforms.join(' • ')}</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onSelectProject(null);
          }}
        >
          <div className="modal-panel">
            <div className="modal-header">
              <div>
                <span className="project-tag" style={{ color: selectedProject.accent }}>
                  {selectedProject.category} • {selectedProject.period}
                </span>
                <h3
                  id="modal-project-title"
                  className="project-card__title"
                  style={{ marginTop: '10px' }}
                >
                  {selectedProject.name}
                </h3>
                <p className="project-card__role">
                  {selectedProject.role} — {selectedProject.company}
                </p>
              </div>

              <button
                type="button"
                className="icon-btn"
                onClick={() => onSelectProject(null)}
                aria-label="Close case study"
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-section">
              <h4>About the Product</h4>
              <p className="project-card__desc">{selectedProject.productOverview}</p>
            </div>

            <div className="modal-section">
              <h4>Engineering Contributions &amp; Impact</h4>
              <ul className="project-highlights">
                {selectedProject.engineeringHighlights.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="modal-section">
              <h4>Platforms &amp; Tech Stack</h4>
              <div className="tech-chips">
                {selectedProject.platforms.map((platform) => (
                  <span key={platform} className="tech-chip">
                    {platform}
                  </span>
                ))}
                {selectedProject.techStack.map((tech) => (
                  <span key={tech} className="tech-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {(selectedProject.playStoreUrl ||
              selectedProject.appStoreUrl ||
              selectedProject.website) && (
              <div
                className="modal-section"
                style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}
              >
                {selectedProject.playStoreUrl && (
                  <a
                    href={selectedProject.playStoreUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--primary btn--sm"
                  >
                    <Play size={14} />
                    <span>Google Play Store</span>
                    <ExternalLink size={14} />
                  </a>
                )}
                {selectedProject.appStoreUrl && (
                  <a
                    href={selectedProject.appStoreUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--secondary btn--sm"
                  >
                    <Smartphone size={14} />
                    <span>Apple App Store</span>
                    <ExternalLink size={14} />
                  </a>
                )}
                {selectedProject.website && (
                  <a
                    href={selectedProject.website}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--secondary btn--sm"
                  >
                    <span>Visit {selectedProject.shortName} Website</span>
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
