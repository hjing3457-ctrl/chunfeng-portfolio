function ProjectDetail({ project, onBack }) {
  if (!project) {
    return (
      <main className="article-detail-page">
        <section className="article-detail-shell">
          <button className="article-back-button" onClick={onBack} type="button">← 返回项目案例</button>
          <h1>项目不存在</h1>
          <p>这个项目可能已经移动或删除。</p>
        </section>
      </main>
    );
  }

  return (
    <main className="article-detail-page">
      <article className="article-detail-shell project-detail-shell">
        <button className="article-back-button" onClick={onBack} type="button">← 返回项目案例</button>
        <span className="article-category">{project.type}</span>
        <h1>{project.title}</h1>
        <p className="article-detail-summary">{project.description}</p>
        <div className="project-result-strip">
          {project.metrics.map((metric) => <strong key={metric}>{metric}</strong>)}
        </div>
        <div className="tag-list project-detail-tags" aria-label={`${project.title}关键词`}>
          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
        <div className="article-content project-case-content">
          {project.details.map((detail, index) => (
            <section key={detail.label}>
              <span className="case-step">{String(index + 1).padStart(2, '0')}</span>
              <h2>{detail.label}</h2>
              <p>{detail.text}</p>
            </section>
          ))}
        </div>
        <button className="article-top-button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} type="button">
          返回顶部 ↑
        </button>
      </article>
    </main>
  );
}

export default ProjectDetail;
