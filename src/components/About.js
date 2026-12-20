import ProjectImage from './ProjectImage';
import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowDown, FiArrowRight, FiArrowUpRight, FiMapPin } from 'react-icons/fi';
import { LuBriefcaseBusiness, LuGraduationCap } from 'react-icons/lu';
import { SocialLinks } from './Header';
import { featured } from '../data/projectData';
import harbour from '../assets/harbour.webp';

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
      <img className="harbour" src={harbour} width="1536" height="1024" alt="Sydney Harbour sketched in ink beneath a golden sun" />
    </section>
    <section id="work" className="home-section">
      <SectionTitle title="Selected work" to="/portfolio" label="All projects" />
      <div className="highlights">
        {featured.map(p => <Link key={p.slug} to={p.blogPath} className="feature">
          <ProjectImage project={p} illustration />
          <div className="feature-text">
            <div className="kicker">{p.type}</div>
            <h3>{p.title} <FiArrowUpRight /></h3>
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
        <li className="piano">Playing piano</li>
        <li className="weights">Lifting weights</li>
        <li className="basketball">Pickup basketball</li>
        <li className="gaming">Gaming with friends</li>
      </ul>
      <div className="personal-contact">
        <p>Happy to chat in English or Mandarin.</p>
        <Link className="text-link" to="/contact">Get in touch <FiArrowRight /></Link>
      </div>
    </section>
  </>;
}
