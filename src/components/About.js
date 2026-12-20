import ProjectImage from './ProjectImage';
import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowDown, FiArrowRight, FiArrowUpRight, FiMapPin } from 'react-icons/fi';
import { LuBriefcaseBusiness, LuGraduationCap, LuMusic2 } from 'react-icons/lu';
import { SocialLinks } from './Header';
import { featured } from '../data/projectData';
import Harbour from './Harbour';

function Hobby({ name, children }) {
  return <li className={name}>
    <span className="hobby-detail" aria-hidden="true">
      {name === 'piano' ? <><LuMusic2 /><LuMusic2 /></> :
        <svg viewBox="0 0 44 38" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round">
          {name === 'weights' && <path d="M8 25L13 5 M14 28L25 11 M20 32L34 25" />}
          {name === 'basketball' && <path d="M7 9 Q24 -1 36 12 M14 13 Q26 8 33 17" />}
          {name === 'gaming' && <path strokeLinejoin="round" d="M22 2L7 19H18L14 34L34 13H22Z" />}
        </svg>}
    </span>
    {children}
  </li>;
}

function SectionTitle({ title, to, label }) {
  return <div className="section-title">
    <h2>{title}</h2>
    <Link className="text-link" to={to}>{label} <FiArrowRight /></Link>
  </div>;
}

export default function About() {
  return <>
    <section className="hero">
      <div className="intro">
        <p className="location"><FiMapPin aria-hidden="true" /> Sydney, Australia</p>
        <h1>Hi, I’m <em>Galen<svg viewBox="0 0 240 16" aria-hidden="true">
          <path fill="currentColor" d="M1 12Q79 -7 235 6L239 9Q133 4 8 16ZM25 15Q128 2 217 11Q139 7 25 15" />
        </svg></em>.</h1>
        <p className="lead">Software engineer focused on applied AI.</p>
        <ul className="background-facts">
          <li><LuGraduationCap aria-hidden="true" /><span>UNSW graduate<span className="degree"> in <span className="major">Software </span>Engineering &amp; Commerce</span></span></li>
          <li><LuBriefcaseBusiness aria-hidden="true" />Former AWS Solutions Architect Intern</li>
        </ul>
        <div className="hero-actions">
          <a className="button primary" href="#work">View my work <FiArrowDown /></a>
          <SocialLinks />
        </div>
      </div>
      <Harbour />
    </section>
    <section id="work" className="home-section">
      <SectionTitle title="Selected work" to="/portfolio" label="All projects" />
      <div className="highlights">
        {featured.map(p => <Link key={p.slug} to={p.blogPath} className="feature">
          <ProjectImage project={p} illustration />
          <div className="feature-text">
            <div className="kicker">{p.type}</div>
            <h3><span>{p.title}</span> <FiArrowUpRight /></h3>
            <p>{p.summary}</p>
          </div>
        </Link>)}
      </div>
    </section>
    <section className="home-section">
      <SectionTitle title="Experience" to="/resume" label="Full experience" />
      <div className="history">
        <div><h3>UNSW</h3><p>Casual Academic, Software Engineering</p><span>2026</span></div>
        <div><h3>Amazon Web Services</h3><p>Solutions Architect Intern</p><span>2025 – 2026</span></div>
        <div><h3>IBM</h3><p>Software Support Engineer Intern</p><span>2025</span></div>
        <div><h3>Gartner</h3><p>Technology Advisory Sales Intern</p><span>2024 – 2025</span></div>
      </div>
    </section>
    <section className="home-section personal" aria-labelledby="personal-title">
      <h2 id="personal-title">Beyond the keyboard</h2>
      <ul className="hobbies">
        <Hobby name="piano">Playing piano</Hobby>
        <Hobby name="weights">Lifting weights</Hobby>
        <Hobby name="basketball">Pickup basketball</Hobby>
        <Hobby name="gaming">Gaming with friends</Hobby>
      </ul>
      <div className="personal-contact">
        <p>Happy to chat in English or Mandarin.</p>
        <Link className="text-link" to="/contact">Get in touch <FiArrowRight /></Link>
      </div>
    </section>
  </>;
}
