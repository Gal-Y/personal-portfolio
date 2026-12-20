import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

const roles = [
  ['UNSW Sydney', 'Casual Academic, COMP3900', 'Term 3, 2026', [
    'Coached software engineering capstone teams in weekly consultations, from interpreting project requirements to debugging and testing their implementations.',
    'Taught students to review AI-generated code, explain design choices and demonstrate that the software met the requirements.',
  ]],
  ['Amazon Web Services', 'Solutions Architect Intern', 'Dec 2025 – Feb 2026', [
    'Worked with 5+ enterprise customers to define requirements and delivered 8+ architecture diagrams and implementation plans.',
    'Built and demonstrated a retrieval-augmented AI workflow that converted pathology reports into FHIR resources. Stored results in AWS HealthLake and used S3 and Athena for analysis.',
    'Identified changes to compute capacity and storage tiers that reduced projected cloud costs by 20%.',
  ]],
  ['IBM', 'Software Support Engineer Intern', 'Feb – Aug 2025', [
    'Reproduced enterprise software incidents using logs and SQL queries against Db2. Worked with reliability and engineering teams to investigate the causes.',
    'Documented user impact, dependencies and reproduction steps in Jira so engineers could pick up each case.',
  ]],
  ['Gartner', 'B2B Technology Advisory Sales Intern', 'Dec 2024 – Feb 2025', [
    'Researched technology priorities for 100+ enterprise clients and discussed their needs with executives.',
    'Qualified prospects and tracked opportunities in a sales pipeline worth over $500,000.',
  ]],
  ['KPMG', 'Audit & Assurance Intern', 'Dec 2022 – Feb 2023', [
    'Walked through client processes, identified control gaps and prepared supporting workpapers for financial reviews.',
  ]],
];

export default function Resume() {
  return <section className="page experience">
    <h1>Experience</h1>
    <div className="entries">{roles.map(([company, title, dates, details]) =>
      <section key={company} className="role">
        <div className="entry-heading"><h2>{company}</h2><span>{dates}</span></div>
        <strong>{title}</strong>
        <ul>{details.map(line => <li key={line}>{line}</li>)}</ul>
      </section>)}
      <section>
        <h2>Education</h2>
        <h3>University of New South Wales · 2021 – 2026</h3>
        <p>Bachelor of Engineering (Honours) in Software Engineering and Bachelor of Commerce in Finance.</p>
        <p>Macquarie Group Industry Prize for SENG2011.</p>
        <h3>University of Illinois Urbana-Champaign · Fall 2025</h3>
        <p>Computer Science exchange at the Grainger College of Engineering.</p>
      </section>
      <section>
        <h2>Tools &amp; languages</h2>
        <p><strong>Development</strong> · Python, TypeScript, JavaScript, SQL, React, Node.js, Java, C</p>
        <p><strong>Applied AI</strong> · Agent workflows, MCP, retrieval-augmented generation, evaluation, Claude Code, Codex</p>
        <p><strong>Infrastructure</strong> · AWS, Google Cloud, Terraform, Kubernetes, GitHub Actions</p>
        <p><strong>Languages</strong> · English and Mandarin</p>
      </section>
      <section>
        <h2>Leadership &amp; consulting</h2>
        <p>I served as General Secretary and HR Director of the UNSW Finance and Banking Society, worked with non-profits through 180 Degrees Consulting and joined the UNSW Marketing Society’s IT team.</p>
      </section>
    </div>
    <Link className="text-link" to="/portfolio">Explore my projects <FiArrowRight /></Link>
  </section>;
}
