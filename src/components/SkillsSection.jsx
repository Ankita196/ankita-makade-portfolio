import { Award, Cpu, GraduationCap } from 'lucide-react';
import { educationData, skillsCategories } from '../data/portfolioData';

export default function SkillsSection() {
  return (
    <>
      <section id="skills" className="section">
        <div className="container">
          <div className="section__header">
            <div>
              <p className="section__eyebrow">Technical Capabilities</p>
              <h2 className="section__title">Skills &amp; Mobile Architecture</h2>
              <p className="section__subtitle">
                Production-tested toolkit spanning cross-platform UI performance, Generative AI,
                payment gateways, observability, and App Store / Play Store governance.
              </p>
            </div>
          </div>

          <div className="skills-grid">
            {skillsCategories.map((category) => (
              <div key={category.id} className="skill-card">
                <h3 className="skill-card__title">
                  <Cpu
                    size={18}
                    style={{
                      display: 'inline',
                      verticalAlign: '-3px',
                      marginRight: '8px',
                      color: 'var(--accent-emerald)',
                    }}
                  />
                  {category.title}
                </h3>
                <p className="skill-card__desc">{category.description}</p>

                <div className="skill-pills">
                  {category.items.map((item) => (
                    <span key={item} className="skill-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="section" style={{ paddingTop: '20px' }}>
        <div className="container">
          <div className="edu-card">
            <div>
              <p className="section__eyebrow" style={{ marginBottom: '6px' }}>
                Education
              </p>
              <h3 className="exp-company">
                <GraduationCap
                  size={20}
                  style={{
                    display: 'inline',
                    verticalAlign: '-3px',
                    marginRight: '8px',
                    color: 'var(--accent-cyan)',
                  }}
                />
                {educationData.degree}
              </h3>
              <p className="exp-meta">{educationData.institution}</p>
            </div>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <span className="exp-duration">
                <Award
                  size={14}
                  style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }}
                />
                CGPA: {educationData.cgpa}
              </span>
              <span className="tech-chip" style={{ padding: '6px 14px', fontSize: '0.82rem' }}>
                Class of {educationData.year}
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
