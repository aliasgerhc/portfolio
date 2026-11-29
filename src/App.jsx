import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  Code2,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  Sparkles,
  Sun,
  Moon,
  X,
} from "lucide-react";

const profile = {
  name: "Aliasger Huzaifa Chechatwala",
  role: "Software Engineer | Python | C# | .NET | PHP | JavaScript | REST APIs | AngularJS | SQL | AI/ML",
  location: "Pune District, Maharashtra, India · On-site",
  email: "aliasger.hc@gmail.com",
  github: "https://github.com/aliasgerhc",
  linkedin: "https://www.linkedin.com/in/aliasger-huzaifa-chechatwala",
  linkedinCompany: "https://www.linkedin.com/company/635531/",
};

const navigation = [
  { id: "about", label: "About" },
  { id: "work", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "publication", label: "Publication" },
  { id: "contact", label: "Contact" },
];

const skills = [
  { title: "Languages", items: ["Python", "JavaScript", "C#", "C++", "PHP", "Java", "SQL"] },
  { title: "Frameworks & web", items: ["React.js", "Node.js", "Express.js", "AngularJS", ".NET", "ASP.NET", "Django", "Flask", "REST APIs"] },
  { title: "Data & tools", items: ["MySQL", "PostgreSQL", "MongoDB", "Git", "Postman", "Data Visualization"] },
  { title: "AI & analytics", items: ["Machine Learning", "Deep Learning", "NLP", "LLMs", "Google Gemini", "Claude Code", "Claude Skills", "OTT Personalization & QoE", "Business Intelligence"] },
  { title: "CS fundamentals", items: ["Data Structures & Algorithms", "Object-Oriented Programming", "Debugging", "Software Testing"] },
  { title: "Soft skills", items: ["Teamwork", "Leadership", "Strong work ethic", "Communication", "Adaptability", "Problem-solving"] },
];

const languages = [
  "English · Full professional",
  "Gujarati · Native or bilingual",
  "Hindi · Native or bilingual",
  "Marathi · Limited working",
];

