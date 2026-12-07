import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Download,
  Code2,
  Database,
  Server,
  Layers3,
  ExternalLink,
  Terminal,
  GraduationCap,
  BriefcaseBusiness,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "./config";
import Analytics from "./components/Analytics";
import ExternalAnchor from "./components/ExternalAnchor";
import InternalLink, { toAppPath } from "./components/InternalLink";
import Seo from "./components/Seo";
import { trackEvent, trackPageView } from "./lib/analytics";
import "./style.css";

const ContactForm = React.lazy(() => import("./components/ContactForm"));
const GitHubActivity = React.lazy(() => import("./components/GitHubActivity"));
const NotFoundPage = React.lazy(() => import("./components/NotFoundPage"));
const ResumePage = React.lazy(() => import("./components/ResumePage"));

const emailHref = `mailto:${siteConfig.links.email}`;

function ProjectLink({ href, icon: Icon, children, emptyLabel = children, ...props }) {
  const content = (
    <>
      <Icon size={15} />
      {href ? children : emptyLabel}
    </>
  );

  if (!href) {
    return (
      <span
        className="project-link project-link-disabled"
        aria-disabled="true"
        title="Live demo coming soon"
      >
        {content}
      </span>
    );
  }

  return (
    <ExternalAnchor className="project-link" href={href} {...props}>
      {content}
    </ExternalAnchor>
  );
}

const skills = [
  { title: "Programming", icon: Code2, items: ["Java", "JavaScript", "C"] },
  {
    title: "Backend",
    icon: Server,
    items: ["Spring Boot", "JDBC", "REST API Development"],
  },
  { title: "Database", icon: Database, items: ["MySQL"] },
  {
    title: "Frontend",
    icon: Layers3,
    items: ["HTML", "CSS", "React.js", "JavaScript"],
  },
  {
    title: "Tools & Platforms",
    icon: Terminal,
    items: ["Git", "GitHub", "IntelliJ IDEA", "VS Code", "Postman"],
  },
  {
    title: "Core CS",
    icon: BriefcaseBusiness,
    items: ["OOP", "DBMS", "Operating Systems", "Computer Networks", "DSA"],
  },
];

const projects = [
  {
    number: "01",
    name: "ShopSphere",
    type: "FULL-STACK E-COMMERCE PLATFORM",
    description:
      "An online shopping experience with product discovery, cart management and order workflows, supported by a secure Spring Boot API.",
    stack: [
      "Java",
      "Spring Boot",
      "React.js",
      "MySQL",
      "Spring Security",
      "JWT",
    ],
    features: [
      "Product search & filtering",
      "JWT authentication and role-based access",
      "Cart, order and inventory workflows",
    ],
    tone: "violet",
    links: siteConfig.projects.shopSphere,
  },
  {
    number: "02",
    name: "DevFlow",
    type: "TEAM COLLABORATION & PROJECT MANAGEMENT",
    description:
      "A project workspace designed to help teams organize work, assign tasks, manage deadlines and follow progress.",
    stack: [
      "Java",
      "Spring Boot",
      "React.js",
      "MySQL",
      "Spring Security",
      "JWT",
    ],
    features: [
      "Project and task management",
      "Role-based access control",
      "Progress tracking and activity history",
    ],
    tone: "cyan",
    links: siteConfig.projects.devFlow,
  },
];

