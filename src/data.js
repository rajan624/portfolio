// Single source of truth for all portfolio content.
// Update this file to change anything on the site.

export const profile = {
  name: "Rajan Kumar",
  short: "Rajan",
  role: "Full-Stack Software Developer",
  roles: [
    "Full-Stack Software Developer",
    "Python / Django Backend Engineer",
    "React / Redux Frontend Developer",
    "AI & LLM Workflow Builder",
    "ERP & Payment Integrations",
  ],
  location: "New Delhi, India",
  years: "4+",
  email: "rkp33510@gmail.com",
  phone: "+91 8273169008",
  github: "https://github.com/rajan624",
  linkedin: "https://www.linkedin.com/in/rajan-kumar-4158211a0/",
  website: "https://gitreset.dev",
  resume:
    "https://drive.google.com/file/d/10mYquqNoCPHjINw5gfgW6I25xn6cKRjJ/view?usp=sharing",
  summary:
    "Full-Stack Software Developer with 4+ years of production experience architecting scalable web platforms, high-throughput REST APIs, enterprise ERP integrations, and AI/LLM-powered automation workflows using Python, Django, Django REST Framework, ReactJS, React-Redux, Node.js, and SQL/NoSQL databases.",
  pitch:
    "I build products end to end — React front-ends people enjoy using, Django and Node.js APIs that scale, well-modelled SQL/NoSQL data, LLM-powered automation, and the ERP and payment integrations that tie it all together.",
};

export const stats = [
  { value: "4+", label: "Years in production" },
  { value: "7", label: "Enterprise & payment integrations" },
  { value: "5,000+", label: "Active users served" },
  { value: "2", label: "Product companies" },
];

// Hero diagram: five equal layers around a full-stack core,
// each with the tools I use most in that layer.
export const stackLayers = [
  { title: "Frontend", sub: "UI & state", tools: ["React", "Redux"] },
  { title: "Backend", sub: "APIs & services", tools: ["Django", "Node.js"] },
  { title: "Database", sub: "SQL & NoSQL", tools: ["PostgreSQL", "MongoDB"] },
  { title: "Integrations", sub: "ERP & payments", tools: ["SAP · Zoho", "Odoo", "Stripe"] },
  { title: "AI / LLM", sub: "automation", tools: ["Gemini", "Ollama"] },
];

export const experience = [
  {
    hash: "a4f9c21",
    company: "ManufApp",
    role: "Full-Stack Software Developer",
    period: "Nov 2023 – Present",
    location: "New Delhi, India",
    current: true,
    tags: ["Python", "Django", "DRF", "React", "SQL", "ERP", "LLM"],
    points: [
      "Architected and scaled core Python/Django backend services and full-stack modules powering Production, Inventory, Planning, and Scheduling operations across multi-tenant workflows.",
      "Engineered bi-directional enterprise integrations with SAP, Zoho, QuickBooks, Odoo, Tally, and E-way Bill APIs, automating cross-system data sync and eliminating manual reconciliation.",
      "Designed resilient REST API contracts, idempotent sync handlers, and AI/LLM-assisted workflow automation routines with strict validation layers to ensure high data integrity.",
      "Optimized complex SQL queries, indexing strategies, and backend execution paths to improve system responsiveness and daily operational reporting.",
    ],
  },
  {
    hash: "7be03d8",
    company: "Krishworks Technology & Research Labs Pvt. Ltd.",
    role: "System Software Engineer",
    period: "Jan 2022 – Nov 2023",
    location: "Bengaluru, India",
    tags: ["React", "Redux", "Node.js", "Stripe", "DRF", "MongoDB", "RBAC"],
    points: [
      "Architected and launched a full-stack job portal using ReactJS, Node.js, and Stripe payment integration, scaling reliably to support 5,000+ active users.",
      "Engineered modular, responsive e-commerce storefronts using ReactJS and React-Redux, streamlining product discovery, cart state, and checkout flows.",
      "Automated internal CRM pipelines using Django REST Framework with fine-grained Role-Based Access Control (RBAC) across relational SQL and MongoDB data stores.",
      "Established reusable frontend component patterns and standardized REST API error handling to accelerate feature delivery across web applications.",
    ],
  },
];

// Professional work, described at the level the resume allows.
export const caseStudies = [
  {
    title: "ERP Sync Engine",
    org: "ManufApp",
    blurb:
      "Bi-directional sync layer between a manufacturing platform and SAP, Zoho, QuickBooks, Odoo, Tally and the E-way Bill system — idempotent handlers, strict validation, no more manual reconciliation.",
    stack: ["Django", "DRF", "Celery", "SQL", "REST"],
    metric: "6 ERPs",
  },
  {
    title: "AI Workflow Automation",
    org: "ManufApp",
    blurb:
      "LLM-assisted routines that automate planning and data-entry workflows, wrapped in validation layers so model output never compromises data integrity.",
    stack: ["Python", "LLM APIs", "Prompt Eng."],
    metric: "LLM + guardrails",
  },
  {
    title: "Job Portal with Payments",
    org: "Krishworks",
    blurb:
      "Full-stack job portal with Stripe subscriptions, SEO-friendly pages and a React front-end, scaled reliably for an active user base.",
    stack: ["React", "Node.js", "Stripe", "MongoDB"],
    metric: "5,000+ users",
  },
  {
    title: "CRM Automation with RBAC",
    org: "Krishworks",
    blurb:
      "Internal CRM pipelines on Django REST Framework with fine-grained role-based access control across SQL and MongoDB stores.",
    stack: ["DRF", "RBAC", "PostgreSQL", "MongoDB"],
    metric: "Fine-grained RBAC",
  },
];

