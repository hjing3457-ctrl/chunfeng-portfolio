import { useEffect, useMemo, useState } from 'react';
import Navbar from './components/navbar.jsx';
import Hero from './components/hero.jsx';
import StatusSection from './components/status-section.jsx';
import AboutSection from './components/about-section.jsx';
import ExperienceSection from './components/experience-section.jsx';
import ProjectsSection from './components/projects-section.jsx';
import WorkflowSection from './components/workflow-section.jsx';
import ProjectDetail from './components/project-detail.jsx';
import ArticlesSection from './components/articles-section.jsx';
import ArticleDetail from './components/article-detail.jsx';
import ContactSection from './components/contact-section.jsx';
import { projects } from './data/projects.js';
import { articles } from './data/articles.js';

const BASE_URL = import.meta.env.BASE_URL;
const BASE_PATH = BASE_URL.endsWith('/') ? BASE_URL.slice(0, -1) : BASE_URL;
const LEGACY_PROJECT_ALIASES = {
  'ai-knowledge-base': 'rag-knowledge-base',
  'prompt-template-library': 'ecommerce-sft-evaluation',
  'data-quality-dashboard': 'multimodal-training-data',
};

function stripBasePath(pathname) {
  if (BASE_PATH && pathname.startsWith(BASE_PATH)) {
    return pathname.slice(BASE_PATH.length) || '/';
  }
  return pathname || '/';
}

function withBasePath(path) {
  return `${BASE_PATH}${path}` || path;
}

function getCurrentPath() {
  return stripBasePath(window.location.pathname);
}

function App() {
  const [currentPath, setCurrentPath] = useState(getCurrentPath);

  const currentArticle = useMemo(() => {
    const articlePath = currentPath.startsWith('/articles/') ? currentPath.slice('/articles/'.length) : '';
    const articleSlug = articlePath.endsWith('/') ? articlePath.slice(0, -1) : articlePath;
    return articles.find((article) => article.slug === articleSlug);
  }, [currentPath]);

  const currentProject = useMemo(() => {
    const projectPath = currentPath.startsWith('/projects/') ? currentPath.slice('/projects/'.length) : '';
    const projectSlug = projectPath.endsWith('/') ? projectPath.slice(0, -1) : projectPath;
    const resolvedSlug = LEGACY_PROJECT_ALIASES[projectSlug] || projectSlug;
    return projects.find((project) => project.slug === resolvedSlug);
  }, [currentPath]);

  useEffect(() => {
    const currentEntry = currentArticle ?? currentProject;
    const pageTitle = currentEntry ? `${currentEntry.title}｜景红路` : '景红路｜AI训练师作品集';
    const pageDescription = currentEntry?.summary ?? currentEntry?.description
      ?? '景红路的AI训练师作品集，展示SFT数据构建、RAG知识库、模型评测与多模态数据评估项目。';
    document.title = pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', pageDescription);
  }, [currentArticle, currentProject]);

  useEffect(() => {
    const handlePopState = () => setCurrentPath(getCurrentPath());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (currentPath === '/' && window.location.hash) {
      window.setTimeout(() => document.querySelector(window.location.hash)?.scrollIntoView(), 0);
    }
  }, [currentPath]);

  function navigateHome(hash = '') {
    window.history.pushState({}, '', withBasePath(`/${hash}`));
    setCurrentPath('/');
    window.setTimeout(() => {
      if (!hash) return window.scrollTo({ top: 0, behavior: 'smooth' });
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    }, 0);
  }

  function openArticle(slug) {
    const path = `/articles/${slug}`;
    window.history.pushState({}, '', withBasePath(path));
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openProject(slug) {
    const path = `/projects/${slug}`;
    window.history.pushState({}, '', withBasePath(path));
    setCurrentPath(path);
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
          <ExperienceSection />
          <ProjectsSection onOpenProject={openProject} />
          <WorkflowSection />
          <ArticlesSection onOpenArticle={openArticle} />
          <ContactSection />
        </main>
      )}
    </>
  );
}

export default App;