function App({ onNavigate }) {
  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <Seo />
      <header className="topbar">
        <a className="brand" href="#home">
          <span className="brand-mark">A.</span>
          <span>
            AZIZUL<span className="brand-muted"> / PORTFOLIO</span>
          </span>
        </a>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#github">GitHub</a>
          <a href="#education">Education</a>
          <InternalLink to="/resume" onNavigate={onNavigate}>
            Resume
          </InternalLink>
        </nav>
        <div className="nav-actions">
          <ExternalAnchor
            className="social-link"
            href={siteConfig.links.github}
            aria-label="View GitHub profile"
            title="GitHub"
          >
            <Github size={17} />
          </ExternalAnchor>
          <ExternalAnchor
            className="social-link"
            href={siteConfig.links.linkedin}
            aria-label="Connect on LinkedIn"
            title="LinkedIn"
          >
            <Linkedin size={17} />
          </ExternalAnchor>
          <a className="nav-contact" href={emailHref}>
            Let's talk <ArrowUpRight size={15} />
          </a>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" /> OPEN TO LEARNING & OPPORTUNITIES
            </div>
            <h1>
              Building the logic
              <br />
              behind <span>great</span> products.
            </h1>
            <p className="hero-sub">
              I'm <strong>Sk Azizul Hosen</strong> — an aspiring Java Backend
              Developer focused on building reliable APIs and practical software
              with Spring Boot.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowDownRight size={17} />
              </a>
              <ExternalAnchor
                className="button button-ghost"
                href={siteConfig.links.github}
              >
                <Github size={16} /> View GitHub Profile
              </ExternalAnchor>
              <ExternalAnchor
                className="button button-ghost"
                href={siteConfig.links.linkedin}
              >
                <Linkedin size={16} /> Connect on LinkedIn
              </ExternalAnchor>
              <a
                className="button button-ghost"
                href={siteConfig.cvPath}
                download="Azizul_Hosen_CV.pdf"
                onClick={() => trackEvent("cv_download", { location: "hero" })}
              >
                <Download size={16} /> Download CV
              </a>
            </div>
            <div className="hero-meta">
              <span>
                <MapPin size={15} /> Bankura, West Bengal, India
              </span>
              <span className="meta-divider" />
              <a href={emailHref}>
                <Mail size={15} /> Email me
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-grid" />
            <div className="code-window">
              <div className="window-bar">
                <div className="window-dots">
                  <i />
                  <i />
                  <i />
                </div>
                <span>Developer.java</span>
                <span className="window-lock">●</span>
              </div>
              <div className="code-content">
                <div className="code-line">
                  <span className="ln">01</span>
                  <span>
                    <b className="purple">public class</b>{" "}
                    <b className="green">Developer</b> {"{"}
                  </span>
                </div>
                <div className="code-line">
                  <span className="ln">02</span>
                  <span className="indent">
                    <b className="purple">private</b> String focus ={" "}
                    <b className="yellow">"Backend"</b>;
                  </span>
                </div>
                <div className="code-line">
                  <span className="ln">03</span>
                  <span className="indent">
                    <b className="purple">private</b> String stack ={" "}
                    <b className="yellow">"Java + Spring"</b>;
                  </span>
                </div>
                <div className="code-line">
                  <span className="ln">04</span>
                  <span className="indent">
                    <b className="purple">private</b>{" "}
                    <b className="blue">boolean</b> curious ={" "}
                    <b className="orange">true</b>;
                  </span>
                </div>
                <div className="code-line blank">
                  <span className="ln">05</span>
                  <span />
                </div>
                <div className="code-line">
                  <span className="ln">06</span>
                  <span className="indent">
                    <b className="purple">public void</b>{" "}
                    <b className="blue">build</b>() {"{"}
                  </span>
                </div>
                <div className="code-line">
                  <span className="ln">07</span>
                  <span className="indent2">learn();</span>
                </div>
                <div className="code-line">
                  <span className="ln">08</span>
                  <span className="indent2">solveProblems();</span>
                </div>
                <div className="code-line">
                  <span className="ln">09</span>
                  <span className="indent2">shipWithCare();</span>
                </div>
                <div className="code-line">
                  <span className="ln">10</span>
                  <span className="indent">{"}"}</span>
                </div>
                <div className="code-line">
                  <span className="ln">11</span>
                  <span>{"}"}</span>
                </div>
                <div className="cursor-line">
                  <span />
                </div>
              </div>
              <div className="window-footer">
                <span>
                  <i /> Java
                </span>
                <span>UTF-8</span>
                <span>Ln 11, Col 1</span>
              </div>
            </div>
            <div className="floating-chip chip-top">
              <Sparkles size={14} /> Always learning
            </div>
            <div className="floating-chip chip-bottom">
              <span className="chip-symbol">{"{ }"}</span> Backend minded
            </div>
          </div>
          <div className="hero-index">
            01 <span /> INTRODUCTION
          </div>
        </section>

        <section className="ticker">
          <div className="ticker-track">
            <span>JAVA</span>
            <b>✳</b>
            <span>SPRING BOOT</span>
            <b>✳</b>
            <span>REST APIS</span>
            <b>✳</b>
            <span>MYSQL</span>
            <b>✳</b>
            <span>REACT</span>
            <b>✳</b>
            <span>JAVA</span>
            <b>✳</b>
            <span>SPRING BOOT</span>
          </div>
        </section>

        <section className="section-wrap about-section" id="about">
          <div className="section-label">
            <span>01 / ABOUT</span>
            <span className="label-line" />
          </div>
          <div className="about-grid">
            <h2>
              Curious by nature.
              <br />
              <span>Backend by choice.</span>
            </h2>
            <div className="about-text">
              <p>
                I'm pursuing a B.Tech in Computer Science and Engineering and
                working toward becoming a strong Java Backend Developer. I enjoy
                understanding how applications work behind the scenes — from
                designing APIs to organizing data and implementing business
                logic.
              </p>
              <p>
                My current focus is Java, Spring Boot, JDBC and MySQL, while my
                frontend knowledge helps me understand the product end to end.
                I'm continuously learning and turning concepts into practical
                projects.
              </p>
              <a className="text-link" href={emailHref}>
                Get in touch <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <div className="stats-row">
            <div>
              <strong>2024—28</strong>
              <span>B.Tech journey</span>
            </div>
            <div>
              <strong>Java</strong>
              <span>Primary language</span>
            </div>
            <div>
              <strong>Spring Boot</strong>
              <span>Backend focus</span>
            </div>
            <div>
              <strong>Always</strong>
              <span>Learning mindset</span>
            </div>
          </div>
        </section>

        <section className="skills-section" id="skills">
          <div className="section-wrap">
            <div className="section-label">
              <span>02 / TOOLKIT</span>
              <span className="label-line" />
            </div>
            <div className="section-heading">
              <div>
                <h2>
                  My technical <span>toolkit.</span>
                </h2>
                <p>
                  The tools and foundations I'm learning and using to build
                  software.
                </p>
              </div>
              <span className="heading-index">SKILLS / 06</span>
            </div>
            <div className="skills-grid">
              {skills.map(({ title, icon: Icon, items }, i) => (
                <article className="skill-card" key={title}>
                  <div className="skill-card-top">
                    <span className="skill-icon">
                      <Icon size={19} />
                    </span>
                    <span className="skill-number">0{i + 1}</span>
                  </div>
                  <h3>{title}</h3>
                  <div className="skill-tags">
                    {items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <div className="section-label">
            <span>03 / SELECTED WORK</span>
            <span className="label-line" />
          </div>
          <div className="section-heading">
            <div>
              <h2>
                Projects with a <span>purpose.</span>
              </h2>
              <p>
                Practical application ideas focused on real product workflows
                and backend engineering.
              </p>
            </div>
            <span className="heading-index">CASE STUDIES / 02</span>
          </div>
          <div className="projects-list">
            {projects.map((project) => (
              <article
                className={`project-card ${project.tone}`}
                key={project.name}
              >
                <div className="project-top">
                  <span className="project-number">
                    {project.number} / PROJECT
                  </span>
                  <span className="project-type">{project.type}</span>
                </div>
                <div className="project-main">
                  <div>
                    <h3>
                      {project.name}
                      <span className="project-arrow">
                        <ArrowUpRight size={22} />
                      </span>
                    </h3>
                    <p>{project.description}</p>
                  </div>
                  <div className="project-details">
                    <h4>CORE FEATURES</h4>
                    {project.features.map((feature) => (
                      <div className="feature" key={feature}>
                        <span /> {feature}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="project-bottom">
                  <div className="project-bottom-info">
                    <div className="project-stack">
                      {project.stack.map((s) => (
                        <span key={s}>{s}</span>
                      ))}
                    </div>
                  </div>
                  <div className="project-actions">
                    <ProjectLink
                      href={project.links.github}
                      icon={Github}
                      onClick={() =>
                        trackEvent("project_click", {
                          project: project.name,
                          destination: "github",
                        })
                      }
                    >
                      GitHub Repository
                    </ProjectLink>
                    <ProjectLink
                      href={project.links.demo}
                      icon={ExternalLink}
                      emptyLabel="Coming soon"
                      onClick={() =>
                        trackEvent("project_click", {
                          project: project.name,
                          destination: "demo",
                        })
                      }
                    >
                      Live Demo
                    </ProjectLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <React.Suspense
          fallback={
            <section className="github-section" aria-live="polite">
              <div className="section-wrap async-fallback">
                Loading GitHub activity...
              </div>
            </section>
          }
        >
          <GitHubActivity />
        </React.Suspense>

        <section className="education-section" id="education">
          <div className="section-wrap">
            <div className="section-label">
              <span>05 / BACKGROUND</span>
              <span className="label-line" />
            </div>
            <div className="education-grid">
              <div>
                <h2>
                  Learning today.
                  <br />
                  <span>Building tomorrow.</span>
                </h2>
                <p className="education-intro">
                  My academic foundation and certifications.
                </p>
              </div>
              <div className="education-content">
                <article className="timeline-item">
                  <div className="timeline-icon">
                    <GraduationCap size={19} />
                  </div>
                  <div>
                    <span className="timeline-date">
                      2024 — 2028 · EXPECTED
                    </span>
                    <h3>B.Tech — Computer Science & Engineering</h3>
                    <p>Camellia Institute of Engineering and Technology</p>
                    <small>
                      Maulana Abul Kalam Azad University of Technology · Current
                      CGPA: 7.5/10
                    </small>
                  </div>
                </article>
                <article className="timeline-item">
                  <div className="timeline-icon">
                    <GraduationCap size={19} />
                  </div>
                  <div>
                    <span className="timeline-date">2024</span>
                    <h3>Class XII</h3>
                    <p>Shashpur D.N.S Institution</p>
                    <small>
                      West Bengal Council of Higher Secondary Education · 67.8%
                    </small>
                  </div>
                </article>
                <div className="certifications">
                  <h4>CERTIFICATIONS</h4>
                  <div>
                    <span>Programming in Java — NPTEL</span>
                    <b>90%</b>
                  </div>
                  <div>
                    <span>The Joy of Computing Using Python — NPTEL</span>
                    <b>85%</b>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <span className="contact-kicker">
              HAVE A PROJECT OR OPPORTUNITY?
            </span>
            <h2>
              Let's build something
              <br />
              <span>meaningful.</span>
            </h2>
            <a
              className="button button-primary contact-button"
              href={emailHref}
            >
              Say hello <ArrowUpRight size={17} />
            </a>
            <React.Suspense
              fallback={
                <div className="async-fallback" aria-live="polite">
                  Loading contact form...
                </div>
              }
            >
              <ContactForm />
            </React.Suspense>
            <div className="contact-bottom">
              <a href={emailHref}>
                <Mail size={16} /> {siteConfig.links.email}
              </a>
              <span>
                <MapPin size={16} /> Bankura, West Bengal, India
              </span>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <a className="brand" href="#home">
          <span className="brand-mark">A.</span>
          <span>
            AZIZUL<span className="brand-muted"> / PORTFOLIO</span>
          </span>
        </a>
        <div className="footer-links">
          <ExternalAnchor href={siteConfig.links.github} aria-label="GitHub profile">
            <Github size={15} /> GitHub
          </ExternalAnchor>
          <ExternalAnchor
            href={siteConfig.links.linkedin}
            aria-label="LinkedIn profile"
          >
            <Linkedin size={15} /> LinkedIn
          </ExternalAnchor>
          <a href={emailHref} aria-label="Email Azizul Hosen">
            <Mail size={15} /> Email
          </a>
        </div>
        <span>
          Designed & built with React · © {new Date().getFullYear()} Sk Azizul
          Hosen
        </span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

function getRoutePath() {
  const base = siteConfig.basePath.replace(/\/$/, "");
  const pathname = window.location.pathname;
  const route = base && base !== "/" && pathname.startsWith(base)
    ? pathname.slice(base.length)
    : pathname;

  return route.replace(/\/+$/, "") || "/";
}

function RouteFallback() {
  return (
    <div className="route-fallback" role="status">
      Loading portfolio...
    </div>
  );
}

function AppRouter() {
  const [path, setPath] = useState(getRoutePath);

  useEffect(() => {
    const loader = document.getElementById("initial-loader");
    if (!loader) {
      return undefined;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      loader.remove();
      return undefined;
    }

    loader.classList.add("is-hidden");
    const timeoutId = window.setTimeout(() => loader.remove(), 450);
    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    function handlePopState() {
      setPath(getRoutePath());
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    trackPageView(path);
  }, [path]);

  function navigate(to) {
    const href = toAppPath(to);
    window.history.pushState({}, "", href);
    setPath(to);
  }

  let page;
  if (path === "/") {
    page = <App onNavigate={navigate} />;
  } else if (path === "/resume") {
    page = <ResumePage onNavigate={navigate} />;
  } else {
    page = <NotFoundPage onNavigate={navigate} />;
  }

  return (
    <>
      <Analytics />
      <React.Suspense fallback={<RouteFallback />}>{page}</React.Suspense>
    </>
  );
}

createRoot(document.getElementById("root")).render(<AppRouter />);
