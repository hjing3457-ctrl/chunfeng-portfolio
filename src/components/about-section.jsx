import SectionHeading from './section-heading.jsx';
import { profile } from '../data/profile.js';

function AboutSection() {
  return (
    <section className="section-shell about-layout" id="about">
      <div className="portrait-card professional-portrait" aria-label={`${profile.name}职业名片`}>
        <div className="portrait-glow" />
        <span>景</span>
        <div className="portrait-caption">
          <strong>{profile.name}</strong>
          <small>AI训练师 · 深圳</small>
        </div>
      </div>
      <div className="about-content">
        <SectionHeading eyebrow="Professional Profile" title="专业简介" />
        <p className="about-text">{profile.about}</p>
        <p className="education-line">{profile.education}</p>
        <div className="role-list" aria-label="专业标签">
          {profile.roles.map((role) => <span key={role}>{role}</span>)}
        </div>
        <div className="metrics-grid">
          {profile.metrics.map((metric) => (
            <div className="metric-card" key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
