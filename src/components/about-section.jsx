import SectionHeading from './section-heading.jsx';
import { profile } from '../data/profile.js';

function AboutSection() {
  return (
    <section className="section-shell about-layout" id="about">
      <div className="portrait-card" aria-label="人物头像占位">
        <div className="portrait-glow" />
        <span>春</span>
      </div>
      <div className="about-content">
        <SectionHeading eyebrow="About" title="关于我" />
        <p className="about-text">{profile.about}</p>
        <div className="role-list" aria-label="身份标签">
          {profile.roles.map((role) => (
            <span key={role}>{role}</span>
          ))}
        </div>
        <div className="contact-list">
          <a href={`mailto:${profile.contacts.email}`}>Email：{profile.contacts.email}</a>
          <span>微信：{profile.contacts.wechat}</span>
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
