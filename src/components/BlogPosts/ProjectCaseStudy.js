import ProjectImage from '../ProjectImage';
import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { ProjectLinks } from '../Portfolio';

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
    <h2>The problem</h2><p>{study.problem}</p>
    <h2>My approach</h2><p>{study.approach}</p>
    <h2>{study.benchmark ? 'What the tests found' : 'How it works'}</h2>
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
    <h2>What I learned</h2><p>{study.reflection}</p>
    <Link className="text-link" to="/portfolio">All projects <FiArrowRight /></Link>
  </article>;
}
