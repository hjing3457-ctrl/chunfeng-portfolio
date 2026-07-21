import SectionHeading from './section-heading.jsx';
import { capabilityItems } from '../data/profile.js';

function StatusSection() {
  return (
    <section className="section-shell" id="capabilities" aria-labelledby="capabilities-title">
      <SectionHeading
        eyebrow="Core Capabilities"
        title="核心能力"
        description="从数据标准、样本构建到模型评测，把业务问题转化为可执行、可验证的质量闭环。"
      />
      <div className="status-grid capability-grid">
        {capabilityItems.map((item) => (
          <article className="soft-card status-card capability-card" key={item.title}>
            <span className="capability-number">{item.number}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default StatusSection;
