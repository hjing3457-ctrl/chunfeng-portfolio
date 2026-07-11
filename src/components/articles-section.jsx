import SectionHeading from './section-heading.jsx';
import { articles } from '../data/articles.js';

function ArticlesSection({ onOpenArticle }) {
  return (
    <section className="section-shell" id="articles">
      <SectionHeading
        eyebrow="Writing"
        title="文章"
        description="把阶段性的想法写下来，让探索留下可回看的线索。"
      />
      <div className="article-grid">
        {articles.map((article) => (
          <article className="article-card" key={article.slug}>
            <span className="article-category">{article.category}</span>
            <h3>{article.title}</h3>
            <p>{article.summary}</p>
            <div className="article-meta">
              <span>{article.date}</span>
              <span>{article.readTime}</span>
            </div>
            <a
              className="text-link"
              href={`/articles/${article.slug}`}
              onClick={(event) => {
                event.preventDefault();
                onOpenArticle(article.slug);
              }}
            >
              阅读全文 →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ArticlesSection;
