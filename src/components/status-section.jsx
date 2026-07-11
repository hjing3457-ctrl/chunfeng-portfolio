import SectionHeading from './section-heading.jsx';
import { statusItems } from '../data/profile.js';

function StatusSection() {
  return (
    <section className="section-shell" id="status" aria-labelledby="status-title">
      <SectionHeading
        eyebrow="Current State"
        title="最近在做什么"
        description="没有宏大计划，先把感兴趣的事一件件做出来。"
      />
      <div className="status-grid">
        {statusItems.map((item) => (
          <article className="soft-card status-card" key={item.title}>
            <span className="card-dot" />
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default StatusSection;
