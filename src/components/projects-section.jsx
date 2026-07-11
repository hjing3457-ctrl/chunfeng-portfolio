import SectionHeading from './section-heading.jsx';
import { projects } from '../data/projects.js';

function ProjectsSection({ onOpenProject }) {
  return (
    <section className="section-shell" id="projects">
      <SectionHeading
        eyebrow="Selected Works"
        title="作品集"
        description="三个从真实问题出发的概念项目，点击“阅读文章”查看完整的设计思路。"
      />
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.slug}>
            <div className="project-cover" style={{ background: project.gradient }}>
              <span>{project.title}</span>
            </div>
            <div className="project-body">
              <p className="project-type">{project.type}</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="tag-list" aria-label={`${project.title}关键词`}>
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <a
                className="text-link"
                href={`/projects/${project.slug}`}
                onClick={(event) => {
                  event.preventDefault();
                  onOpenProject(project.slug);
                }}
              >
                阅读文章 →
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;
