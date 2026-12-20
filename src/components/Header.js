import React, { useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiDownload, FiMail, FiMenu, FiX } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { ActiveMark } from './PageMotion';
import portrait from '../assets/portrait.webp';

export function SocialLinks() {
  return <div className="social">
    <a aria-label="GitHub" href="https://github.com/Gal-Y"><FaGithub /></a>
    <a aria-label="LinkedIn" href="https://www.linkedin.com/in/galen-yuan/"><FaLinkedin /></a>
    <a aria-label="Email Galen" href="mailto:galenyuan1@gmail.com"><FiMail /></a>
  </div>;
}

export function Download() {
  return <a className="button download" href="/cv.pdf?v=20261220" download="Galen-Yuan-Resume.pdf">
    Résumé <FiDownload aria-hidden="true" />
  </a>;
}

const links = [['/', 'Home'], ['/portfolio', 'Projects'], ['/resume', 'Experience'], ['/blog', 'Writing'], ['/contact', 'Contact']];

export default function Header() {
  const { pathname } = useLocation();
  const active = pathname.startsWith('/blog') ? '/blog' : pathname === '/about' ? '/' : pathname;
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  return <header className="masthead" onKeyDown={event => {
    if (event.key === 'Escape' && open) {
      setOpen(false);
      toggle.current.focus();
    }
  }} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }}>
    <Link className="brand" to="/" onClick={() => setOpen(false)}>
      <img src={portrait} alt="" width="42" height="42" />Galen Yuan
    </Link>
    <div className="tools">
      <Download />
      <button ref={toggle} className="menu" aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
        {open ? <FiX /> : <FiMenu />}
      </button>
    </div>
    <nav id="navigation" aria-label="Main" className={open ? 'open' : ''}>
      {links.map(([path, label]) =>
        <Link key={path} to={path} aria-current={active === path ? 'page' : undefined}
          onClick={() => setOpen(false)}>
          {label}
          {active === path && <ActiveMark group="main-nav" />}
        </Link>
      )}
    </nav>
  </header>;
}
