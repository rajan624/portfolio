import React, { useEffect, useState } from "react";
import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail, FiPhone, FiMapPin, FiDownload, FiCopy } from "react-icons/fi";
import HubGraph from "./HubGraph";
import {
  profile,
  stats,
  experience,
  caseStudies,
  projects,
  skills,
  strengths,
  education,
  certificates,
} from "../data";

const NAV = [
  ["about", "About"],
  ["experience", "Experience"],
  ["work", "Work"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("section[id]").forEach((s) => io.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header className={"nav" + (scrolled ? " is-scrolled" : "")}>
      <div className="wrap nav-inner">
        <a href="#top" className="brand mono">
          <span className="brand-dot" />
          rajan<span className="dim">.dev</span>
        </a>
        <nav className="nav-links" aria-label="Primary">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={current === id ? "is-current" : ""}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function RotatingRole() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % profile.roles.length), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="role-rotator" aria-live="polite">
      <span key={i} className="role-item">
        {profile.roles[i]}
      </span>
    </span>
  );
}

export function Hero({ notify }) {
  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email);
    notify("Email copied to clipboard");
  };
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="status mono">
            <span className="pulse" /> Open to new opportunities · {profile.location}
          </p>
          <h1 className="hero-title">
            Hi, I'm {profile.short}.
            <br />I build <em>full-stack</em> products, end to end.
          </h1>
          <p className="hero-role mono">
            <span className="dim">~/</span>
            <RotatingRole />
          </p>
          <p className="hero-pitch">{profile.pitch}</p>
          <div className="hero-cta">
            <a className="btn btn-primary" href={profile.resume} target="_blank" rel="noreferrer">
              <FiDownload /> Resume
            </a>
            <a className="btn" href="#contact">
              Get in touch <FiArrowUpRight />
            </a>
            <button className="btn btn-ghost mono" onClick={copyEmail} aria-label="Copy email address">
              <FiCopy /> {profile.email}
            </button>
          </div>
        </div>
        <div className="hero-visual reveal">
          <HubGraph />
        </div>
      </div>

      <div className="wrap">
        <dl className="stats">
          {stats.map((s) => (
            <div key={s.label} className="stat reveal">
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function SectionHead({ index, kicker, title }) {
  return (
    <div className="section-head reveal">
      <span className="mono kicker">
        <span className="blue">{index}</span> / {kicker}
      </span>
      <h2>{title}</h2>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <SectionHead index="01" kicker="about" title={<>From pixels to <em>pipelines</em>.</>} />
        <div className="about-grid">
          <div className="about-text reveal">
            <p className="lead">{profile.summary}</p>
            <p>
              Right now at <strong>ManufApp</strong>, I build the Django APIs and React screens behind Production,
              Inventory, Planning and Scheduling, used by 500+ people a day — and the two-way sync that keeps
              them in step with SAP, Zoho, QuickBooks, Odoo, Tally and the E-way Bill system. Before that, at <strong>Krishworks</strong>, I
              shipped a job portal with Stripe payments, React storefronts and an RBAC-secured CRM.
            </p>
          </div>
          <ul className="strengths">
            {strengths.map((s, i) => (
              <li key={s.title} className="strength reveal">
                <span className="mono blue">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <SectionHead index="02" kicker="experience" title={<>git log <em>--career</em></>} />
        <ol className="gitlog">
          {experience.map((job) => (
            <li key={job.hash} className="commit reveal">
              <span className="commit-dot" aria-hidden="true" />
              <div className="commit-meta mono">
                <span className="accent">commit {job.hash}</span>
                {job.current && <span className="head">(HEAD → main)</span>}
                <span className="dim">· {job.period}</span>
              </div>
              <div className="commit-card">
                <header>
                  <div>
                    <h3>{job.role}</h3>
                    <p className="company">
                      {job.company} <span className="dim">· {job.location}</span>
                    </p>
                  </div>
                </header>
                <ul className="points">
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <div className="tags">
                  {job.tags.map((t) => (
                    <span key={t} className="tag mono">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
          <li className="commit commit--root reveal">
            <span className="commit-dot" aria-hidden="true" />
            <div className="commit-meta mono">
              <span className="accent">commit 0000001</span>
              <span className="dim">· 2019</span>
            </div>
            <p className="dim root-msg mono">init: MCA @ Jamia Millia Islamia — first lines of production code</p>
          </li>
        </ol>
      </div>
    </section>
  );
}

const SYNC_TARGETS = ["SAP", "Odoo", "QuickBooks", "Zoho", "Tally", "E-way Bill"];

function SyncFlow() {
  return (
    <div
      className="flow"
      role="img"
      aria-label="Two-way sync: ManufApp inventory, ledger and invoice data passes through an idempotent sync handler with retries and validation, to and from SAP, Odoo, QuickBooks, Zoho, Tally and E-way Bill — about 20,000 records a day."
    >
      <div className="flow-node">
        <span className="flow-title">ManufApp</span>
        <span className="flow-sub mono">inventory · ledger · invoices</span>
      </div>
      <div className="flow-edge mono" aria-hidden="true">
        <span className="flow-arrow">⇄</span>
        <span className="flow-rate">~20k / day</span>
      </div>
      <div className="flow-node flow-node--core">
        <span className="flow-title">Sync handler</span>
        <ul className="flow-checks mono">
          <li>idempotent</li>
          <li>retry</li>
          <li>validation</li>
        </ul>
      </div>
      <div className="flow-edge mono" aria-hidden="true">
        <span className="flow-arrow">⇄</span>
        <span className="flow-rate">−80% failures</span>
      </div>
      <ul className="flow-targets mono">
        {SYNC_TARGETS.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

export function Work() {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <SectionHead index="03" kicker="selected work" title={<>Things running in <em>production</em>.</>} />
        <div className="cases">
          {caseStudies.map((c, i) => (
            <article key={c.title} className={"case reveal" + (c.flow ? " case--wide" : "")}>
              <div className="case-top mono">
                <span className="dim">{String(i + 1).padStart(2, "0")}</span>
                <span className="case-org">{c.org}</span>
              </div>
              <h3>{c.title}</h3>
              <p>{c.blurb}</p>
              {c.flow && <SyncFlow />}
              <div className="case-foot">
                <div className="tags">
                  {c.stack.map((s) => (
                    <span key={s} className="tag mono">
                      {s}
                    </span>
                  ))}
                </div>
                <span className="case-metric mono">{c.metric}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section section--tight">
      <div className="wrap">
        <SectionHead index="04" kicker="side projects" title={<>Built for fun, <em>shipped</em> anyway.</>} />
        <ul className="proj-list">
          {projects.map((p) => (
            <li key={p.title} className={"proj reveal" + (p.featured ? " proj--featured" : "")}>
              <div className="proj-main">
                <h3>
                  {p.title}
                  {p.featured && <span className="badge mono">live product</span>}
                </h3>
                <p>{p.desc}</p>
              </div>
              <div className="proj-stack mono">{p.stack.join(" · ")}</div>
              <div className="proj-links">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer" aria-label={`${p.title} live demo`}>
                    Live <FiArrowUpRight />
                  </a>
                )}
                {p.code && (
                  <a href={p.code} target="_blank" rel="noreferrer" aria-label={`${p.title} source code`}>
                    Code <FiArrowUpRight />
                  </a>
                )}
                {p.code2 && (
                  <a href={p.code2} target="_blank" rel="noreferrer" aria-label={`${p.title} backend source code`}>
                    API <FiArrowUpRight />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
        <a className="more-link mono" href={profile.github} target="_blank" rel="noreferrer">
          <FiGithub /> more on github.com/rajan624 <FiArrowUpRight />
        </a>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <SectionHead index="05" kicker="stack" title={<>The <em>toolbox</em>.</>} />
        <div className="skills">
          {skills.map((g) => (
            <div key={g.group} className="skill-group reveal">
              <h3 className="mono">{g.group}</h3>
              <ul>
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className="section section--tight">
      <div className="wrap">
        <SectionHead index="06" kicker="education & certs" title={<>Foundations.</>} />
        <div className="edu-grid">
          <ul className="edu">
            {education.map((e) => (
              <li key={e.degree} className="reveal">
                <span className="mono dim">{e.period}</span>
                <div>
                  <h3>{e.degree}</h3>
                  <p>{e.school}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="certs">
            {certificates.map((c) => (
              <a key={c.title} className="cert reveal" href={c.url} target="_blank" rel="noreferrer">
                <span className="mono dim">{c.org}</span>
                <span className="cert-title">{c.title}</span>
                <FiArrowUpRight className="cert-arrow" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact({ notify }) {
  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email);
    notify("Email copied to clipboard");
  };
  return (
    <section id="contact" className="section contact">
      <div className="wrap">
        <SectionHead index="07" kicker="contact" title={<>Have something to <em>build</em>?</>} />
        <div className="contact-grid reveal">
          <div>
            <p className="lead">
              I'm open to full-stack, backend and frontend roles — and to interesting freelance problems. The
              fastest way to reach me is email.
            </p>
            <div className="hero-cta">
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                <FiMail /> Say hello
              </a>
              <button className="btn" onClick={copyEmail}>
                <FiCopy /> Copy email
              </button>
              <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">
                <FiDownload /> Full-stack resume
              </a>
              <a className="btn" href={profile.resumeBackend} target="_blank" rel="noreferrer">
                <FiDownload /> Backend resume
              </a>
            </div>
          </div>
          <ul className="contact-list">
            <li>
              <FiMail /> <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <FiPhone /> <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
            </li>
            <li>
              <FiLinkedin />{" "}
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                linkedin.com/in/rajan-kumar
              </a>
            </li>
            <li>
              <FiGithub />{" "}
              <a href={profile.github} target="_blank" rel="noreferrer">
                github.com/rajan624
              </a>
            </li>
            <li>
              <FiMapPin /> {profile.location}
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner mono">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span className="dim">Designed & built by me · React</span>
        <span className="footer-social">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <FiGithub />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FiLinkedin />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <FiMail />
          </a>
        </span>
      </div>
    </footer>
  );
}
