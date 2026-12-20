import ProjectImage from '../ProjectImage';
import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { ProjectLinks } from '../Portfolio';

function ChapterTitle({ number, children }) {
  return <h2>
    <span className="chapter-number" aria-hidden="true">
      {number}
      <svg viewBox="0 0 44 38">
        <path d="M36 8C28 -2 1 5 3 22C4 40 43 35 41 16C40 4 22 1 11 9"
          fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" pathLength="1" />
      </svg>
    </span>
    {children}
  </h2>;
}

export default function ProjectCaseStudy({ project }) {
  const { caseStudy: study } = project;
  return <article className="page study">
    <Link className="text-link" to="/blog"><FiArrowLeft /> Engineering notes</Link>
    <div className="kicker">{study.eyebrow}</div>
    <h1>{project.title}</h1>
    <p className="summary">{study.intro}</p>
    <ProjectLinks project={project} />
    <ProjectImage project={project} alt={project.title + ' project overview'} />
    <p className="meta">{project.deploymentLabel} · {project.techStack.join(' · ')}</p>
    <ChapterTitle number={1}>The problem</ChapterTitle><p>{study.problem}</p>
    <ChapterTitle number={2}>My approach</ChapterTitle><p>{study.approach}</p>
    <ChapterTitle number={3}>{study.benchmark ? 'What the tests found' : 'How it works'}</ChapterTitle>
    {study.benchmark ? <>
      <table>
        <caption>First run on 96 synthetic reports</caption>
        <thead><tr><th scope="col">Error</th><th scope="col">Structure only</th><th scope="col">Health Lens rules</th></tr></thead>
        <tbody>{study.benchmark.map(([label, baseline, result]) =>
          <tr key={label}><th scope="row">{label}</th><td>{baseline}</td><td>{result}</td></tr>
        )}</tbody>
      </table>
      <p>{study.outcomes[0]}</p>
    </> : <ul>{study.outcomes.map(item => <li key={item}>{item}</li>)}</ul>}
    <ChapterTitle number={4}>What I learned</ChapterTitle><p>{study.reflection}</p>
    <Link className="text-link" to="/portfolio">All projects <FiArrowRight /></Link>
  </article>;
}
