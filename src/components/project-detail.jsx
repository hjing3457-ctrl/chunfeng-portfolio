function ProjectDetail({ project, onBack }) {
  if (!project) {
    return (
      <main className="article-detail-page">
        <section className="article-detail-shell">
          <button className="article-back-button" onClick={onBack} type="button">
            ← 返回作品集
          </button>
          <h1>项目不存在</h1>
          <p>这个项目可能已经移动或删除。</p>
        </section>
      </main>
    );
  }

  return (
    <main className="article-detail-page">
      <article className="article-detail-shell">
        <button className="article-back-button" onClick={onBack} type="button">
          ← 返回作品集
        </button>
        <span className="article-category">{project.type}</span>
        <h1>{project.title}</h1>
        <p className="article-detail-summary">{project.description}</p>
        <div className="tag-list project-detail-tags" aria-label={`${project.title}关键词`}>
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="article-content">
          {project.details.map((detail) => (
            <section key={detail.label}>
              <h2>{detail.label}</h2>
              <p>{detail.text}</p>
            </section>
          ))}
        </div>
        <button
          className="article-top-button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          type="button"
        >
          返回顶部 ↑
        </button>
      </article>
    </main>
  );
}

export default ProjectDetail;
