import { useEffect, useMemo, useState } from 'react';
import Navbar from './components/navbar.jsx';
import Hero from './components/hero.jsx';
import StatusSection from './components/status-section.jsx';
import AboutSection from './components/about-section.jsx';
import ProjectsSection from './components/projects-section.jsx';
import ProjectDetail from './components/project-detail.jsx';
import ArticlesSection from './components/articles-section.jsx';
import ArticleDetail from './components/article-detail.jsx';
import ContactSection from './components/contact-section.jsx';
import { projects } from './data/projects.js';
import { articles } from './data/articles.js';

function getCurrentPath() {
  return window.location.pathname;
}

function App() {
  const [currentPath, setCurrentPath] = useState(getCurrentPath);

  const currentArticle = useMemo(() => {
    const articleSlug = currentPath.startsWith('/articles/')
      ? currentPath.replace('/articles/', '').replace(/\/$/, '')
      : '';

    return articles.find((article) => article.slug === articleSlug);
  }, [currentPath]);

  const currentProject = useMemo(() => {
    const projectSlug = currentPath.startsWith('/projects/')
      ? currentPath.replace('/projects/', '').replace(/\/$/, '')
      : '';

    return projects.find((project) => project.slug === projectSlug);
  }, [currentPath]);

  useEffect(() => {
    const currentEntry = currentArticle ?? currentProject;
    const pageTitle = currentEntry
      ? `${currentEntry.title}｜春风十二度`
      : '春风十二度｜个人作品集';
    const pageDescription = currentEntry?.summary
      ?? currentEntry?.description
      ?? '春风十二度的个人作品集网站，展示 AI 探索、作品、文章记录和个人成长。';
    const descriptionElement = document.querySelector('meta[name="description"]');

    document.title = pageTitle;
    descriptionElement?.setAttribute('content', pageDescription);
  }, [currentArticle, currentProject]);

  useEffect(() => {
    function handlePopState() {
      setCurrentPath(getCurrentPath());
    }

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  function navigateHome(hash = '') {
    window.history.pushState({}, '', `/${hash}`);
    setCurrentPath('/');

    window.setTimeout(() => {
      if (!hash) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    }, 0);
  }

  function openArticle(articleSlug) {
    window.history.pushState({}, '', `/articles/${articleSlug}`);
    setCurrentPath(`/articles/${articleSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openProject(projectSlug) {
    window.history.pushState({}, '', `/projects/${projectSlug}`);
    setCurrentPath(`/projects/${projectSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const isArticlePage = currentPath.startsWith('/articles/');
  const isProjectPage = currentPath.startsWith('/projects/');

  return (
    <>
      <Navbar onNavigateHome={navigateHome} />
      {isArticlePage ? (
        <ArticleDetail article={currentArticle} onBack={() => navigateHome('#articles')} />
      ) : isProjectPage ? (
        <ProjectDetail project={currentProject} onBack={() => navigateHome('#projects')} />
      ) : (
        <main>
          <Hero />
          <StatusSection />
          <AboutSection />
          <ProjectsSection onOpenProject={openProject} />
          <ArticlesSection onOpenArticle={openArticle} />
          <ContactSection />
        </main>
      )}
    </>
  );
}

export default App;
