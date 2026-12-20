import charlie from '../assets/charlie-intelligence.svg';

export const deploymentFilters = [
  { value: 'all', label: 'All projects' },
  { value: 'live', label: 'Live now' },
  { value: 'not-live', label: 'Source only' },
  { value: 'private', label: 'Private' },
];

export const projects = [
  {
    slug: "ai-capability-readiness",
    title: "Health Lens",
    image: require('../assets/health.webp'),
    summary: "I built a tool to catch changes in lab results when AI converts clinical reports into structured data.",
    techStack: [
      "Python",
      "React",
      "AWS Step Functions",
      "Lambda",
      "OpenAI API",
      "FHIR R4"
    ],
    type: "AI evaluation",
    deploymentState: "live",
    deploymentLabel: "Live on AWS",
    liveUrl: "https://dysfhk2gjftpg.cloudfront.net/",
    repoUrl: "https://github.com/Gal-Y/ai-capability-assessment-tool",
    blogPath: "/blogPosts/projects/ai-capability-readiness",
    blogDate: "22/11/2026",
    caseStudy: {
      eyebrow: "Software engineering honours thesis",
      intro: "In one synthetic report, I changed a potassium result from 6.2 to 4.2 mmol/L. The file still passed a structure check. I built Health Lens to make that kind of error visible before a report moves between systems.",
      problem: "A hospital receiving a digital report needs to know whether it still says what the lab sent. FHIR is a standard format for exchanging health data. Checking the structure alone can miss a changed measurement, a different unit or an incorrect lab name.",
      approach: "I used synthetic documents and reference results so I could trace a flagged value back to its source. I separated exact checks on values and codes from model-based review. I could then change the receiving organisation’s rules and see which decisions changed for the same report.",
      benchmark: [
        ["Faulty reports released", "66 of 72", "12 of 72"],
        ["Valid reports held", "0 of 18", "0 of 18"],
        ["Reports released without reference evidence", "6 of 6", "0 of 6"]
      ],
      outcomes: [
        "The rules agreed with 84 of 96 expected decisions. I traced the 12 misses to two groups. Six conclusions contradicted the measured results. Six reports named the wrong issuing lab."
      ],
      reflection: "I’d pair contradictory conclusions with valid paraphrases, and incorrect lab names with equivalent identifiers. That would show whether a new check catches errors without holding up correct reports. This experiment tested rules on synthetic examples. It did not measure model accuracy or clinical safety."
    }
  },
  {
    slug: "codexlingo",
    title: "Codexlingo",
    type: "AI agents",
    image: require('../assets/codexlingo.webp'),
    summary: "Six hands-on missions teach people to delegate tasks to an AI agent and check what it actually did.",
    techStack: [
      "TypeScript",
      "React",
      "Node.js",
      "MCP",
      "Apps SDK",
      "AWS"
    ],
    deploymentState: "live",
    deploymentLabel: "Live on AWS",
    liveUrl: "https://d2bu40u85ik2rw.cloudfront.net/",
    repoUrl: null,
    blogPath: "/blogPosts/projects/codexlingo",
    blogDate: "21/10/2026",
    caseStudy: {
      eyebrow: "Agent workflows and developer education",
      intro: "“Draft an email, but don’t send it” sounds like one task. To mark it complete, I needed to check two things. Did the draft exist? Had the agent sent anything?",
      problem: "When someone first tries an agent, a confident reply can be hard to distinguish from a completed action. I wanted learners to give instructions in their own words and get feedback based on what changed in the app.",
      approach: "I built six missions spanning email, files, calendars, recurring tasks, notes and a small creative project. Each mission pairs an agent skill with a separate verifier. A Model Context Protocol (MCP) server connects the tools to the lesson and records progress after verification.",
      outcomes: [
        "In the email mission, the verifier looks for the draft and checks for a matching sent message before awarding credit.",
        "For the file mission, it reads the saved file and checks its exact contents against the goal for that attempt.",
        "The guest sandbox lets a new learner try the email workflow without connecting a personal inbox."
      ],
      reflection: "Writing a verifier forced me to define what success meant before I wrote the instructions. For the email mission, keeping a message unsent mattered just as much as getting the words right."
    }
  },
  {
    slug: "gcp-support-modernization",
    title: "Cloud Support Desk",
    image: null,
    summary: "A Google Cloud demo that shows a support team how AI could help sort incoming tickets.",
    techStack: [
      "Cloud Run",
      "Cloud SQL",
      "Pub/Sub",
      "BigQuery",
      "Vertex AI",
      "Terraform"
    ],
    type: "Solutions architecture",
    deploymentState: "source",
    deploymentLabel: "Not publicly deployed",
    liveUrl: null,
    repoUrl: "https://github.com/Gal-Y/gcp-support-modernization",
    blogPath: "/blogPosts/projects/gcp-support-modernization",
    blogDate: "28/05/2026",
    caseStudy: {
      eyebrow: "Customer engineering case study",
      intro: "I built two versions of the same support desk so a team could follow a ticket through a proposed cloud migration.",
      problem: "In this fictional company, a single virtual machine handled tickets, file attachments and reporting. Staff sorted tickets by hand and had little visibility into what happened after submission.",
      approach: "I started with a working version of the old system. Then I built a second console with a Cloud Run API, Cloud SQL for tickets, Cloud Storage for files and Pub/Sub for background work. The demo uses local rules when the Vertex AI integration is unavailable.",
      outcomes: [
        "A side-by-side walkthrough shows where a person reviews the suggested triage decision.",
        "The repository includes a demo script, migration plan, cost estimate and a one-page brief for decision makers.",
        "Local fallbacks let anyone run the proof of concept without a Google Cloud account."
      ],
      reflection: "Showing the same ticket twice gave the architecture discussion a starting point. A support lead could ask who sees the recommendation, while an engineer could follow the event that produced it."
    }
  },
  {
    slug: "healthcare-referral-demo",
    title: "Healthcare Referral Demo Platform",
    image: require('../assets/healthcare-referral-demo.png'),
    summary: "A synthetic healthcare referral operations demo with rules-driven automation, exception routing, and resumable human review.",
    techStack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Workflow automation",
      "Synthetic healthcare data"
    ],
    type: "Healthcare Demo",
    deploymentState: "private",
    deploymentLabel: "Private prototype",
    liveUrl: null,
    repoUrl: null,
    blogPath: "/blogPosts/projects/healthcare-referral-demo",
    blogDate: "07/07/2026",
    caseStudy: {
      eyebrow: "Healthcare workflow automation",
      intro: "Meridian Intake models the messy specialist-referral journey from faxed packet to scheduling-ready patient while keeping humans focused on genuine exceptions.",
      problem: "Referral teams manually read documents, re-key insurance and demographic data, chase missing information, interpret payer rules, and route work before a patient can be scheduled.",
      approach: "I built a deterministic six-stage automation pipeline with typed exceptions for missing documents, prior authorisation, and low-confidence extraction. Reviewers can resolve an exception and resume the exact pipeline stage that was blocked.",
      outcomes: [
        "Fourteen synthetic referrals across five specialties create a repeatable demo environment without real PHI.",
        "Live rules change payer and documentation behaviour without changing application code.",
        "A simulated REST console exposes every user action, payload, status, and latency for technical walkthroughs."
      ],
      reflection: "The key design decision was making exceptions first-class workflow states. Automation remains useful even when it cannot complete the whole referral without a person."
    }
  },
  {
    slug: "galen-3d-portfolio",
    title: "3D Portfolio Experiment",
    image: require('../assets/orbit.webp'),
    summary: "An experimental Three.js portfolio that turns work, interests, and aspirations into interactive cinematic orbit decks.",
    techStack: [
      "React",
      "Vite",
      "Three.js",
      "Lucide React"
    ],
    type: "Creative Experiment",
    deploymentState: "source",
    deploymentLabel: "Not publicly deployed",
    liveUrl: null,
    repoUrl: "https://github.com/Gal-Y/galen-3d-portfolio",
    blogPath: "/blogPosts/projects/galen-3d-portfolio",
    blogDate: "03/06/2026",
    caseStudy: {
      eyebrow: "Creative frontend experiment",
      intro: "I explored how a portfolio could feel like a navigable object rather than a stack of pages, while keeping a readable information panel beside the 3D scene.",
      problem: "Highly visual portfolios can become hard to navigate or inaccessible when spectacle replaces structure.",
      approach: "I organised work, resume, interests, and aspirations into orbit decks with selectable cards, cinematic camera movement, and a conventional detail panel for legibility.",
      outcomes: [
        "Created reusable Three.js orbit boards and selectable content cards.",
        "Balanced continuous 3D motion with a stable reading surface.",
        "Kept the experiment isolated from the production portfolio so it could explore a very different interaction model."
      ],
      reflection: "The experiment reinforced that novelty should help someone explore the content. A clear detail panel is what makes the 3D interaction usable rather than purely decorative."
    }
  },
  {
    slug: "data-engineering-prep",
    title: "Data Engineering Prep Lab",
    image: require('../assets/prep.webp'),
    summary: "An interactive practice lab for SQL, pipeline reliability, Python transformations, and technical communication.",
    techStack: [
      "JavaScript",
      "SQL practice",
      "Data pipelines",
      "GitHub Pages"
    ],
    type: "Learning Tool",
    deploymentState: "live",
    deploymentLabel: "Live on GitHub Pages",
    liveUrl: "https://gal-y.github.io/quantium-data-engineer-prep/",
    repoUrl: "https://github.com/Gal-Y/quantium-data-engineer-prep",
    blogPath: "/blogPosts/projects/data-engineering-prep",
    blogDate: "12/05/2026",
    caseStudy: {
      eyebrow: "Interactive learning product",
      intro: "A browser-based lab built to turn interview preparation into deliberate practice instead of passive reading.",
      problem: "SQL and pipeline concepts are easy to skim but difficult to recall under interview pressure without repeated explanation and practice.",
      approach: "The lab combines mental models, source tables, worked examples, visual checklists, typed questions, and review states across four interview pillars.",
      outcomes: [
        "Covers SQL querying, engineering fundamentals, pipeline reliability, Python, and communication.",
        "Uses a rules-based checker to reinforce clause order and scenario reasoning.",
        "Ships as a lightweight GitHub Pages deployment with no backend dependency."
      ],
      reflection: "The most useful learning loop is explain, attempt, inspect, and retry. The UI is designed around that cycle rather than presenting another long set of notes."
    }
  },
  {
    slug: "apptracker",
    title: "AppTracker",
    image: require('../assets/apptracker.png'),
    summary: "A local-first internship tracker with a Kanban pipeline, calendar, tags, full-text search, backups, and import/export.",
    techStack: [
      "React",
      "TypeScript",
      "Express",
      "SQLite",
      "Prisma",
      "Tailwind CSS"
    ],
    type: "Local-first App",
    deploymentState: "private",
    deploymentLabel: "Private local app",
    liveUrl: null,
    repoUrl: null,
    blogPath: "/blogPosts/projects/apptracker",
    blogDate: "11/02/2026",
    caseStudy: {
      eyebrow: "Local-first productivity",
      intro: "AppTracker keeps internship applications, events, notes, and tags on the user’s own machine without accounts or third-party data services.",
      problem: "Job tracking spreadsheets become difficult to search, audit, back up, and move through a clear application pipeline.",
      approach: "I built a React and TypeScript client backed by Express, Prisma, SQLite, and FTS5, with Kanban movement, calendar views, tags, automatic backups, and JSON/CSV portability.",
      outcomes: [
        "Works offline and stores the database in a visible local data directory.",
        "Supports full-text search, status history, import/export, and automatic backup rotation.",
        "Serves the production client and API from one local process after a full build."
      ],
      reflection: "Local-first architecture was a product choice, not just a technical choice. It removes account friction and keeps sensitive application notes under the user’s control."
    }
  },
  {
    slug: "contacts-app",
    title: "Contacts App",
    image: require('../assets/contacts-app.png'),
    summary: "A simple deployed React application for browsing and searching contacts.",
    techStack: [
      "React",
      "JavaScript",
      "Vercel"
    ],
    type: "Web Application",
    deploymentState: "live",
    deploymentLabel: "Live on Vercel",
    liveUrl: "https://contacts-app-pi-three.vercel.app/",
    repoUrl: "https://github.com/Gal-Y/contacts-app",
    blogPath: "/blogPosts/projects/contacts-app",
    blogDate: "20/11/2024",
    caseStudy: {
      eyebrow: "Deployed React application",
      intro: "A focused contact browsing interface built while learning how component state, filtering, and deployment fit together in a small React product.",
      problem: "The project needed a fast, clear way to browse and search a contact list without introducing unnecessary interface complexity.",
      approach: "I used a compact React interface with a search-first layout, simple empty states, and a lightweight Vercel deployment.",
      outcomes: [
        "Provides responsive contact filtering in a minimal single-page interface.",
        "Established an early end-to-end workflow from React development to a public deployment.",
        "Remains available as a live reference for a small, focused frontend build."
      ],
      reflection: "Small projects are useful for learning product restraint. The interface succeeds when the search task remains obvious and immediate."
    }
  },
  {
    slug: "carnation-joy-care",
    title: "Carnation Joy Care",
    image: require('../assets/care.webp'),
    summary: "A responsive service website for an aged care and disability support provider.",
    techStack: [
      "AWS",
      "HTML",
      "CSS",
      "JavaScript"
    ],
    type: "Website",
    deploymentState: "live",
    deploymentLabel: "Live on AWS",
    liveUrl: "https://d3keqnb7ojd1nq.cloudfront.net/",
    repoUrl: "https://github.com/Gal-Y/Carnation-Joy-Website",
    blogPath: "/blogPosts/cjoy",
    blogDate: "11/02/2025",
    caseStudy: {
      eyebrow: "Website",
      intro: "I built this site for my father’s care business. Families needed to enquire about services, while prospective carers needed a way to apply.",
      problem: "A single contact form would leave staff sorting out which requests came from families and which came from applicants.",
      approach: "I gave the two groups separate forms. A static site on S3 and CloudFront sends requests through API Gateway to Lambda.",
      outcomes: [
        "DynamoDB stores the submissions and SES sends notifications.",
        "I used CloudWatch logs to investigate failed submissions and checked email authentication when notifications went missing."
      ],
      reflection: "A successful form response is only half the workflow. I also needed to check whether the message reached the person handling it."
    }
  },
  {
    slug: "currency-converter",
    title: "FX Pair Tracker",
    image: require('../assets/fx.webp'),
    summary: "A responsive currency conversion application using a public exchange-rate API and interactive charts.",
    techStack: [
      "AWS S3",
      "CloudFront",
      "JavaScript",
      "Chart.js",
      "Frankfurter API"
    ],
    type: "Application",
    deploymentState: "live",
    deploymentLabel: "Live on AWS",
    liveUrl: "https://d6kev5zk7z0ut.cloudfront.net/",
    repoUrl: "https://github.com/Gal-Y/Currency-converter",
    blogPath: "/blogPosts/ccon",
    blogDate: "11/09/2024",
    caseStudy: {
      eyebrow: "Application",
      intro: "I started with a currency converter and added a chart so I could see how a pair had moved over time.",
      problem: "A single conversion tells you very little about recent changes in the rate.",
      approach: "I first ran a Flask service on EC2 behind Nginx and Gunicorn. The current version uses a browser client with the Frankfurter API and Chart.js.",
      outcomes: [
        "Visitors can compare a pair of currencies and change the amount.",
        "The chart puts the current conversion alongside historical rates."
      ],
      reflection: "The Flask version taught me how a reverse proxy and a process manager fit together. For a public rate lookup, a static client was simpler to maintain."
    }
  },
  {
    slug: "personal-portfolio",
    title: "Personal Portfolio",
    image: require('../assets/site.webp'),
    summary: "This React portfolio for projects, experience, technical writing, and professional contact.",
    techStack: [
      "React",
      "CSS",
      "Framer Motion",
      "AWS Amplify"
    ],
    type: "Portfolio",
    deploymentState: "live",
    deploymentLabel: "Live on AWS",
    liveUrl: "https://www.galen-yuan.com/",
    repoUrl: "https://github.com/Gal-Y/personal-portfolio",
    blogPath: "/blogPosts/pport",
    blogDate: "20/12/2026",
    caseStudy: {
      eyebrow: "Portfolio",
      intro: "I rebuilt this site around the questions I want a visitor to be able to answer quickly. What have I shipped? How did I test it? Can they try it?",
      problem: "The old header gave equal space to four different pieces of information. On smaller screens, that pushed the projects a long way down the page.",
      approach: "I moved the location into the introduction, gave the résumé a permanent link and picked three projects to lead the home page.",
      outcomes: [
        "One shared project list supplies the home page, project filters and engineering notes.",
        "I kept the existing article URLs so older links still work."
      ],
      reflection: "The biggest improvement came from deciding what could go on a second page. The archive still has the smaller projects, and the first screen now introduces me."
    }
  },
  {
    slug: "splitright",
    title: "Expense Splitter",
    image: require('../assets/split.webp'),
    summary: "A cloud-native expense splitting application designed around container orchestration and autoscaling.",
    techStack: [
      "AWS EKS",
      "React",
      "Python",
      "Flask"
    ],
    type: "Application",
    deploymentState: "live",
    deploymentLabel: "Live on AWS",
    liveUrl: "https://d29uafkfzy7eak.cloudfront.net/",
    repoUrl: "https://github.com/Gal-Y/SplitRight",
    blogPath: "/blogPosts/sright",
    blogDate: "28/02/2025",
    caseStudy: {
      eyebrow: "Application",
      intro: "I used a group expense calculator to experiment with how a backend responds to a sudden burst of requests.",
      problem: "Splitting a bill is straightforward. Across a trip, people pay for different groups and can end up reimbursing each other several times.",
      approach: "I used React for group expenses and Python with Flask for the calculations. I deployed the backend on Amazon EKS to test horizontal scaling.",
      outcomes: [
        "The app calculates each person’s net balance before suggesting payments.",
        "I used simulated computation to trigger the Kubernetes Horizontal Pod Autoscaler and watched the backend add replicas."
      ],
      reflection: "A synthetic load test let me see the scaling mechanism in action. I would need a representative mix of real requests to decide on capacity."
    }
  },
  {
    slug: "sushi-invoice",
    title: "Sushi-Invoice",
    image: require('../assets/invoice.webp'),
    summary: "An AI-assisted invoice workflow backed by serverless AWS services.",
    techStack: [
      "React",
      "Node.js",
      "API Gateway",
      "Lambda",
      "DynamoDB"
    ],
    type: "Application",
    deploymentState: "live",
    deploymentLabel: "Live on AWS",
    liveUrl: "https://d31n0bqlviw94c.cloudfront.net/",
    repoUrl: "https://github.com/Gal-Y/Sushi-Invoice",
    blogPath: "/blogPosts/sinvoice",
    blogDate: "20/05/2025",
    caseStudy: {
      eyebrow: "Application",
      intro: "I worked on an invoice app where a user can draft an invoice, look up a supporting file and ask for help in the same workflow.",
      problem: "A plausible paragraph is hard to use when the next step needs an invoice with predictable fields.",
      approach: "I connected the React form to a Node.js API and used prompt templates to guide the model towards a consistent draft.",
      outcomes: [
        "The backend validates invoice fields before storage.",
        "The assistant helps find related documents and answer common questions.",
        "We used AWS deployment automation to keep releases repeatable."
      ],
      reflection: "Working backwards from the fields the form needed made it easier to see where the generated draft was incomplete."
    }
  },
  {
    slug: "mini-quant-lab",
    title: "Mini Quant Lab",
    image: require('../assets/mini.webp'),
    summary: "An educational predictive-investing lab built with Python data tooling and a browser-based interface.",
    techStack: [
      "Python",
      "NumPy",
      "Pandas",
      "Chart.js",
      "API Gateway"
    ],
    type: "Application",
    deploymentState: "live",
    deploymentLabel: "Live on AWS",
    liveUrl: "https://d3mf2mf3fqpn.cloudfront.net/",
    repoUrl: "https://github.com/Gal-Y/numpy-learning-mini-quant-lab",
    blogPath: "/blogPosts/mquant",
    blogDate: "19/02/2026",
    caseStudy: {
      eyebrow: "Application",
      intro: "I wanted to see how a small prediction model could change a trading simulation when I adjusted one assumption at a time.",
      problem: "A single return chart hides the effect of the random seed, training period and decision threshold.",
      approach: "I generated synthetic prices and used Pandas to derive volatility, momentum and moving averages. A NumPy least-squares model estimates the next day’s return.",
      outcomes: [
        "Visitors can adjust the seed, training split and trading threshold.",
        "The chart compares a simple rule for moving between cash and the market with holding throughout the simulation."
      ],
      reflection: "Changing the random seed makes it easy to see how fragile one good-looking result can be. The lab is an educational simulation."
    }
  },
  {
    slug: "charlie-intelligence",
    title: "Charlie Intelligence Platform",
    image: charlie,
    summary: "A team project that collects market data on a schedule and makes it searchable through a React interface.",
    techStack: [
      "AWS CDK",
      "React",
      "Vite",
      "Python",
      "DynamoDB",
      "OpenAI API"
    ],
    type: "Platform",
    deploymentState: "private",
    deploymentLabel: "Private repository",
    liveUrl: null,
    repoUrl: null,
    blogPath: null
  }
];

export const featured = projects.slice(0, 3);
