// Everything the site says lives here. Edit this file, not the components.

export const profile = {
  name: 'Shah Vipul',
  role: 'Software developer',
  location: 'Ahmedabad, India',
  email: 'me.svipul@gmail.com',
  phone: '+91 79844 98833',
  resume: './Vipul_s_MERN.pdf',
  openToWork: true,
  links: [
    { label: 'GitHub', href: 'https://github.com/SV96' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vipul-shah-786a4216b' },
  ],
};

export const intro = {
  headline: [
    'I build software for insurance companies, and lately, ',
    { em: 'AI tools that do real work' },
    '.',
  ],
  paragraphs: [
    "For the past six years I've been at Digiqt Technolabs, building products for insurance and fintech clients: quote calculators, policy journeys and the dashboards behind them. React up front, Django or Express behind, Postgres underneath.",
    'These days a good share of my time goes into LLM projects: agent pipelines, retrieval, and getting a database to answer questions asked in plain English. I care most about the unglamorous part, which is making those things behave the same way on the hundredth run as on the first.',
  ],
};

export const work = [
  {
    year: '2025 –',
    title: 'From requirement docs to working code',
    summary: 'A CrewAI pipeline that turns insurance BRDs into a reviewed first draft.',
    notes: [
      'Insurance BRDs are long and repetitive, and a lot of developer time was going into turning them into boilerplate. The pipeline splits that job between a few agents: one reads the document and pulls out the modules, one breaks those into pieces small enough to fit a context window, one writes the code, and the last runs it against our project templates.',
      'It runs locally on Ollama. An engineer still reviews every change before it is merged. The goal was to skip the typing, not the thinking.',
    ],
    stack: ['CrewAI', 'Ollama', 'Python'],
  },
  {
    year: '2025',
    title: 'Asking the database in plain English',
    summary: 'A chat interface that writes the SQL, runs it, and answers in a sentence.',
    notes: [
      'Vanna AI and LangChain turn the question into SQL; ChromaDB holds the schema, business definitions and common queries so the model has something real to lean on. Ask "show me the top 5 film genres by rental count" and it writes the query, runs it, and summarises the table in a sentence.',
      'It runs as a Telegram bot, but the same core can sit behind Slack, WhatsApp or an internal tool.',
      'I later rebuilt a lighter version on Gemini 2.5 Flash that can also generate DDL, mostly to see how far a fast, cheap model could go.',
    ],
    stack: ['Vanna AI', 'LangChain', 'ChromaDB', 'GPT-4o', 'Gemini'],
    link: 'https://github.com/SV96/vanna-ai-projects',
  },
  {
    year: '2025',
    title: 'A 37-page report, written by agents',
    summary: 'Three CrewAI agents researched and drafted a full report in about two minutes.',
    notes: [
      'A researcher agent pulls current data through the Serper search API, an outliner turns it into chapters, and a writer drafts each chapter in Markdown with GPT-4.1. A CrewAI Flow hands work from one to the next.',
      'The result was "The Current State of AI 2025: Trends Across Industries". A fun experiment, and a good stress test of how agents pass context to each other.',
    ],
    stack: ['CrewAI', 'GPT-4.1', 'Serper', 'Python'],
    link: 'https://github.com/SV96/CrewAi-Projects/tree/main/writeabook',
  },
  {
    year: '2025 –',
    title: 'A mythology chatbot in Hindi and English',
    summary: 'Answers that change with who is asking.',
    notes: [
      'The same question about the Mahabharata should get a different answer for a ten-year-old than for someone who grew up reading it. The bot adjusts length, tone and language to a small user profile.',
      'Search runs on bhasha-embed-v0, which handles Hindi and English in the same space. Still a work in progress.',
    ],
    stack: ['LangChain', 'HuggingFace', 'React', 'Express'],
  },
  {
    year: '2025',
    title: 'A personal assistant that lives in Telegram',
    summary: 'Send a voice note; it reads your mail, sends replies and books meetings.',
    notes: [
      'Whisper transcribes the message and an agent in n8n decides what to do with it: summarise unread Gmail, send an email with a given subject and body, check the calendar, or create an event. The bot confirms in the chat once it is done.',
    ],
    stack: ['n8n', 'OpenAI', 'Whisper', 'Gmail', 'Google Calendar'],
    link: 'https://github.com/SV96/Google-Ai-Agents-n8n',
  },
  {
    year: '2023',
    title: 'Term insurance chatbot for a life insurer',
    summary: 'Conversational journeys that help people pick a term plan.',
    notes: [
      'I designed several of the conversation flows and the plumbing behind them. Most of the work was on speed, with caching and polling to keep replies quick, and on getting through a strict InfoSec review. A ratings loop fed back into which answers needed work.',
    ],
    stack: ['React', 'Node.js', 'Redis'],
  },
  {
    year: '2021 – 22',
    title: 'Insurance platforms, the early years',
    summary: 'A retirement planner, a B2B cover calculator and a site-safety dashboard.',
    notes: [
      'Retiral Planner: a rating engine written from scratch to score how ready someone is for retirement, with custom charts and daily reports. Frontend on S3, backend on EC2 behind Nginx.',
      'Plancover: a B2B calculator for company-wide insurance, built in Django, with Pandas reading vendor price sheets and Web Workers keeping the UI responsive during busy periods.',
      'PACE Safety: the whole frontend for monitoring incidents on construction sites, talking to several microservices at once.',
    ],
    stack: ['React', 'Redux', 'Django', 'PostgreSQL', 'AWS'],
  },
];

export const principles = [
  {
    title: 'Measure first',
    body: "I'd rather look at a p95 chart than guess where the time goes. Quote pages got about 60% faster once we stopped guessing.",
  },
  {
    title: 'Script it the second time',
    body: 'If I do something by hand twice, it becomes a script, and occasionally an agent.',
  },
  {
    title: 'Keep a person in the loop',
    body: 'AI writes drafts. An engineer decides what ships.',
  },
  {
    title: 'Boring is good',
    body: 'Retries, idempotent steps and logs you can actually read come before new features.',
  },
];

export const experience = [
  {
    period: '2023 – now',
    title: 'Senior Software Developer',
    place: 'Digiqt Technolabs, Ahmedabad',
    body: 'I take client products from the requirements document to the production release, and look after a small team of developers along the way.',
    points: [
      'React front ends with Django or Express behind them, and scaling the servers when traffic grows.',
      'Deployments are mine: Docker, Nginx, Jenkins and AWS (EC2, EKS, S3).',
      'Most of our AI agent and LLM work for insurance and fintech clients, with CrewAI, OpenAI and n8n.',
      'Postgres and Mongo schema design, and getting the hot queries under 100 ms.',
    ],
  },
  {
    period: '2021 – 2022',
    title: 'Software Developer',
    place: 'Digiqt Technolabs, Ahmedabad',
    body: 'React UIs for fintech and insurance clients, including several quote calculators for insurtech companies, plus the Express and Django services and the Postgres and MongoDB databases behind them.',
  },
  {
    period: '2020',
    title: 'Software Developer Intern',
    place: 'Trinity InfoSystem, Surat',
    body: 'Seven months of PHP, SQL and ER diagrams, and my first real projects in React, Node and Express.',
  },
  {
    period: '2015 – 2019',
    title: 'B.E. Computer Science',
    place: 'Pacific School of Engineering, Surat',
    body: 'CGPA 8.1.',
  },
];

export const recognition = [
  { when: 'Dec 2021 & Aug 2022', what: 'MVP award from the CEO, twice' },
  { when: 'Feb 2022', what: 'Best Knowledge Sharing, for the React and backend workshops I ran for newer developers' },
];

export const certificates = [
  { when: 'Apr 2023', what: 'React.js (Advanced), Cutshort' },
  { when: 'Dec 2022', what: 'Mastering React.js, Udemy' },
  { when: 'Mar 2022', what: 'HTML/CSS, Cutshort' },
];

// Short excerpts from LinkedIn recommendations.
export const kindWords = [
  {
    quote: 'Vipul consistently brought clarity, innovation, and a strong problem-solving mindset to the table.',
    who: 'Vipin Mishra',
    role: 'Full-stack engineer, worked on the same team',
  },
  {
    quote: 'Picks things up quickly and gets the wheel going in the right direction.',
    who: 'Sandeep Kumar',
    role: 'Delivery manager, managed Vipul directly',
  },
];

export const toolbox = [
  { label: 'Every day', items: 'React, Next.js, Redux, Node, Express, Python, Django, Flask, PostgreSQL, MongoDB' },
  { label: 'AI work', items: 'CrewAI, LangChain, LangGraph, OpenAI, Ollama, HuggingFace, ChromaDB, Vanna AI, n8n' },
  { label: 'Shipping', items: 'Docker, AWS (EC2, EKS, S3, CloudFront), Nginx, GitHub Actions, Jenkins, Linux' },
  { label: 'Also', items: 'Redis, MySQL, GraphQL, Kubernetes, Tailwind, Material UI, Svelte' },
];

// EmailJS public config (safe to ship in the browser)
export const emailjsConfig = {
  publicKey: 'aHKtzY6MsTuX_kgxB',
  serviceId: 'service_6tx16bs',
  templateId: 'template_ownc6la',
};
