import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, Braces, Check,
  ChevronDown, Code2, Github, Linkedin, Menu, Network, Server,
  ShieldCheck, Sparkles, X, GraduationCap, Workflow, Eye
} from "lucide-react";

const projects = [
  {
    number: "01",
    category: "COMPUTER VISION · DEEP LEARNING",
    title: "Real-Time Driver Drowsiness Detection",
    description: "A real-time driver-monitoring project combining facial landmarks and a CNN-based eye-state classifier to help identify signs of drowsiness.",
    stack: ["Python", "OpenCV", "MediaPipe", "MobileNetV2", "TensorFlow"],
    detail: "The project combines Eye Aspect Ratio (EAR) signals with MediaPipe FaceMesh landmarks and a fine-tuned MobileNetV2 model. The hybrid approach brings together geometric signals and image-based classification.",
    github: "https://github.com/gudisaketh/real-time-driver-drowsiness-detection",
    icon: Eye,
  },
  {
    number: "02",
    category: "GENERATIVE AI · NLP",
    title: "GenAI Resume & ATS Analyzer",
    description: "An AI-assisted resume analysis concept designed to help candidates understand how their experience aligns with a job description.",
    stack: ["Python", "LLMs", "NLP", "RAG"],
    detail: "This project explores how language models can structure resume information, compare it with role requirements, and produce actionable feedback. Add the repository and implementation specifics here when ready.",
    icon: BrainCircuit,
  },
  {
    number: "03",
    category: "SALESFORCE · CRM CONFIGURATION",
    title: "Salesforce CRM Configuration",
    description: "Hands-on Salesforce practice covering lead management, record types, data modeling, and declarative platform configuration.",
    stack: ["Salesforce", "Object Manager", "Record Types", "Flows & Automation"],
    detail: "Practical work includes configuring Lead record types and lead processes, testing Web-to-Lead, configuring Account record types, and building a roll-up summary field to support CRM data organization.",
    icon: Workflow,
  },
  {
    number: "04",
    category: "MACHINE LEARNING · ANALYTICS",
    title: "Employee Burnout Analysis & Prediction",
    description: "A machine-learning project exploring employee data to analyze burnout patterns and prediction signals.",
    stack: ["Python", "Pandas", "Machine Learning", "Data Analysis"],
    github: "https://github.com/gudisaketh/Employees-burnout-analysis-and-prediction",
    icon: Network,
  },
];

const skills = [
  { title: "AI & Machine Learning", text: "Machine learning, deep learning, computer vision, NLP, generative AI and retrieval-augmented generation.", icon: BrainCircuit },
  { title: "Salesforce Administration", text: "CRM data modeling, objects and fields, record types, lead processes, access concepts and Lightning configuration.", icon: Workflow },
  { title: "Software Engineering", text: "Programming fundamentals, object-oriented design, REST APIs, application development and problem solving.", icon: Code2 },
];

