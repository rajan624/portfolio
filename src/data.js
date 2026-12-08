// Single source of truth for all portfolio content.
// Update this file to change anything on the site.

export const profile = {
  name: "Rajan",
  short: "Rajan",
  role: "Full-Stack Software Developer",
  roles: [
    "Full-Stack Software Developer",
    "Python / Django Backend Engineer",
    "React / Redux Frontend Developer",
    "ERP & Accounting Integrations",
    "SQL Performance & Reporting",
  ],
  location: "New Delhi, India",
  years: "4+",
  email: "rkp33510@gmail.com",
  phone: "+91 8273169008",
  github: "https://github.com/rajan624",
  linkedin: "https://www.linkedin.com/in/rajan-kumar-4158211a0/",
  website: "https://gitreset.dev",
  resume: "/Rajan_FullStack_Resume.pdf",
  resumeBackend: "/Rajan_Backend_Resume.pdf",
  summary:
    "Full-Stack Software Developer with 4+ years of experience building web applications and REST APIs with Python, Django, Node.js and React. Experienced in integrating ERP and accounting systems (SAP, Odoo, QuickBooks, Zoho) for manufacturing software, with a focus on accurate data sync and fast reporting. Comfortable owning a feature from schema to API to UI.",
  pitch:
    "I build products end to end — React screens people use every day, Django and Node.js APIs behind them, well-modelled SQL/NoSQL data, and the ERP and accounting integrations that keep everything in sync.",
};

export const stats = [
  { value: "4+", label: "Years in production" },
  { value: "~20k", label: "ERP records synced / day" },
  { value: "6", label: "External systems integrated" },
  { value: "12s → 2s", label: "Report load time" },
];

// Hero diagram: five equal layers around a full-stack core,
// each with the tools I use most in that layer.
export const stackLayers = [
  { title: "Frontend", sub: "UI & state", tools: ["React", "Redux"] },
  { title: "Backend", sub: "APIs & services", tools: ["Django", "Node.js"] },
  { title: "Database", sub: "SQL & NoSQL", tools: ["PostgreSQL", "MongoDB"] },
  { title: "Integrations", sub: "ERP & payments", tools: ["SAP · Zoho", "Odoo", "Stripe"] },
  { title: "DevOps", sub: "infra & jobs", tools: ["Docker", "AWS", "Celery · Redis"] },
];

export const experience = [
  {
    hash: "a4f9c21",
    company: "ManufApp",
    role: "Full-Stack Software Developer",
    period: "Nov 2023 – Present",
    location: "New Delhi, India",
    current: true,
    tags: ["Python", "Django", "DRF", "React", "PostgreSQL", "Celery", "ERP"],
    points: [
      "Built and maintain two-way sync between ManufApp and 6 external systems (SAP, Odoo, QuickBooks, Zoho, Tally, E-way Bill), syncing ~20,000 records/day of inventory, ledger and invoice data.",
      "Replaced manual data entry between ManufApp and client ERPs, cutting reconciliation work from ~10 hrs to under 1 hr per client per week.",
      "Made sync handlers idempotent with retry and validation checks, reducing duplicate or failed ERP entries by ~80%.",
      "Rewrote slow SQL queries and added indexes for production and inventory reports, bringing load time from ~12s to ~2s.",
      "Built Django REST APIs and React screens for the Production, Inventory, Planning and Scheduling modules, used by 500+ daily users.",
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
      "Built a full-stack job portal using ReactJS, Node.js and Stripe payment integration, growing to 5,000+ active users.",
      "Built responsive e-commerce storefronts using ReactJS and React-Redux, covering product listing, cart and checkout flows.",
      "Built internal CRM automation APIs using Django REST Framework with Role-Based Access Control (RBAC) over SQL and MongoDB.",
      "Created reusable frontend components and standardized REST API error handling to cut the time to build new screens by ~30%.",
    ],
  },
];

// Professional work, described at the level the resume allows.
export const caseStudies = [
  {
    title: "ERP Sync Engine",
    org: "ManufApp",
    blurb:
      "Two-way sync between a manufacturing platform and SAP, Odoo, QuickBooks, Zoho, Tally and E-way Bill — ~20,000 inventory, ledger and invoice records a day, with idempotent handlers, retries and validation that cut duplicate or failed entries by ~80%.",
    stack: ["Django", "DRF", "Celery", "PostgreSQL", "REST"],
    metric: "~20k records/day",
    flow: true,
  },
  {
    title: "Fast Production Reports",
    org: "ManufApp",
    blurb:
      "Rewrote slow SQL queries and added the right indexes behind production and inventory reports, and built the Django APIs and React screens for Production, Inventory, Planning and Scheduling used by 500+ people daily.",
    stack: ["PostgreSQL", "SQL", "Django", "React"],
    metric: "12s → 2s",
  },
  {
    title: "Job Portal with Payments",
    org: "Krishworks",
    blurb:
      "Full-stack job portal with Stripe payments and a React front-end, built on Node.js and grown to 5,000+ active users.",
    stack: ["React", "Node.js", "Stripe", "MongoDB"],
    metric: "5,000+ users",
  },
  {
    title: "CRM Automation with RBAC",
    org: "Krishworks",
    blurb:
      "Internal CRM automation APIs on Django REST Framework with role-based access control over SQL and MongoDB.",
    stack: ["DRF", "RBAC", "PostgreSQL", "MongoDB"],
    metric: "Role-based access",
  },
];

