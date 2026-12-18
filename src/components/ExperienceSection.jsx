import { Briefcase, CheckCircle2, ExternalLink } from 'lucide-react';
import { experienceData } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section__header">
          <div>
            <p className="section__eyebrow">Career Journey</p>
            <h2 className="section__title">Work Experience</h2>
            <p className="section__subtitle">
              5 years of progressive ownership from Associate Software Engineer to Senior React
              Native Developer across high-growth consumer startups.
            </p>
          </div>
        </div>

        <div className="timeline">
          {experienceData.map((org) => (
            <article key={org.id} className="exp-card">
              <div className="exp-card__header">
                <div>
                  <h3 className="exp-company">
                    {org.companyUrl ? (
                      <a
                        href={org.companyUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                      >
                        <span>{org.company}</span>
                        <ExternalLink size={16} style={{ opacity: 0.7 }} />
                      </a>
                    ) : (
                      org.company
                    )}
                  </h3>
                  <p className="exp-meta">
                    <Briefcase
                      size={14}
                      style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }}
                    />
                    {org.location}
                  </p>
                </div>

                <span className="exp-duration">
                  {org.period} • {org.totalDuration}
                </span>
              </div>

              <div className="exp-roles">
                {org.roles.map((role) => (
                  <div key={`${org.id}-${role.title}`} className="exp-role">
                    <div className="exp-role__top">
                      <h4 className="exp-role__title">{role.title}</h4>
                      <span className="exp-role__period">{role.period}</span>
                    </div>

                    <ul className="project-highlights">
                      {role.highlights.map((point) => (
                        <li key={point}>
                          <CheckCircle2 size={15} />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="tech-chips" style={{ marginTop: '12px' }}>
                      {role.tags.map((tag) => (
                        <span key={tag} className="tech-chip">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
