import SectionHeading from './section-heading.jsx';
import { workflowSteps } from '../data/profile.js';

function WorkflowSection() {
  return (
    <section className="section-shell" id="workflow">
      <SectionHeading
        eyebrow="Quality Loop"
        title="工作方法与质量闭环"
        description="不只完成标注任务，更关注标准如何落地、问题如何归因以及下一轮如何验证。"
      />
      <ol className="workflow-list">
        {workflowSteps.map((step, index) => (
          <li key={step}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <strong>{step}</strong>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default WorkflowSection;
