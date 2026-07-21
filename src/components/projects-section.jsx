import SectionHeading from './section-heading.jsx';
import { projects } from '../data/projects.js';

function ProjectsSection({ onOpenProject }) {
  const siteBase = import.meta.env.BASE_URL;

  return (
    <section className="section-shell" id="projects">
      <SectionHeading
        eyebrow="Selected Projects"
        title="真实项目案例"
        description="围绕SFT、RAG与多模态训练数据，展示承担工作、实施方法、评测维度和可验证成果。"
      />
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.slug}>
            <div className="project-cover" style={{ background: project.gradient }}>
              <span>{project.type}</span>
            </div>
            <div className="project-body">
              <p className="project-type">{project.type}</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <ul className="project-metrics">
                {project.metrics.map((metric) => <li key={metric}>{metric}</li>)}
              </ul>
              <div className="tag-list" aria-label={`${project.title}关键词`}>
                {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <a
                className="text-link"
                href={`${siteBase}projects/${project.slug}`}
                onClick={(event) => {
                  event.preventDefault();
                  onOpenProject(project.slug);
                }}
              >
                查看完整案例 →
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;