const tech = ["Python", "Java", "C++", "JavaScript", "React", "TensorFlow", "PyTorch", "OpenCV", "MediaPipe", "Salesforce", "FastAPI", "Git"];

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className={`section-heading ${light ? "light" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const closeMenu = () => setMenuOpen(false);

  const nav = [
    ["About", "#about"], ["Expertise", "#expertise"], ["Projects", "#projects"],
    ["Journey", "#journey"], ["Contact", "#contact"]
  ];

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Saketh Gudi home">
          <span className="brand-mark">&lt;/&gt;</span>
          <span>Saketh Gudi<span className="brand-dot">.</span></span>
        </a>
        <nav className={`desktop-nav ${menuOpen ? "open" : ""}`}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's connect <ArrowUpRight size={15} /></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div className="availability" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
              <span className="availability-dot" /> AI/ML ENGINEERING <span className="availability-divider">·</span> SALESFORCE
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.7 }}>
              Technology that<br />solves <span className="gradient-text">real problems.</span>
            </motion.h1>
            <motion.p className="hero-lede" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
              I'm Saketh — a computer science graduate interested in building intelligent applications and configuring technology that makes work better.
            </motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}>
              <a className="button button-primary" href="#projects">Explore my work <ArrowRight size={17} /></a>
              <a className="button button-secondary" href="#contact">Get in touch <ArrowUpRight size={16} /></a>
            </motion.div>
            <motion.div className="hero-meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
              <span><GraduationCap size={16} /> MS Computer Science</span>
              <span className="meta-separator" />
              <span>Texas A&M University–Corpus Christi</span>
            </motion.div>
          </div>

          <motion.div className="hero-art" initial={{ opacity: 0, scale: 0.94, y: 15 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }}>
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-glow" />
            <div className="art-core"><Braces size={54} strokeWidth={1.5} /></div>
            <div className="floating-card card-ai"><span className="float-icon blue"><BrainCircuit size={19} /></span><span><b>AI / ML</b><small>Intelligent systems</small></span><span className="float-check"><Check size={13} /></span></div>
            <div className="floating-card card-crm"><span className="float-icon teal"><Workflow size={19} /></span><span><b>Salesforce</b><small>Connected workflows</small></span><span className="float-check"><Check size={13} /></span></div>
            <div className="art-caption"><span className="caption-line" /> CURIOUS BY NATURE. BUILT TO SOLVE.</div>
            <div className="art-spark spark-one"><Sparkles size={18} /></div>
            <div className="art-spark spark-two">✳</div>
          </motion.div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        </section>

        <section className="intro-strip">
          <div className="section-wrap intro-inner">
            <span className="intro-label">MY FOCUS</span>
            <p>Bringing together <b>intelligent systems</b>, <b>thoughtful engineering</b> and <b>business technology</b>.</p>
            <span className="intro-symbol">✳</span>
          </div>
        </section>

        <section className="section-wrap about-section" id="about">
          <Reveal><SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curiosity meets <span className="gradient-text">practical thinking.</span></>} description="I enjoy understanding how things work, finding the right tools for a problem, and turning ideas into useful solutions." /></Reveal>
          <div className="about-grid">
            <Reveal className="about-main">
              <p className="about-lead">My background sits at the intersection of computer science, AI/ML and business applications.</p>
              <p>With a Master's degree in Computer Science, I've explored machine learning, deep learning and computer vision through projects, while building practical knowledge of Salesforce administration and CRM configuration.</p>
              <p>I'm especially interested in opportunities where I can keep learning, contribute thoughtfully, and build technology with a clear purpose.</p>
              <a className="text-link" href="#contact">More about my journey <ArrowRight size={16} /></a>
            </Reveal>
            <Reveal delay={0.12} className="about-note">
              <div className="note-top"><span className="note-icon"><Sparkles size={18} /></span><span>THE WAY I APPROACH WORK</span></div>
              <div className="note-item"><b>01</b><span><strong>Understand first</strong><small>Start with the problem, not just the tool.</small></span></div>
              <div className="note-item"><b>02</b><span><strong>Build with intent</strong><small>Choose practical, maintainable solutions.</small></span></div>
              <div className="note-item"><b>03</b><span><strong>Keep improving</strong><small>Learn, test, refine and share.</small></span></div>
            </Reveal>
          </div>
        </section>

        <section className="expertise-section" id="expertise">
          <div className="section-wrap">
            <Reveal><SectionHeading light eyebrow="WHAT I WORK WITH" title={<>Two focus areas. <span className="aqua-text">One curious mind.</span></>} description="A growing toolkit across intelligent applications and business platforms." /></Reveal>
            <div className="expertise-grid">
              {skills.map((skill, i) => {
                const Icon = skill.icon;
                return <Reveal key={skill.title} delay={i * 0.1}><article className="expertise-card">
                  <div className="expertise-icon"><Icon size={23} /></div>
                  <span className="expertise-index">0{i + 1}</span>
                  <h3>{skill.title}</h3><p>{skill.text}</p>
                  <a href={i === 0 ? "#projects" : i === 1 ? "#salesforce-work" : "#skills"}>Explore focus <ArrowUpRight size={15} /></a>
                </article></Reveal>;
              })}
            </div>
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <Reveal><div className="projects-top"><SectionHeading eyebrow="SELECTED WORK" title={<>Ideas turned into <span className="gradient-text">experiments.</span></>} description="A selection of projects and practical work across AI, machine learning and CRM configuration." /><a className="text-link all-work" href="https://github.com/gudisaketh" target="_blank" rel="noreferrer">View GitHub profile <ArrowUpRight size={16} /></a></div></Reveal>
          <div className="projects-grid">
            {projects.map((project, i) => {
              const Icon = project.icon;
              const isOpen = expanded === project.number;
              return <Reveal key={project.number} delay={(i % 2) * 0.1}>
                <article className={`project-card ${isOpen ? "expanded" : ""}`}>
                  <div className="project-card-top"><span>{project.number} / PROJECT</span><span className="project-icon"><Icon size={20} /></span></div>
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3><p>{project.description}</p>
                  <div className="tag-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
                  {isOpen && <motion.p className="project-detail" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{project.detail}</motion.p>}
                  <div className="project-actions">
                    <button onClick={() => setExpanded(isOpen ? null : project.number)}>{isOpen ? "Show less" : "More about this"} <ChevronDown size={15} className={isOpen ? "rotate" : ""} /></button>
                    {project.github && <a href={project.github} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} on GitHub`}><Github size={17} /> GitHub <ArrowUpRight size={14} /></a>}
                  </div>
                </article>
              </Reveal>;
            })}
          </div>
        </section>

        <section className="salesforce-section" id="salesforce-work">
          <div className="section-wrap salesforce-grid">
            <Reveal><div><span className="eyebrow">HANDS-ON PLATFORM WORK</span><h2>Making CRM data<br /><span className="aqua-text">work smarter.</span></h2><p className="salesforce-lede">Building Salesforce administration knowledge through structured learning and hands-on configuration in a practice org.</p><a className="button button-light" href="#contact">Discuss Salesforce opportunities <ArrowRight size={16} /></a></div></Reveal>
            <Reveal delay={0.15}><div className="config-panel">
              <div className="config-panel-head"><span className="config-dot" /><span>CONFIGURATION NOTES</span><span className="config-live">PRACTICE</span></div>
              {[
                ["01", "Lead management", "Record types · Lead processes · Web-to-Lead"],
                ["02", "Data modeling", "Objects · Fields · Relationships · Roll-up summary"],
                ["03", "Access & security", "Profiles · Permission sets · Sharing concepts"],
                ["04", "Lightning experience", "App Builder · Page layouts · Navigation"],
              ].map(([n, title, desc]) => <div className="config-row" key={n}><span>{n}</span><div><b>{title}</b><small>{desc}</small></div><Check size={16} /></div>)}
              <p className="config-footnote"><ShieldCheck size={14} /> Practical learning and configuration — not claimed professional Salesforce employment.</p>
            </div></Reveal>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <Reveal><SectionHeading eyebrow="MY TOOLKIT" title={<>Tools I use to <span className="gradient-text">bring ideas to life.</span></>} description="A snapshot of technologies I've worked with through coursework, projects and hands-on practice." /></Reveal>
          <Reveal><div className="tech-cloud">{tech.map((item, i) => <span key={item} className={i === 0 || i === 9 ? "tech-highlight" : ""}>{item}</span>)}</div></Reveal>
        </section>

        <section className="section-wrap journey-section" id="journey">
          <Reveal><SectionHeading eyebrow="EDUCATION" title={<>The foundation <span className="gradient-text">behind the work.</span></>} /></Reveal>
          <Reveal><div className="education-card"><div className="education-icon"><GraduationCap size={26} /></div><div><span className="education-date">DECEMBER 2025</span><h3>Master of Science in Computer Science</h3><p>Texas A&M University–Corpus Christi</p><span className="education-detail">CGPA: 3.7 / 4.0 <i /> Relevant study: AI, machine learning, deep learning, computer vision, algorithms and advanced software engineering.</span></div><span className="education-mark">MS</span></div></Reveal>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <Reveal><span className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</span><h2>Let's make something<br /><span className="aqua-text">meaningful.</span></h2><p>I'm open to connecting about AI/ML, Salesforce administration and early-career technology opportunities.</p><a className="button button-light" href="https://github.com/gudisaketh" target="_blank" rel="noreferrer">Connect on GitHub <ArrowUpRight size={16} /></a></Reveal>
            <Reveal delay={0.15}><div className="contact-side"><span>CONNECT WITH ME</span><a href="https://github.com/gudisaketh" target="_blank" rel="noreferrer"><Github size={19} /> GitHub <ArrowUpRight size={15} /></a><a href="https://www.linkedin.com/in/saketh-gudi-71ab10226/" target="_blank" rel="noreferrer"><Linkedin size={19} /> LinkedIn <ArrowUpRight size={15} /></a><p className="contact-note">Explore my projects and professional background.</p></div></Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer"><div className="section-wrap footer-inner"><a className="brand footer-brand" href="#home"><span className="brand-mark">&lt;/&gt;</span><span>Saketh Gudi<span className="brand-dot">.</span></span></a><span>Designed with curiosity. Built with purpose.</span><a href="#home">Back to top ↑</a><small>© {new Date().getFullYear()} Saketh Gudi</small></div></footer>
    </div>
  );
}