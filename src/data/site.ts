/** All page content lives here. Edit this file to update the site. */

export const person = {
  name: 'Faiazur Rahman',
  title: 'AI Software Engineer',
  employer: 'RBC Capital Markets',
  /** Set PUBLIC_CONTACT_EMAIL in .env (local) or as a repository variable (GitHub). */
  email: (import.meta.env.PUBLIC_CONTACT_EMAIL ?? '') as string,
  linkedin: 'https://www.linkedin.com/in/siam-r/',
  github: 'https://github.com/Siam63',
  /** A PDF in /public. After replacing it, also refresh the page image (see README). */
  resume: '/Faiazur_Rahman_Resume.pdf',
};

/** Pages in the main menu, in order. */
export const pages = [
  { name: 'About', href: '/about/' },
  { name: 'Experience', href: '/experience/' },
  { name: 'Projects', href: '/projects/' },
  { name: 'Résumé', href: '/resume/' },
];

export const glance = [
  ['Based in', 'Greater Toronto Area'],
  ['Role', 'AI Software Engineer, RBC Capital Markets'],
  ['Focus', 'Python, event-driven systems, agentic AI'],
  ['Education', 'BSc, Applied Mathematics and Computer Science, Toronto Metropolitan University, 2022'],
];

export const results = [
  {
    figure: '20 to 50 a day',
    what: 'Growth in automated processes running daily.',
    how: 'A team-built agentic AI process, with FastAPI, Kafka and Redis.',
  },
  {
    figure: '400% more',
    what: 'Batch throughput on document processing.',
    how: 'Parallel, multi-worker processing, with accuracy maintained.',
  },
  {
    figure: '4 to 6 times faster',
    what: 'A critical VBA workflow, cut from 2 to 3 hours to under 30 minutes.',
    how: 'Constant-time hash lookups in place of nested loops, plus batched reads and writes.',
  },
  {
    figure: '80 hours back',
    what: 'Manual client outreach removed every quarter, approximately.',
    how: 'An agentic email platform that extracts client data, drafts outreach, interprets replies and manages follow-ups.',
  },
];

export const jobs = [
  {
    company: 'RBC Capital Markets',
    dates: 'Jan 2025 to present',
    roles: [
      { title: 'AI Software Engineer', dates: 'Oct 2026 to present' },
      { title: 'Data Engineer | ASG', dates: 'Jan 2026 to Oct 2026' },
      { title: 'Data Engineer', dates: 'Jan 2025 to Jan 2026' },
    ],
    points: [
      'Lead design and delivery of automation platforms for Tax Operations and Capital Markets, from technology selection to production.',
      'Sit on the AI Engineering Committee and act as the team’s AI Champion, covering initiatives, UAT strategy and production rollouts.',
      'Architected the agentic email platform, and rebuilt a daily data pipeline to run in 15 minutes instead of 90.',
      'Mentor 7 junior engineers through weekly code reviews and daily stand-ups, helping them learn the codebase, its tools and the reasons behind its design.',
      'Built AI-assisted extraction for tax forms with the team. OCR and predefined parsing rules guide the model, internal checks validate its output, and business analysts review the results.',
    ],
  },
  {
    company: 'Electromech Solutions',
    dates: 'Oct 2023 to Jan 2025',
    roles: [{ title: 'Full-Stack Software Engineer', dates: '' }],
    points: [
      'Improved frontend performance by 18% on mobile and 13% on desktop in React and Next.js.',
      'Cut backend data retrieval times by 28% through MongoDB optimization.',
    ],
  },
  {
    company: 'Jarvis Consulting Group',
    dates: 'Apr 2023 to Oct 2023',
    roles: [{ title: 'Software Development Engineer', dates: '' }],
    points: [
      'Built REST services with Java, JDBC, PostgreSQL and Docker, using AWS (EC2 and S3) and GCP (virtual machines and SQL databases).',
      'Reduced defect rates by 30% through unit testing, debugging and backend improvements.',
    ],
  },
  {
    company: 'Capgemini, for Manulife',
    dates: 'May 2022 to Nov 2022',
    roles: [{ title: 'Software Engineer', dates: '' }],
    points: [
      'Wrote Python automation that saved about 176 engineering hours a year.',
      'Improved SQL query performance by 40% and supported systems at 99.98% uptime.',
    ],
  },
];