const projects = [
  {
    name: "ContentPilot",
    category: "Full-stack",
    description:
      "A Next.js marketing workspace with organization-scoped content and campaigns, a brand-aware copy assistant, approvals, scheduling, team invitations, and private media storage.",
    details:
      "Includes consent-managed email audiences, mock publishing, and live publishing adapters for Meta and X.",
    stack: ["Next.js", "Marketing automation", "Social publishing"],
    icon: Layers3,
    featured: true,
  },
  {
    name: "Web Design & Document Editor",
    category: "Full-stack",
    description:
      "A browser-based design and document editor inspired by Adobe InDesign and Scribus, with a React editor and C#/.NET backend.",
    stack: ["React", "C#", ".NET"],
    icon: Code2,
    featured: true,
  },
  {
    name: "RAG Document Assistant",
    category: "AI & data",
    description:
      "A private document-chat workspace with PDF, DOCX, TXT, and Markdown search, grounded answers, source references, and persistent chat history.",
    stack: ["Python", "RAG", "MySQL"],
    repo: "rag-document-assistant",
    icon: Sparkles,
  },
  {
    name: "EduAI",
    category: "AI & data",
    description:
      "An AI-powered student workspace for course planning, Gemini tutoring, lecture summaries, PDF conversations, quizzes, and progress tracking.",
    stack: ["React", "Vite", "Gemini"],
    repo: "ai-learning",
    demo: "https://ctech.great-site.net/ai-learning/",
    icon: Sparkles,
  },
  {
    name: "Ledgerly GST Billing Desk",
    category: "Full-stack",
    description:
      "A React, PHP, and MySQL accounting and billing starter for Indian small businesses, covering customer and product records, GST invoices, expenses, a chart of ledgers, double-entry vouchers, a day book, cash/bank view, trial balance, profit/loss, balance sheet, and stock summary.",
    stack: ["React", "PHP", "MySQL", "GST"],
    repo: "HisabPro",
    icon: BriefcaseBusiness,
  },
  {
    name: "Stride Project Workspace",
    category: "Full-stack",
    description:
      "A collaborative project and team workspace featuring role-managed spaces, task boards, calendars, project analytics, and activity feeds.",
    stack: ["React", "PHP", "MySQL"],
    repo: "stride-project-management",
    icon: Layers3,
  },
  {
    name: "Asset & Document Management System",
    category: "Full-stack",
    description:
      "A centralized asset and document management system designed for corporations and organizations.",
    stack: ["Asset management", "Document management"],
    icon: BriefcaseBusiness,
  },
  {
    name: "Project Management System",
    category: "Full-stack",
    description:
      "A project management solution for organizing project work, coordinating teams, and tracking progress.",
    stack: ["Project management"],
    icon: Layers3,
  },
  {
    name: "ERP & E-commerce",
    category: "Full-stack",
    description:
      "A role-based Django ERP spanning product and inventory management, customer orders, fulfilment, payments, and reporting.",
    stack: ["Python", "Django"],
    repo: "erp-project",
    icon: BriefcaseBusiness,
  },
  {
    name: "Learning Management System",
    category: "Full-stack",
    description:
      "A role-based platform for course delivery, class and enrolment management, quizzes, attendance, and reporting.",
    stack: ["PHP", "MySQL"],
    repo: "learning-management-system",
    icon: GraduationCap,
  },
  {
    name: "Event Management System",
    category: "Full-stack",
    description:
      "An event registration and attendance platform with QR-enabled attendee cards, browser-based check-in, invitations, and reports.",
    stack: ["PHP", "MySQL"],
    repo: "event-management-system",
    icon: Code2,
  },
  {
    name: "Social Sentiment Analysis",
    category: "AI & data",
    description:
      "A Flask app and LSTM model that classifies submitted text as positive or negative and returns a confidence score.",
    stack: ["Python", "Flask", "LSTM"],
    repo: "sentiment-analysis-on-social-media-posts-with-lstm",
    icon: Sparkles,
  },
  {
    name: "Stock Price Forecasting",
    category: "AI & data",
    description:
      "A research notebook exploring historical market data, LSTM modelling, evaluation, and stock price forecasts.",
    stack: ["Python", "Jupyter", "LSTM"],
    repo: "forecasting-stock-prices-using-lstms",
    icon: Sparkles,
  },
  {
    name: "Resume Screening App",
    category: "AI & data",
    description:
      "A Streamlit app that extracts resume text and predicts its job category using TF-IDF features and a trained classifier.",
    stack: ["Python", "Streamlit", "NLP"],
    repo: "resume-screening-app",
    icon: Sparkles,
  },
  {
    name: "News Portal",
    category: "Full-stack",
    description:
      "A PHP and MySQL publishing system with a reader-facing news feed, category browsing, and an admin area for managing content.",
    stack: ["PHP", "MySQL"],
    repo: "newsportal",
    icon: Layers3,
  },
];

const experience = [
  {
    company: "Elite Infosoft",
    role: "Software Engineer",
    period: "Sep 2023 — Present · Full-time",
    description: "Pune District, Maharashtra, India · On-site",
    points: [
      "Develop and maintain applications using AngularJS, PHP, .NET, C#, and Python; implement features from technical and business requirements.",
      "Integrate RESTful and third-party APIs to connect external services and extend application functionality.",
      "Debug software issues, investigate defects, and implement reliable fixes; perform code reviews, testing, and technical documentation.",
      "Collaborate with senior engineers and cross-functional teams, and evaluate technologies that improve applications and development workflows.",
    ],
  },
  {
    company: "Elite Infosoft",
    role: "Software Engineer Intern",
    period: "Mar 2023 — Aug 2023 · 6 mos",
    description: "Pune District, Maharashtra, India",
    points: [
      "Developed, tested, and documented applications while working with senior engineers.",
      "Investigated defects, implemented fixes, researched improvements, and collaborated on application changes.",
    ],
  },
];

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "Savitribai Phule Pune University",
    schoolUrl: "https://www.linkedin.com/school/15111621/",
    period: "2024 — 2026",
    score: "CGPA 8.43",
    description:
      "Software engineering, AI/ML, deep learning, databases, data structures and algorithms, and web application development.",
  },
  {
    degree: "Bachelor of Business Administration — Computer Applications (BBA CA)",
    school: "Savitribai Phule Pune University",
    schoolUrl: "https://www.linkedin.com/school/15111621/",
    period: "2021 — 2024",
    score: "CGPA 9.11",
    description:
      "Computer applications, programming, databases, software development, and business-oriented computing.",
  },
  {
    degree: "HSC — 12th",
    school: "Sungrace High School and Jr. College",
    period: "2021",
    score: "90.67%",
    description:
      "Completed higher secondary education with a focus on Commerce and business-oriented studies.",
  },
  {
    degree: "SSC — 10th",
    school: "Sungrace High School and Jr. College",
    period: "March 2019",
    score: "88.40%",
    description:
      "Completed secondary education and built a broad academic foundation across core subjects.",
  },
];

