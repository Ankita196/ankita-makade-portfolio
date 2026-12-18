import { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Play,
  Smartphone,
} from 'lucide-react';
import { profileData, projectsData } from '../data/portfolioData';

const FEATURED_APPS = projectsData.filter((p) => ['appli', 'traya', 'floatr'].includes(p.id));

export default function Hero({ onSelectProject }) {
  const [activeAppId, setActiveAppId] = useState(FEATURED_APPS[0].id);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activeApp = FEATURED_APPS.find((app) => app.id === activeAppId) || FEATURED_APPS[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero__grid">
          <div>
            <div className="status-pill">
              <span className="status-dot" />
              <span>
                {profileData.availability} • {profileData.location}
              </span>
            </div>

            <h1 className="hero__name">
              Hi, I&apos;m <span className="gradient-text">{profileData.name}</span>
            </h1>

            <p className="hero__role">{profileData.subtitle}</p>
            <p className="hero__summary">{profileData.summary}</p>

            <div className="hero__cta">
              <a href="#projects" className="btn btn--primary">
                <span>Explore Production Apps</span>
                <ArrowRight size={17} />
              </a>

              <button type="button" className="btn btn--secondary" onClick={handleCopyEmail}>
                {copiedEmail ? <Check size={17} /> : <Copy size={17} />}
                <span>{copiedEmail ? 'Email Copied!' : 'Copy Email'}</span>
              </button>

              <a href="#contact" className="btn btn--secondary">
                <Mail size={17} />
                <span>Contact</span>
              </a>
            </div>

            <div className="hero__meta-row">
              <span className="hero__meta-item">
                <Smartphone size={16} />
                iOS &amp; Android (React Native / Bare RN / Expo)
              </span>
              <span className="hero__meta-item">
                <MapPin size={16} />
                Bengaluru, India
              </span>
            </div>
          </div>

          <div className="phone-stage">
            <div className="phone-frame" aria-label="Interactive mobile app showcase">
              <div className="phone-screen">
                <div className="phone-notch-row">
                  <span>9:41</span>
                  <span className="phone-notch" />
                  <span>5G • 100%</span>
                </div>

                <div className="phone-tabs" role="tablist" aria-label="Featured mobile apps">
                  {FEATURED_APPS.map((app) => (
                    <button
                      key={app.id}
                      type="button"
                      role="tab"
                      aria-selected={app.id === activeApp.id}
                      className={`phone-tab ${app.id === activeApp.id ? 'is-active' : ''}`}
                      onClick={() => setActiveAppId(app.id)}
                    >
                      {app.shortName}
                    </button>
                  ))}
                </div>

                <div className="phone-app-card">
                  <span
                    className="phone-app-badge"
                    style={{ color: activeApp.accent }}
                  >
                    {activeApp.devicePreview.badge}
                  </span>
                  <h2 className="phone-app-title">{activeApp.name}</h2>
                  <p className="phone-app-company">
                    {activeApp.company} • {activeApp.period}
                  </p>

                  <div className="phone-kpis">
                    <div className="phone-kpi">
                      <span className="phone-kpi__label">
                        {activeApp.devicePreview.metric1Label}
                      </span>
                      <span className="phone-kpi__val">
                        {activeApp.devicePreview.metric1Value}
                      </span>
                    </div>
                    <div className="phone-kpi">
                      <span className="phone-kpi__label">
                        {activeApp.devicePreview.metric2Label}
                      </span>
                      <span className="phone-kpi__val">
                        {activeApp.devicePreview.metric2Value}
                      </span>
                    </div>
                  </div>

                  <ul className="phone-features">
                    {activeApp.devicePreview.features.map((feat) => (
                      <li key={feat} className="phone-feature">
                        <CheckCircle2 size={14} style={{ color: activeApp.accent, flexShrink: 0 }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  {activeApp.playStoreUrl && (
                    <a
                      href={activeApp.playStoreUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn--secondary btn--sm"
                      style={{ flex: 1 }}
                    >
                      <Play size={13} />
                      <span>Play Store</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                  {activeApp.appStoreUrl && (
                    <a
                      href={activeApp.appStoreUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn--secondary btn--sm"
                      style={{ flex: 1 }}
                    >
                      <Smartphone size={13} />
                      <span>App Store</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={() => onSelectProject(activeApp)}
                >
                  <span>Inspect {activeApp.shortName} Case Study</span>
                  <ArrowRight size={15} />
                </button>

                <div className="phone-home-bar" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="metrics-section">
        <div className="container">
          <div className="metrics-grid">
            {profileData.impactMetrics.map((metric) => (
              <div key={metric.label} className="metric-card">
                <div className="metric-card__value">{metric.value}</div>
                <div className="metric-card__label">{metric.label}</div>
                <div className="metric-card__detail">{metric.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
