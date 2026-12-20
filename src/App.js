import React, { useEffect, useRef } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Header, { SocialLinks } from './components/Header';
import About from './components/About';
import Resume from './components/Resume';
import Portfolio from './components/Portfolio';
import Blog from './components/Blog';
import Contact from './components/Contact';
import ProjectCaseStudy from './components/BlogPosts/ProjectCaseStudy';
import { BackToTop, ScrollProgress, usePageReveals } from './components/PageMotion';
import { projects } from './data/projectData';

function Pages() {
  const { pathname } = useLocation();
  const main = useRef(null);
  usePageReveals(main, pathname);

  useEffect(() => {
    const title = main.current.querySelector('h1')?.textContent;
    document.title = pathname === '/' || pathname === '/about'
      ? 'Galen Yuan | Software Engineer & Applied AI'
      : (title || 'Portfolio') + ' | Galen Yuan';
    window.scrollTo(0, 0);
    main.current.focus({ preventScroll: true });
  }, [pathname]);

  return <>
    <a className="skip" href="#main">Skip to content</a>
    <ScrollProgress />
    <div className="wrap" id="top">
      <Header />
      <main key={pathname} id="main" tabIndex={-1} ref={main}>
        <Routes>
          <Route path="/" element={<About />} />
          <Route path="/about" element={<About />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          {projects.filter(p => p.blogPath).map(project =>
            <Route key={project.slug} path={project.blogPath} element={<ProjectCaseStudy project={project} />} />
          )}
          <Route path="*" element={<div className="page"><h1>Page not found</h1><Link className="text-link" to="/">Return home</Link></div>} />
        </Routes>
      </main>
      <footer><a href="#top" aria-label={`© ${new Date().getFullYear()} Galen Yuan, back to top`}>© {new Date().getFullYear()} Galen Yuan ↑</a><SocialLinks /></footer>
    </div>
    <BackToTop />
  </>;
}

export default function App() {
  return <MotionConfig reducedMotion="user"><BrowserRouter><Pages /></BrowserRouter></MotionConfig>;
}
