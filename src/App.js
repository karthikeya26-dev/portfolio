import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    number: "01",
    title: "KAVACH-AI",
    subtitle: "Sovereign Air-Gapped Agentic AI Workbench",
    description:
      "A local-first AI platform for confidential industrial workflows, combining RAG, multimodal document and P&ID analysis, tool orchestration, secure code execution, deterministic calculations, and evidence-based verification.",
    tags: ["Python", "FastAPI", "React", "RAG", "Local LLM", "Docker"],
    featured: true,
    href: "https://github.com/karthikeya26-dev",
  },
  {
    number: "02",
    title: "AI Resume Screening System",
    subtitle: "NLP-powered candidate matching",
    description:
      "An automated screening system that extracts resume information and compares candidate profiles with job requirements using TF-IDF and cosine similarity, with a Streamlit interface and MySQL backend.",
    tags: ["Python", "NLP", "TF-IDF", "Cosine Similarity", "Streamlit", "MySQL"],
    href: "https://github.com/karthikeya26-dev/resume-screener.git",
  },
  {
    number: "03",
    title: "Intelligent Adaptive Learning System",
    subtitle: "Personalized AI-assisted learning",
    description:
      "An adaptive learning concept focused on using learner performance and interaction patterns to personalize learning content, recommendations, and progression.",
    tags: ["Python", "Machine Learning", "NLP", "Recommendation"],
    href: "https://github.com/karthikeya26-dev",
  },
  {
    number: "04",
    title: "Cloud-Native Shop Management",
    subtitle: "Full-stack application with DevOps automation",
    description:
      "A cloud-native shop management architecture combining a React frontend, Flask backend, PostgreSQL, Docker, CI/CD, Kubernetes, Terraform, and AWS deployment concepts.",
    tags: ["React", "Flask", "PostgreSQL", "Docker", "Kubernetes", "Terraform"],
    href: "https://github.com/karthikeya26-dev",
  },
];

const skillGroups = [
  {
    title: "AI / ML",
    skills: ["Machine Learning", "Deep Learning", "NLP", "RAG", "Agentic AI", "Computer Vision"],
  },
  {
    title: "Programming",
    skills: ["Python", "Java", "C++", "C#", "C", "JavaScript"],
  },
  {
    title: "Web / Backend",
    skills: ["React", "HTML", "CSS", "FastAPI", "Flask", "Streamlit"],
  },
  {
    title: "Cloud / DevOps",
    skills: ["Git", "GitHub", "Docker", "Kubernetes", "Terraform", "AWS"],
  },
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Portfolio() {
  return (
    <main className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <nav className="nav container">
        <a href="#top" className="brand">Karthikeya Maddi<span>.</span></a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="nav-cta" href="https://github.com/karthikeya26-dev" target="_blank" rel="noreferrer">
          GitHub <Arrow />
        </a>
      </nav>

      <section id="top" className="hero container">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow">AI & ML • SOFTWARE • BUILDER</p>
          <h1>
            Building intelligent systems
            <span> that solve real problems.</span>
          </h1>
          <p className="hero-text">
            I&apos;m Maddi Karthikeya, an AI & ML student focused on agentic AI,
            machine learning, RAG, software engineering, and practical systems
            that turn ideas into working products.
          </p>
          <div className="hero-actions">
            <a className="primary-btn" href="#projects">Explore projects <Arrow /></a>
            <a className="secondary-btn" href="mailto:karthikeyamaddi78@gmail.com">Let&apos;s connect</a>
          </div>
        </motion.div>

        <motion.div
          className="hero-card glass-card"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="status-row"><span className="status-dot" /> Available for opportunities</div>
          <div className="terminal">
            <div><span className="muted">$</span> whoami</div>
            <strong>AI/ML Engineer in progress</strong>
            <div className="muted">local-first AI • RAG • automation</div>
            <div className="terminal-line" />
            <div><span className="muted">$</span> focus --now</div>
            <strong>Build. Verify. Ship.</strong>
          </div>
        </motion.div>
      </section>

      <section id="about" className="section container">
        <div className="section-label">01 / ABOUT</div>
        <div className="about-grid">
          <div>
            <h2>Curious about AI.<br /><span>Serious about building.</span></h2>
          </div>
          <div className="about-copy">
            <p>
              I&apos;m pursuing B.Tech in AI & ML at the Institute of Aeronautical Engineering.
              My work sits at the intersection of machine learning, software engineering,
              and applied AI systems.
            </p>
            <p>
              I enjoy taking a problem from idea → architecture → implementation → verification,
              with a strong interest in reliable local AI, NLP, RAG pipelines, and developer tooling.
            </p>
          </div>
        </div>

        <div className="metrics">
          <div><strong>AI & ML</strong><span>Primary focus</span></div>
          <div><strong>RAG + Agents</strong><span>Current direction</span></div>
          <div><strong>DSA</strong><span>Problem solving</span></div>
          <div><strong>2028</strong><span>Expected graduation</span></div>
        </div>
      </section>

      <section id="projects" className="section container">
        <div className="section-head">
          <div>
            <div className="section-label">02 / SELECTED WORK</div>
            <h2>Projects with a purpose.</h2>
          </div>
          <p>Focused on substantial systems rather than a long list of small demos.</p>
        </div>

        <div className="project-grid">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              className={`project-card ${project.featured ? "featured" : ""}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
            >
              <div className="project-top">
                <span className="project-number">{project.number}</span>
                {project.featured && <span className="featured-pill">Featured</span>}
              </div>
              <h3>{project.title}</h3>
              <p className="project-subtitle">{project.subtitle}</p>
              <p className="project-description">{project.description}</p>
              <div className="tags">
                {project.tags.map(tag => <span key={tag}>{tag}</span>)}
              </div>
              <a className="project-link" href={project.href} target="_blank" rel="noreferrer">
                View on GitHub <Arrow />
              </a>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="skills" className="section container">
        <div className="section-label">03 / TOOLKIT</div>
        <div className="skills-grid">
          {skillGroups.map(group => (
            <div className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <div className="tags">
                {group.skills.map(skill => <span key={skill}>{skill}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section container education-section">
        <div className="section-label">04 / EDUCATION</div>
        <div className="education-card glass-card">
          <div>
            <h3>B.Tech — Artificial Intelligence & Machine Learning</h3>
            <p>Institute of Aeronautical Engineering, Dundigal, Hyderabad</p>
          </div>
          <div className="education-meta">2025 — 2028<br /><span>Expected</span></div>
        </div>
      </section>

      <section id="contact" className="contact container">
        <div className="section-label">05 / CONTACT</div>
        <h2>Let&apos;s build something<br /><span>worth shipping.</span></h2>
        <p>Open to internships, engineering opportunities, collaborations, and ambitious AI projects.</p>
        <div className="contact-links">
          <a className="primary-btn" href="mailto:karthikeyamaddi78@gmail.com">karthikeyamaddi78@gmail.com <Arrow /></a>
          <a href="https://www.linkedin.com/in/maddi-karthikeya-120606313/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
          <a href="https://github.com/karthikeya26-dev" target="_blank" rel="noreferrer">GitHub <Arrow /></a>
        </div>
      </section>

      <footer className="footer container">
        <span>© 2026 Maddi Karthikeya</span>
        <span>Built with React + Framer Motion</span>
      </footer>
    </main>
  );
}