export const projects = [
  {
    title: "SeatRush",
    desc: "Flash-sale seat booking backend with 5-minute holds, idempotent payments, a live WebSocket seat map and rule-based bot detection explained by Gemini. Load test, 1,000 users on 50 seats: 50 sold, 0 double bookings. Demo may take a minute to wake.",
    stack: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Redis", "WebSockets", "Gemini", "Docker", "GitHub Actions"],
    live: "https://seatrush-e0lz.onrender.com",
    code: "https://github.com/rajan624/seatrush",
  },
  {
    title: "AI Mock Interviewer",
    desc: "Voice mock interview of 10 to 45 minutes with a 3D interviewer: intro, resume and core-subject questions, follow-ups and a scorecard. Demo may take a minute to wake.",
    stack: ["Python", "FastAPI", "WebSockets", "Gemini Live", "JWT"],
    live: "https://ai-mock-interviewer-egfo.onrender.com",
    code: "https://github.com/rajan624/ai-mock-interviewer",
  },
  {
    title: "API Time Machine",
    desc: "Records real API traffic, replays it against a new API version and explains response diffs and breaking changes; the demo caught 5/5. Demo may take a minute to wake.",
    stack: ["Python", "FastAPI", "Celery", "Redis", "PostgreSQL", "Gemini"],
    live: "https://api-time-machine-mt2a.onrender.com/docs",
    code: "https://github.com/rajan624/api-time-machine",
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
    items: ["Python", "JavaScript (ES6+)", "Java", "SQL", "HTML5", "CSS3", "Data Structures & Algorithms", "OOP", "System Design basics"],
  },
  {
    group: "Backend",
    items: ["Django", "Django REST Framework", "Node.js", "Express.js", "RESTful APIs", "Celery", "Webhooks", "RBAC"],
  },
  {
    group: "ERP & Integrations",
    items: ["SAP", "Zoho", "QuickBooks", "Odoo", "Tally", "E-way Bill", "Stripe"],
  },
  {
    group: "Frontend",
    items: ["ReactJS", "React-Redux", "Responsive UI", "Reusable Components"],
  },
  {
    group: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Firebase", "Redis", "Query Optimization", "Indexing"],
  },
  {
    group: "DevOps & Tools",
    items: ["Docker", "AWS (EC2, S3)", "GitHub Actions (CI)", "Git", "Linux", "VS Code"],
  },
];

export const strengths = [
  {
    title: "End-to-end ownership",
    text: "Comfortable owning a feature from schema to API to UI — SQL/MongoDB models, Django / Node.js APIs and React screens.",
  },
  {
    title: "Integrations that don't break",
    text: "Two-way sync with SAP, Odoo, QuickBooks, Zoho, Tally and E-way Bill, made idempotent with retries and validation checks.",
  },
  {
    title: "Fast, accurate reporting",
    text: "Query rewrites and indexing that took production and inventory reports from ~12s to ~2s.",
  },
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "Jamia Millia Islamia (Central University), New Delhi",
    period: "Jul 2019 – Jun 2022",
  },
  {
    degree: "PG Diploma, Computer Hardware & Networking",
    school: "Govt. Polytechnic Kanpur",
    period: "Jul 2017 – Jun 2018",
  },
  {
    degree: "B.Sc. (Mathematics)",
    school: "National Post Graduate College, Mainpuri, UP",
    period: "Jul 2013 – Jun 2016",
  },
];

export const certificates = [
  { title: "Data Structures in Java", org: "Coding Ninjas", url: "https://certificate.codingninjas.com/view/44d9d7880ca3dd42" },
  { title: "Front End | JavaScript", org: "Coding Ninjas", url: "https://certificate.codingninjas.com/view/4b321778aa84ac03" },
  { title: "Back End | Node.js", org: "Coding Ninjas", url: "https://certificate.codingninjas.com/view/41624b8e177286db" },
  { title: "Career Camp | React", org: "Coding Ninjas", url: "https://certificate.codingninjas.com/view/785009614a4229ab" },
];
