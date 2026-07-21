import SectionHeading from './section-heading.jsx';
import { workExperience } from '../data/profile.js';

function ExperienceSection() {
  return (
    <section className="section-shell" id="experience">
      <SectionHeading
        eyebrow="Experience"
        title="工作经历"
        description="覆盖3C电商智能客服训练数据、RAG知识库、多模态评估和金融风控数据检查。"
      />
      <div className="timeline experience-timeline">
        {workExperience.map((item) => (
          <article className="timeline-item" key={`${item.company}-${item.date}`}>
            <div className="timeline-date">{item.date}</div>
            <div>
              <p className="experience-role">{item.role}</p>
              <h3>{item.company}</h3>
              <ul className="experience-points">
                {item.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ExperienceSection;
