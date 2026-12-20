import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { projects } from '../data/projectData';

const dateOf = p => p.blogDate.split('/').reverse().join('-');
const notes = projects.filter(p => p.blogPath).sort((a, b) => dateOf(b).localeCompare(dateOf(a)));

export default function Blog() {
  return <section className="page writing">
    <h1>Engineering <span className="handwritten">notes
      <svg viewBox="0 0 180 23" aria-hidden="true">
        <path d="M4 16C30 5 144 2 144 8C144 13 46 12 54 18C59 21 123 14 174 14"
          stroke="#eab337" strokeWidth="4" fill="none" strokeLinecap="round" pathLength="1" />
      </svg>
    </span></h1>
    <p className="summary">Decisions, experiments and lessons from my projects.</p>
    {notes.map(p => <Link to={p.blogPath} className="note" key={p.slug}>
      <time dateTime={dateOf(p)}>{new Date(dateOf(p) + 'T12:00:00').toLocaleDateString('en-AU', { month: 'short', year: 'numeric' })}</time>
      <div><h2>{p.title}</h2><p>{p.caseStudy.intro}</p></div>
      <FiArrowUpRight />
    </Link>)}
  </section>;
}
