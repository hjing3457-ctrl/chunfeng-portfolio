import SectionHeading from './section-heading.jsx';
import { articles } from '../data/articles.js';

function ArticlesSection({ onOpenArticle }) {
  const siteBase = import.meta.env.BASE_URL;

  return (
    <section className="section-shell" id="articles">
      <SectionHeading
        eyebrow="Methods & Notes"
        title="方法沉淀"
        description="把AI产品、RAG知识库和Prompt实践中的判断过程整理成可复用的方法。"
      />
      <div className="article-grid">
        {articles.map((article) => (
          <article className="article-card" key={article.slug}>
            <span className="article-category">{article.category}</span>
            <h3>{article.title}</h3>
            <p>{article.summary}</p>
            <div className="article-meta"><span>{article.date}</span><span>{article.readTime}</span></div>
            <a className="text-link" href={`${siteBase}articles/${article.slug}`} onClick={(event) => {
              event.preventDefault();
              onOpenArticle(article.slug);
            }}>阅读全文 →</a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ArticlesSection;