export const projects = [
  {
    title: "gitreset.dev",
    desc: "A central hub for developer resources, tutorials and automated tools — designed, built and deployed end to end.",
    stack: ["MERN", "Cloud Auth"],
    live: "https://gitreset.dev",
    featured: true,
  },
  {
    title: "CMS Web App",
    desc: "MERN content-management app with authentication and a fast editor for creating and managing blog posts.",
    stack: ["React", "Node", "Express", "MongoDB"],
    live: "https://cms-web-app-07.web.app/",
    code: "https://github.com/rajan624/CMS_Front_End",
    code2: "https://github.com/rajan624/CMS_Back_End",
  },
  {
    title: "News App",
    desc: "Responsive news reader with categories, search and infinite scroll, powered by a public news API.",
    stack: ["React", "Axios", "REST"],
    live: "https://news-app-psi-seven.vercel.app",
    code: "https://github.com/rajan624/News-App",
  },
  {
    title: "Hospital API",
    desc: "COVID-19 hospital API: doctor auth with JWT, patient registration and report generation filtered by status.",
    stack: ["Node", "Express", "MongoDB", "JWT"],
    code: "https://github.com/rajan624/Hospital-Api",
  },
  {
    title: "Authentication App",
    desc: "Sign-in / sign-up with Google OAuth and persistent sessions stored in the database.",
    stack: ["Node", "Express", "MongoDB", "OAuth"],
    live: "https://authentication-app-kappa.vercel.app",
    code: "https://github.com/rajan624/Authentication-App",
  },
  {
    title: "Project Issue Tracker",
    desc: "Create projects, file bugs inside them, filter and assign — server-rendered with EJS.",
    stack: ["Node", "Express", "EJS"],
    live: "https://project-issue-app.vercel.app",
    code: "https://github.com/rajan624/Project-Issue-App",
  },
  {
    title: "Chat App",
    desc: "React chat UI with contact search, conversation sidebar and new-conversation flow.",
    stack: ["React", "JavaScript"],
    live: "https://react-chat-app-sepia.vercel.app",
    code: "https://github.com/rajan624/Chat-App",
  },
  {
    title: "Task Tracker",
    desc: "Task manager with per-task timers and a completed-tasks view.",
    stack: ["React", "Ant Design"],
    live: "https://task-assignment-omega.vercel.app",
    code: "https://github.com/rajan624/Task-Assignment",
  },
  {
    title: "iSearch",
    desc: "Web app to help parents rapidly search for missing children.",
    stack: ["JavaScript", "Firebase"],
    code: "https://github.com/rajan624/Isearch",
  },
];

export const skills = [
  {
    group: "Languages & Core CS",
    items: ["Python", "JavaScript (ES6+)", "Java", "SQL", "HTML5", "CSS3", "Data Structures & Algorithms", "OOP"],
  },
  {
    group: "Backend",
    items: ["Django", "Django REST Framework", "Node.js", "Express.js", "RESTful APIs", "Celery", "RBAC"],
  },
  {
    group: "ERP & Payments",
    items: ["SAP", "Zoho", "QuickBooks", "Odoo", "Tally", "E-way Bill", "Stripe"],
  },
  {
    group: "Frontend",
    items: ["ReactJS", "React-Redux", "Responsive UI", "Component Architecture"],
  },
  {
    group: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Firebase", "Query Optimization", "Indexing"],
  },
  {
    group: "AI & Tools",
    items: ["LLM API Workflows", "Prompt Engineering", "Gemini", "Ollama", "Workflow Automation", "Git", "VS Code"],
  },
];

export const strengths = [
  {
    title: "End-to-end ownership",
    text: "From relational and document schema design, through Django / Node.js APIs, to responsive React interfaces.",
  },
  {
    title: "Integrations that don't break",
    text: "Production integrations across SAP, Zoho, QuickBooks, Odoo, Tally, E-way Bill and Stripe with fault-tolerant recovery.",
  },
  {
    title: "AI with guardrails",
    text: "Practical LLM API workflows for automation, backed by solid DSA, OOP and RBAC security fundamentals.",
  },
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "Jamia Millia Islamia (Central University), New Delhi",
    period: "2019 – 2022",
  },
  {
    degree: "PG Diploma, Computer Hardware & Networking",
    school: "Govt. Polytechnic Kanpur",
    period: "2017 – 2018",
  },
  {
    degree: "B.Sc. (Mathematics)",
    school: "National Post Graduate College, Mainpuri, UP",
    period: "2013 – 2016",
  },
];

export const certificates = [
  { title: "Data Structures in Java", org: "Coding Ninjas", url: "https://certificate.codingninjas.com/view/44d9d7880ca3dd42" },
  { title: "Front End | JavaScript", org: "Coding Ninjas", url: "https://certificate.codingninjas.com/view/4b321778aa84ac03" },
  { title: "Back End | Node.js", org: "Coding Ninjas", url: "https://certificate.codingninjas.com/view/41624b8e177286db" },
  { title: "Career Camp | React", org: "Coding Ninjas", url: "https://certificate.codingninjas.com/view/785009614a4229ab" },
];
