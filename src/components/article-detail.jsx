function ArticleBlock({ block }) {
  if (block.type === 'heading') {
    return <h2>{block.text}</h2>;
  }

  if (block.type === 'quote') {
    return <blockquote>{block.text}</blockquote>;
  }

  if (block.type === 'highlight') {
    return <aside className="article-highlight">{block.text}</aside>;
  }

  return <p>{block.text}</p>;
}

function ArticleDetail({ article, onBack }) {
  if (!article) {
    return (
      <main className="article-detail-page">
        <section className="article-detail-shell">
          <button className="article-back-button" onClick={onBack} type="button">
            ← 返回文章列表
          </button>
          <h1>文章不存在</h1>
          <p>这篇文章可能已经移动或删除。</p>
        </section>
      </main>
    );
  }

  return (
    <main className="article-detail-page">
      <article className="article-detail-shell">
        <button className="article-back-button" onClick={onBack} type="button">
          ← 返回文章列表
        </button>
        <span className="article-category">{article.category}</span>
        <h1>{article.title}</h1>
        <p className="article-detail-summary">{article.summary}</p>
        <div className="article-detail-meta">
          <span>{article.date}</span>
          <span>{article.readTime}</span>
        </div>
        <div className="article-content">
          {article.content.map((block, index) => (
            <ArticleBlock block={block} key={`${block.type}-${index}`} />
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

export default ArticleDetail;