const certifications = [
  { title: "Business Intelligence & Analytics", issuer: "IIT Madras" },
  { title: "Python for Data Science", issuer: "IIT Madras" },
  { title: "Deep Learning", issuer: "IIT Kharagpur" },
  { title: "Programming in Java", issuer: "IIT Kharagpur" },
  { title: "Database Management System", issuer: "IIT Kharagpur" },
  { title: "Gen AI Tools & Gen AI 101", issuer: "NASSCOM" },
];

const publication = {
  title: "Temporal Deep Learning for Financial Volatility: An Optimized LSTM Framework for Equity Price Prediction",
  journal: "International Journal of Creative Research Thoughts (IJCRT)",
  date: "October 10, 2025",
  url: "https://ijcrt.org/viewpaperforall.php?paper=IJCRT2510068",
  description:
    "Research applying an optimized LSTM-based deep learning approach to temporal financial data and equity price prediction.",
};

function SectionHeading({ eyebrow, title, note }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {note && <p className="section-note">{note}</p>}
    </div>
  );
}

function App() {
  const [filter, setFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [theme, setTheme] = useState(() =>
    window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark",
  );
  const cursorRef = useRef(null);
  const cursorDotRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const cursorDot = cursorDotRef.current;
    if (
      !cursor ||
      !cursorDot ||
      !window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches
    ) {
      return undefined;
    }

    const appShell = cursor.parentElement;
    appShell.classList.add("custom-cursor-enabled");

    function updateCursor(event) {
      [cursor, cursorDot].forEach((element) => {
        element.style.setProperty("--cursor-x", `${event.clientX}px`);
        element.style.setProperty("--cursor-y", `${event.clientY}px`);
      });
      const isInteractive =
        event.target instanceof Element && Boolean(event.target.closest("a, button, [role='button']"));
      const isText = !isInteractive &&
        event.target instanceof Element &&
        Boolean(event.target.closest("p, h1, h2, h3, h4, li, blockquote, code, pre"));
      cursor.classList.toggle("is-visible", !isText);
      cursor.classList.toggle("is-active", isInteractive);
      cursorDot.classList.toggle("is-visible", !isText);
      cursorDot.classList.toggle("is-active", isInteractive);
      appShell.classList.toggle("is-text-cursor", isText);
    }

    function hideCursor() {
      cursor.classList.remove("is-visible", "is-active");
      cursorDot.classList.remove("is-visible", "is-active");
      appShell.classList.remove("is-text-cursor");
    }

    window.addEventListener("pointermove", updateCursor, { passive: true });
    window.addEventListener("blur", hideCursor);
    appShell.addEventListener("pointerleave", hideCursor);

    return () => {
      appShell.classList.remove("custom-cursor-enabled");
      window.removeEventListener("pointermove", updateCursor);
      window.removeEventListener("blur", hideCursor);
      appShell.removeEventListener("pointerleave", hideCursor);
    };
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-25% 0px -65% 0px", threshold: 0 },
    );

    navigation.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return undefined;
    }

    const sections = document.querySelectorAll("main .section-block, main .contact");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );

    sections.forEach((section) => {
      section.classList.add("scroll-reveal");
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const timeline = document.querySelector(".timeline");
    if (!timeline) return undefined;

    const items = Array.from(timeline.querySelectorAll(".timeline-item"));
    let frame = 0;
    const updateProgress = () => {
      frame = 0;
      const { top, height } = timeline.getBoundingClientRect();
      const focus = window.innerHeight * 0.62;
      const progress = height ? Math.max(0, Math.min(1, (focus - top) / height)) : 0;
      timeline.style.setProperty("--timeline-progress", String(progress));

      let activeItem = null;
      let closestDistance = Infinity;
      if (top < window.innerHeight && top + height > 0) {
        items.forEach((item) => {
          const itemBounds = item.getBoundingClientRect();
          const distance =
            focus < itemBounds.top
              ? itemBounds.top - focus
              : focus > itemBounds.bottom
                ? focus - itemBounds.bottom
                : 0;
          if (distance < closestDistance) {
            activeItem = item;
            closestDistance = distance;
          }
        });
      }
      items.forEach((item) => item.classList.toggle("is-active", item === activeItem));
    };
    const scheduleProgressUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateProgress);
    };

    scheduleProgressUpdate();
    window.addEventListener("scroll", scheduleProgressUpdate, { passive: true });
    window.addEventListener("resize", scheduleProgressUpdate);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleProgressUpdate);
      window.removeEventListener("resize", scheduleProgressUpdate);
    };
  }, []);

  const filters = ["All", "Full-stack", "AI & data"];
  const visibleProjects =
    filter === "All" ? projects : projects.filter((project) => project.category === filter);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="app-shell" data-theme={theme}>
      <span ref={cursorRef} className="theme-cursor-ring" aria-hidden="true" />
      <span ref={cursorDotRef} className="theme-cursor-dot" aria-hidden="true" />
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Aliasger, home">
          <span className="wordmark-bracket">&lt;</span>ac<span className="wordmark-bracket"> /&gt;</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={closeMenu}
              aria-current={activeSection === item.id ? "location" : undefined}
            >
              {item.label}
            </a>
          ))}
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            <span>{theme === "dark" ? "Light" : "Dark"}</span>
          </button>
          <a className="nav-cta" href={profile.github} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight size={14} />
          </a>
          <a
            className="nav-cta nav-resume"
            href={`${import.meta.env.BASE_URL}aliasger-chechatwala-resume-2026.pdf`}
            download="Aliasger-Chechatwala-Resume-2026.pdf"
            onClick={closeMenu}
          >
            <Download size={14} /> Resume
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="availability"><span /> SOFTWARE ENGINEER <span className="availability-location">· PUNE, INDIA · 3+ YEARS</span></p>
            <h1>
              Building
              <br />
              <span className="accent">software</span> that works.
            </h1>
            <p className="hero-intro">
              I’m <strong>Aliasger Huzaifa Chechatwala</strong>, a software engineer focused on
              full-stack products, API integrations, and practical AI—from LLM-powered features to
              machine-learning workflows.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowDownRight size={17} />
              </a>
              <a className="button button-quiet" href={`mailto:${profile.email}`}>
                Get in touch <ArrowUpRight size={16} />
              </a>
              <a
                className="button button-quiet"
                href={`${import.meta.env.BASE_URL}aliasger-chechatwala-resume-2026.pdf`}
                download="Aliasger-Chechatwala-Resume-2026.pdf"
              >
                Download resume <Download size={15} />
              </a>
            </div>
            <div className="hero-socials">
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={16} /> GitHub <ArrowUpRight size={12} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={15} /> LinkedIn <ArrowUpRight size={12} />
              </a>
              <a href={`mailto:${profile.email}`}>
                <Mail size={15} /> Email <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
          <aside className="hero-code-window" aria-label="Code editor illustration">
            <div className="code-window-bar">
              <span className="window-lights"><i /><i /><i /></span>
              <span className="code-tab"><Code2 size={13} /> portfolio.ts</span>
              <span className="code-window-status">●&nbsp; saved</span>
            </div>
            <div className="code-lines" aria-hidden="true">
              <div><span className="line-no">01</span><span className="syntax-purple">const</span> <span className="syntax-blue">engineer</span> = {'{'}</div>
              <div><span className="line-no">02</span>&nbsp;&nbsp;name: <span className="syntax-green">"Aliasger"</span>,</div>
              <div><span className="line-no">03</span>&nbsp;&nbsp;builds: [</div>
              <div><span className="line-no">04</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="syntax-green">"Full-stack apps"</span>,</div>
              <div><span className="line-no">05</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="syntax-green">"Practical AI"</span>,</div>
              <div><span className="line-no">06</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="syntax-green">"Reliable systems"</span></div>
              <div><span className="line-no">07</span>&nbsp;&nbsp;],</div>
              <div><span className="line-no">08</span>&nbsp;&nbsp;status: <span className="syntax-green">"shipping"</span></div>
              <div><span className="line-no">09</span>{'}'}<span className="syntax-cursor" /></div>
            </div>
            <div className="code-window-footer">
              <span><span className="status-dot" /> BUILDING THINGS THAT MATTER</span>
              <span>UTF-8&nbsp; · &nbsp;TS</span>
            </div>
          </aside>
          <a href="#about" className="scroll-cue">
            <ArrowDown size={15} /> SCROLL TO EXPLORE
          </a>
          <div className="hero-aside">PYTHON · .NET · MERN · PHP · WEB · AI/ML</div>
        </section>

        <section className="about section-wrap section-block" id="about">
          <div className="about-grid">
            <div className="about-lead">
              <SectionHeading
                eyebrow="01 — A LITTLE ABOUT ME"
                title={<>Curious by nature.<br />Builder by choice.</>}
              />
              <p>
                I’m a software engineer with <span>3+ years of experience</span> building, scaling,
                and maintaining full-stack web applications.
              </p>
              <p className="about-copy">
                My work spans product features, REST API integrations, and data workflows. I explore
                practical AI through LLM-powered features, AI-assisted experiences, machine learning,
                and NLP — focusing on solutions that address real needs. I care about thoughtful
                engineering, useful details, and software that works reliably in the real world.
              </p>
              <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">
                More about me on LinkedIn <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="skills-panel">
              <div className="skills-panel-top">
                <span className="panel-index">TOOLKIT &amp; LANGUAGES</span>
                <Code2 size={18} />
              </div>
              <div className="skills-grid">
                {skills.map((group) => (
                  <div className="skill-group" key={group.title}>
                    <h3>{group.title}</h3>
                    <div className="skill-tags">
                      {group.items.map((skill) => <span key={skill}>{skill}</span>)}
                    </div>
                  </div>
                ))}
              </div>
              <div className="skill-group skill-group-languages">
                <h3>Spoken languages</h3>
                <div className="skill-tags">
                  {languages.map((language) => <span key={language}>{language}</span>)}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="experience section-wrap section-block" id="work">
          <SectionHeading
            eyebrow="02 — WHERE I’VE BEEN"
            title="Experience that ships."
            note="Elite Infosoft · Pune District, Maharashtra · On-site"
          />
          <div className="timeline">
            {experience.map((job, index) => (
              <article className="timeline-item" key={job.role}>
                <div className="timeline-marker">{String(index + 1).padStart(2, "0")}</div>
                <div className="timeline-main">
                  <div className="timeline-heading">
                    <div>
                      <h3>{job.role}</h3>
                      <a className="company-name" href={profile.linkedinCompany} target="_blank" rel="noreferrer">
                        {job.company} <ArrowUpRight size={12} />
                      </a>
                    </div>
                    <span className="timeline-period">{job.period}</span>
                  </div>
                  <p className="timeline-description">{job.description}</p>
                  <ul>
                    {job.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects section-wrap section-block" id="projects">
          <SectionHeading
            eyebrow="03 — SELECTED PROJECTS"
            title="A few things I’ve built."
            note="A mix of full-stack products and applied AI experiments."
          />
          <div className="project-toolbar">
            <p><span>{String(visibleProjects.length).padStart(2, "0")}</span> PROJECTS</p>
            <div className="filter-list" aria-label="Filter projects">
              {filters.map((item) => (
                <button
                  type="button"
                  key={item}
                  className={filter === item ? "filter-button active" : "filter-button"}
                  onClick={() => setFilter(item)}
                  aria-pressed={filter === item}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="project-grid">
            {visibleProjects.map((project, index) => {
              const Icon = project.icon;
              return (
                <article className="project-card" key={project.repo ?? project.name}>
                  <div className="project-card-top">
                    <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
                    {project.featured && filter === "All" && <span className="project-featured">FEATURED</span>}
                    <span className="project-category">{project.category}</span>
                    <Icon className="project-icon" size={21} strokeWidth={1.6} />
                  </div>
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  {project.details && <p className="project-details">{project.details}</p>}
                  <div className="project-stack">
                    {project.stack.map((item) => <span key={item}>{item}</span>)}
                  </div>
                  <div className="project-links">
                    {project.repo ? (
                      <a href={`${profile.github}/${project.repo}`} target="_blank" rel="noreferrer">
                        <Github size={15} /> Source code <ArrowUpRight size={13} />
                      </a>
                    ) : (
                      <span className="project-private">Independent project · No public repository</span>
                    )}
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`${project.name} live demo`}>
                        <ExternalLink size={15} /> Live demo
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
          <a className="all-projects-link" href={profile.github} target="_blank" rel="noreferrer">
            Find more on GitHub <ArrowRight size={16} />
          </a>
        </section>

        <section className="credentials section-wrap section-block" id="education">
          <SectionHeading eyebrow="04 — THE LEARNING NEVER STOPS" title="Education & credentials." />
          <div className="credentials-grid">
            <div className="education-list">
              {education.map((item) => (
                <article className="education-item" key={item.degree}>
                  <div className="education-icon"><GraduationCap size={18} /></div>
                  <div className="education-info">
                    <h3>{item.degree}</h3>
                    {item.school && (
                      item.schoolUrl ? (
                        <a className="education-school" href={item.schoolUrl} target="_blank" rel="noreferrer">
                          {item.school} <ArrowUpRight size={11} />
                        </a>
                      ) : (
                        <span className="education-school">{item.school}</span>
                      )
                    )}
                    {item.period && <span>{item.period}</span>}
                    {item.description && <p className="education-description">{item.description}</p>}
                  </div>
                  <span className="education-score">{item.score}</span>
                </article>
              ))}
            </div>
            <div className="certification-panel">
              <div className="certification-heading">
                <h3>CERTIFICATIONS</h3>
                <span>{String(certifications.length).padStart(2, "0")} credentials</span>
              </div>
              <div className="certification-list">
                {certifications.map((cert) => (
                  <article className="certification-item" key={cert.title}>
                    <BadgeCheck size={16} aria-hidden="true" />
                    <div>
                      <h4>{cert.title}</h4>
                      <span>{cert.issuer}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="publication section-wrap section-block" id="publication">
          <SectionHeading
            eyebrow="05 — RESEARCH"
            title="Published work."
            note="Exploring deep learning approaches to temporal financial data."
          />
          <article className="publication-card">
            <div className="publication-meta">
              <span>IJCRT</span>
              <span>{publication.date}</span>
            </div>
            <h3>{publication.title}</h3>
            <p className="publication-journal">{publication.journal}</p>
            <p className="publication-description">{publication.description}</p>
            <a className="text-link" href={publication.url} target="_blank" rel="noreferrer">
              Read the publication <ArrowUpRight size={15} />
            </a>
          </article>
        </section>

        <section className="contact section-wrap" id="contact">
          <p className="eyebrow">06 — YOUR TURN</p>
          <h2>Have something<br />good to <span>build?</span></h2>
          <p className="contact-intro">I’m always happy to talk about thoughtful software, new ideas, and interesting challenges.</p>
          <a className="button button-primary contact-button" href={`mailto:${profile.email}`}>
            Say hello <Mail size={16} />
          </a>
          <div className="contact-bottom">
            <span>{profile.location}</span>
            <span>OPEN TO GOOD CONVERSATIONS</span>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="wordmark" href="#home">AC<span>.</span></a>
        <p>Designed & built with care by {profile.name}.</p>
        <div>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={17} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={17} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <Mail size={17} />
          </a>
        </div>
        <a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={13} /></a>
      </footer>
    </div>
  );
}

export default App;
