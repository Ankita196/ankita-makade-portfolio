import { useState } from 'react';
import { Check, Copy, ExternalLink, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { profileData } from '../data/portfolioData';

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are blocked
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName || 'Recruiter / Hiring Team'}`
    );
    const body = encodeURIComponent(
      `Hi Ankita,\n\n${message || 'I would love to connect regarding a Mobile Application Developer opportunity.'}\n\nBest,\n${senderName || ''}${senderEmail ? `\n${senderEmail}` : ''}`
    );
    window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section__header">
          <div>
            <p className="section__eyebrow">Get In Touch</p>
            <h2 className="section__title">Let&apos;s Build Great Mobile Products</h2>
            <p className="section__subtitle">
              Available as an Immediate Joiner for Senior React Native / Mobile Application
              Developer roles.
            </p>
          </div>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <h3 className="skill-card__title">Direct Contact</h3>
            <p className="skill-card__desc">
              Reach out directly via email, phone, or LinkedIn.
            </p>

            <div className="contact-items">
              <div className="contact-item">
                <a href={`mailto:${profileData.email}`} className="contact-item__left">
                  <Mail size={18} style={{ color: 'var(--accent-emerald)', flexShrink: 0 }} />
                  <div>
                    <span className="contact-item__label">Email</span>
                    <span className="contact-item__value">{profileData.email}</span>
                  </div>
                </a>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => handleCopy(profileData.email, 'email')}
                  aria-label="Copy email address"
                >
                  {copiedField === 'email' ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>

              <div className="contact-item">
                <a href={`tel:${profileData.phone}`} className="contact-item__left">
                  <Phone size={18} style={{ color: 'var(--accent-cyan)', flexShrink: 0 }} />
                  <div>
                    <span className="contact-item__label">Phone</span>
                    <span className="contact-item__value">{profileData.phone}</span>
                  </div>
                </a>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => handleCopy(profileData.phone, 'phone')}
                  aria-label="Copy phone number"
                >
                  {copiedField === 'phone' ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>

              <div className="contact-item">
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-item__left"
                >
                  <Linkedin size={18} style={{ color: 'var(--accent-violet)', flexShrink: 0 }} />
                  <div>
                    <span className="contact-item__label">LinkedIn</span>
                    <span className="contact-item__value">linkedin.com/in/ankita-makade</span>
                  </div>
                </a>
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="icon-btn"
                  aria-label="Open LinkedIn"
                >
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3 className="skill-card__title" style={{ marginBottom: '16px' }}>
              Send a Quick Message
            </h3>

            <div className="form-group">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                className="form-input"
                placeholder="e.g., Hiring Manager"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Your Email</label>
              <input
                id="contact-email"
                type="email"
                className="form-input"
                placeholder="you@company.com"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                className="form-input"
                placeholder="Share role details or project scope..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn--primary" style={{ width: '100%' }}>
              <Send size={16} />
              <span>Compose Email</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
