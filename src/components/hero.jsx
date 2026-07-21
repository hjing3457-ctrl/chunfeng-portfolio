import { profile } from '../data/profile.js';

function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-background" aria-hidden="true" />
      <div className="hero-content">
        <p className="eyebrow">AI TRAINER · MODEL EVALUATION · MULTIMODAL</p>
        <p className="hero-name">你好，我是{profile.name}</p>
        <h1>
          {profile.heroTitleLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h1>
        <p className="hero-description">{profile.heroDescription}</p>
        <div className="hero-role-tags" aria-label="职业方向">
          {profile.roles.map((role) => (
            <span key={role}>{role}</span>
          ))}
        </div>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">查看项目案例</a>
          <a className="button button-secondary" href="#experience">查看工作经历</a>
          <a className="button button-secondary" href="#contact">联系我</a>
        </div>
      </div>
      <div className="hero-visual" aria-label="项目能力与数据概览">
        <article className="professional-panel">
          <div className="professional-panel-head">
            <div>
              <p className="eyebrow">PROJECT EVIDENCE</p>
              <h2>SFT · RAG · 多模态</h2>
            </div>
            <span className="availability-badge">深圳 · 求职中</span>
          </div>
          <div className="evidence-grid">
            {profile.metrics.map((metric) => (
              <div className="evidence-item" key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
          <div className="quality-loop-card">
            <span>质量闭环</span>
            <strong>标准制定 → 试标校准 → 抽检复核 → 归因优化</strong>
          </div>
          <div className="expertise-tags">
            {profile.heroTags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
        </article>
      </div>
    </section>
  );
}

export default Hero;
