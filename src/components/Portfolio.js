import { ActiveMark } from './PageMotion';
import ProjectImage from './ProjectImage';
import React, { useState } from 'react';
import { FiArrowUpRight, FiBookOpen, FiGithub } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { deploymentFilters, projects } from '../data/projectData';

const credentials = [
  ['AWS Certified Solutions Architect - Associate', 'Cloud architecture, resilience, security and cost optimisation.'],
  ['AWS Certified AI Practitioner', 'AI and machine learning fundamentals, generative AI and responsible use.'],
  ['AWS Cloud Essentials', 'Foundational training in cloud services and pricing.'],
];

export function ProjectLinks({ project, notes = false }) {
  return <div className="project-links">
    {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">Live demo <FiArrowUpRight /></a>}
    {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noreferrer"><FiGithub /> Source code</a>}
    {notes && project.blogPath && <Link to={project.blogPath}><FiBookOpen /> Read notes</Link>}
  </div>;
}

export default function Portfolio() {
  const [showProjects, setShowProjects] = useState(true);
  const [filter, setFilter] = useState('all');
  const filtered = projects.filter(p => filter === 'all' ||
    (filter === 'not-live' ? p.deploymentState === 'source' : p.deploymentState === filter));
  return <section className="page">
    <h1>Projects &amp; credentials</h1>
    <div className="tabs">
      <button onClick={() => setShowProjects(true)} aria-pressed={showProjects}>Projects{showProjects && <ActiveMark group="portfolio-tabs" />}</button>
      <button onClick={() => setShowProjects(false)} aria-pressed={!showProjects}>Certifications{!showProjects && <ActiveMark group="portfolio-tabs" />}</button>
    </div>
    {showProjects ? <>
      <div className="filters" role="group" aria-label="Filter projects">
        {deploymentFilters.map(f => <button key={f.value} aria-pressed={f.value === filter}
          onClick={() => setFilter(f.value)}>{f.label}</button>)}
        <small role="status">{filtered.length} {filtered.length === 1 ? 'project' : 'projects'}</small>
      </div>
      <div className="projects" key={filter}>
        {filtered.map(p => <article className="project" key={p.slug}>
          <ProjectImage project={p} />
          <div className="project-body">
            <div className="kicker">{p.deploymentLabel}</div>
            <h2>{p.title}</h2>
            <p>{p.summary}</p>
            <ul className="stack">{p.techStack.map(t => <li key={t}>{t}</li>)}</ul>
            <ProjectLinks project={p} notes />
          </div>
        </article>)}
      </div>
    </> : <div className="entries credentials">{credentials.map(([title, description]) =>
      <section key={title}>
        <svg className="credential-seal" aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="16" cy="16" r="14" />
          <path pathLength="1" d="M8 16l5 5L24 10" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <h2>{title}</h2><p>{description}</p>
      </section>)}</div>}
  </section>;
}