export const consoles = [
  { id: 'purple', name: 'Amethyst Purple', hex: '#8a5cc7' },
  { id: 'blue', name: 'Sapphire Blue', hex: '#1f54d6' },
  { id: 'lake-blue', name: 'Lake Blue', hex: '#1787a3' },
  { id: 'green', name: 'Emerald Green', hex: '#35b53a' },
  { id: 'yellow', name: 'Sunburst Yellow', hex: '#efc512' },
  { id: 'orange', name: 'Solar Orange', hex: '#e2670f' },
  { id: 'red', name: 'Transparent Red', hex: '#cf2020' },
  { id: 'pink', name: 'Rose Pink', hex: '#d3569f' },
  { id: 'white', name: 'Frost White', hex: '#f3f5f5' },
  { id: 'black', name: 'Vanta Black', hex: '#33383b' },
];

export const storeFacts = [
  ['Traction', 'More than 150 units and $10,000 CAD in sales in two months, mainly through Facebook Marketplace.'],
  ['Storefront', 'Headless Shopify on Cloudflare Pages Functions, with checkout behind feature flags.'],
  ['On-site assistant', 'Answers product questions with semantic search. The embedding model runs in the visitor’s browser.'],
  ['Background work', 'Scheduled Workers reconcile stock alerts and retry conversion events from an outbox.'],
  ['Safety net', '126 automated tests across cart, pricing, stock and tracking.'],
];

export type Stage = { name: string; state: 'built' | 'next'; detail: string };
export const vectorflow: Stage[] = [
  { name: 'FastAPI', state: 'built', detail: 'Accepts uploads and answers right away, while the work happens in the background.' },
  { name: 'PostgreSQL', state: 'built', detail: 'Saves each document and its event in one transaction, so neither exists without the other.' },
  { name: 'Kafka', state: 'built', detail: 'Splits events across 8 partitions. Uploads keep working while it is down.' },
  { name: 'Workers', state: 'built', detail: 'Extract and chunk PDF, CSV, Excel and JSON files in parallel, and recover from crashes.' },
  { name: 'Embeddings', state: 'next', detail: 'Will turn each chunk into a vector stored in PostgreSQL.' },
  { name: 'Semantic search', state: 'next', detail: 'Will find passages by meaning instead of exact words.' },
  { name: 'RAG layer', state: 'next', detail: 'Will answer questions and point to the passages used.' },
];

const gh = 'https://github.com/Siam63/';
const jarvis = 'https://github.com/Jarvis-Consulting-Group/jarvis_data_eng-Siam63/tree/main/';
export const earlier = [
  { name: 'Trading card store', year: '2024', what: 'Shop, cart and an admin area backed by a REST API.', stack: 'React, Express, MongoDB', url: gh + 'tcg-store' },
  { name: 'Social media app', year: '2024', what: 'Photo posts, likes, friends and Google sign-in.', stack: 'React, Firebase', url: gh + 'social-media-app' },
  { name: 'Final grade calculator', year: '2024', what: 'Works out a weighted course grade as marks come in.', stack: 'React', url: gh + 'gpa-calc-v2' },
  { name: 'Drawing app', year: '2023', what: 'Freehand canvas with undo, redo and pen colours.', stack: 'React, Canvas', url: gh + 'react-drawing-app' },
  { name: 'Linux cluster monitor', year: '2023', what: 'Agents that record host hardware and usage in a database.', stack: 'Bash, PostgreSQL, Docker', url: jarvis + 'linux_sql' },
  { name: 'Java grep and JDBC apps', year: '2023', what: 'A grep clone built on lambdas and streams, and a CRUD data layer.', stack: 'Java, JDBC, PostgreSQL', url: jarvis + 'core_java' },
  { name: 'Techverse', year: '2023', what: 'Team-built online store with cart, checkout and billing.', stack: 'AngularJS, PHP, MySQL', url: gh + 'tech-verse' },
];

export const tools = [
  ['Python', 'RBC, Capgemini, VectorFlow AI'],
  ['FastAPI', 'RBC, VectorFlow AI'],
  ['Kafka', 'RBC, VectorFlow AI'],
  ['Redis', 'RBC'],
  ['Agentic AI and OCR', 'RBC'],
  ['Embeddings and semantic search', 'Pocket Retro'],
  ['SQL and PostgreSQL', 'RBC, Jarvis, Capgemini, VectorFlow AI'],
  ['JavaScript', 'Pocket Retro, Electromech'],
  ['React and Next.js', 'Electromech'],
  ['Java', 'Jarvis'],
  ['MongoDB', 'Electromech, Trading card store'],
  ['Docker', 'Jarvis, VectorFlow AI'],
  ['AWS and GCP', 'Jarvis'],
  ['Cloudflare Workers and D1', 'Pocket Retro'],
];

export const recognition = [
  ['Employee of the Month', 'RBC, 2026'],
  ['Leadership Award, top 4 finalist', 'RBC nationwide, 2026'],
  ['High Performance Award', 'RBC, 2025 to 2026'],
  ['Dean’s List', 'Toronto Metropolitan University'],
];
