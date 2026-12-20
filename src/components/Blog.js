import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { projects } from '../data/projectData';

const dateOf = p => p.blogDate.split('/').reverse().join('-');
const notes = projects.filter(p => p.blogPath).sort((a, b) => dateOf(b).localeCompare(dateOf(a)));

export default function Blog() {
  return <section className="page writing">
    <h1>Engineering notes</h1>
    <p className="summary">Decisions, experiments and lessons from my projects.</p>
    {notes.map(p => <Link to={p.blogPath} className="note" key={p.slug}>
      <time dateTime={dateOf(p)}>{new Date(dateOf(p) + 'T12:00:00').toLocaleDateString('en-AU', { month: 'short', year: 'numeric' })}</time>
      <div><h2>{p.title}</h2><p>{p.caseStudy.intro}</p></div>
      <FiArrowUpRight />
    </Link>)}
  </section>;
}
