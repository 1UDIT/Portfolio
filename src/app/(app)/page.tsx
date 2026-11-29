"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Github, Linkedin, Download, Code2, Layers3, Server, Database, Terminal } from "lucide-react";

const projects = [
  { name: "Feedback Web", type: "Real-time communication", image: "/img/Feedback.png", stack: "Next.js · MongoDB", github: "https://github.com/1UDIT/chatBox", live: "https://feedbackchat.vercel.app/", number: "01" },
  { name: "Shopping Web", type: "E-commerce experience", image: "/img/Shopping.png", stack: "Next.js · Redux", github: "https://github.com/1UDIT/Shopping-Web-Nextjs", live: "https://shopping-web-nextjs.vercel.app/", number: "02" },
  { name: "Analytics Dashboard", type: "Data visualization", image: "/img/Data_Analytics_Dashboard.png", stack: "React · Python", github: "https://github.com/1UDIT/Analytics-Dashboard-UI", live: "https://analyticsdashboard-xi.vercel.app", number: "03" },
  { name: "Magical UI", type: "Reusable component library", image: "/img/magicalui.png", stack: "React · UI systems", github: "https://github.com/1UDIT/magicalUi", live: "https://magicalui.vercel.app", number: "04" },
];

const skillGroups = [
  { title: "Frontend", icon: Code2, items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Redux Toolkit", "React Query", "Tailwind CSS", "ShadCN UI"] },
  { title: "Backend", icon: Server, items: ["Node.js", "Express.js", "REST APIs", "WebSockets"] },
  { title: "Data & storage", icon: Database, items: ["MySQL", "MongoDB", "Python fundamentals"] },
  { title: "DevOps & tools", icon: Terminal, items: ["Docker", "Linux", "Nginx", "AWS EC2", "Git", "GitHub", "CI/CD fundamentals"] },
];
const responsibilities = [
  "Developed reusable and responsive UI components using React and TypeScript.",
  "Integrated REST APIs and handled asynchronous application data.",
  "Worked with Redux Toolkit and React Query for state and server-data management.",
  "Built responsive interfaces using Tailwind CSS and ShadCN UI.",
  "Integrated backend APIs and verified API responses with backend developers.",
  "Supported staging and production deployments; investigated and resolved UI-related production issues.",
  "Worked with Docker, Linux, Nginx and AWS EC2 for deployment-related activities.",
];
const reveal = { initial: { opacity: 0, y: 22 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-70px" }, transition: { duration: .55 } };

export default function Home() {
  return <div className="site-shell">
    <section className="hero-section" id="home">
      <div className="hero-grid" />
      <div className="hero-orb" />
      <div className="container hero-content">
        <motion.div {...reveal} className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> OPEN TO FRONTEND & FULL-STACK OPPORTUNITIES</div>
          <p className="hero-greeting">Hello, I&apos;m</p>
          <h1>Udit <span>Sharma</span><span className="hero-period">.</span></h1>
          <p className="hero-role">Software Developer <i>·</i> Frontend &amp; Full-Stack Development</p>
          <p className="hero-description">I build scalable, responsive and interactive web applications with modern frontend technologies and thoughtful backend integrations.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">View projects <ArrowDownRight size={17} /></a>
            <a className="button button-outline" href="/resume.pdf" download>Download resume <Download size={16} /></a>
          </div>
          <div className="hero-socials"><a href="https://github.com/1UDIT" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a><span className="social-rule" /><span>Based in India</span></div>
        </motion.div>
        <motion.div className="hero-art" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .12 }} aria-label="Code inspired illustration">
          <div className="art-label"><span>BUILDING FOR THE WEB</span><span>01 / 04</span></div>
          <div className="code-window"><div className="window-top"><div className="window-dots"><b /><b /><b /></div><span>udit / portfolio.tsx</span><span className="window-lock">●</span></div><div className="code-body"><div className="line-numbers">01<br/>02<br/>03<br/>04<br/>05<br/>06<br/>07<br/>08</div><div className="code-lines"><span><em>const</em> developer = &#123;</span><span>&nbsp;&nbsp;name: <strong>&quot;Udit Sharma&quot;</strong>,</span><span>&nbsp;&nbsp;focus: [</span><span>&nbsp;&nbsp;&nbsp;&nbsp;<strong>&quot;Frontend&quot;</strong>,</span><span>&nbsp;&nbsp;&nbsp;&nbsp;<strong>&quot;Full-stack&quot;</strong></span><span>&nbsp;&nbsp;],</span><span>&nbsp;&nbsp;craft: <strong>&quot;thoughtful web&quot;</strong></span><span>&#125;;<i className="cursor-blink">|</i></span></div></div><div className="code-footer"><span><i /> available for new opportunities</span><span>UTF-8&nbsp; · &nbsp;TSX</span></div></div>
          <div className="floating-chip chip-react"><span className="chip-mark">◉</span> React</div><div className="floating-chip chip-ts">TS&nbsp; TypeScript</div><div className="art-coordinate">22°34&apos; N&nbsp; / &nbsp;88°22&apos; E</div>
        </motion.div>
      </div>
      <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
      <div className="hero-tech container"><span>WORKING WITH</span>{["React", "TypeScript", "JavaScript", "Node.js", "MySQL", "Docker", "AWS"].map(x => <b key={x}>{x}</b>)}</div>
    </section>

    <section className="section about-section" id="about"><div className="container">
      <motion.div {...reveal} className="section-heading"><span className="section-index">01 — ABOUT</span><h2>Thoughtful code.<br/><span>Useful experiences.</span></h2></motion.div>
      <div className="about-layout"><motion.div {...reveal} className="about-lead"><span className="quote-mark">“</span><p>I&apos;m a Software Developer with professional experience building and maintaining web applications.</p></motion.div><motion.div {...reveal} className="about-detail"><p>My experience includes developing reusable React components, integrating REST APIs, managing application state, improving UI performance, troubleshooting production issues and collaborating with backend teams.</p><p>I enjoy building practical applications and continuously improving my knowledge of backend development, databases and deployment technologies.</p><div className="interest-row"><span>INTERESTS</span><b>Design systems</b><b>Product engineering</b><b>Cloud &amp; deployment</b></div></motion.div></div>
    </div></section>

    <section className="section experience-section" id="experience"><div className="container">
      <motion.div {...reveal} className="section-heading heading-row"><div><span className="section-index">02 — EXPERIENCE</span><h2>Work that <span>matters.</span></h2></div><span className="heading-note">A steady practice of making<br/>the web work better.</span></motion.div>
      <motion.article {...reveal} className="experience-card"><div className="experience-date"><span className="date-dot" /> JUL 2022 — PRESENT</div><div className="experience-main"><div className="experience-title"><div><h3>Software Developer</h3><p>Saurabhi Media</p></div><span className="experience-tag">PROFESSIONAL EXPERIENCE</span></div><div className="experience-body"><ul>{responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}</ul></div></div><div className="experience-side"><Layers3 size={23}/><span>01</span></div></motion.article>
    </div></section>

    <section className="section skills-section" id="skills"><div className="container"><motion.div {...reveal} className="section-heading heading-row"><div><span className="section-index">03 — TOOLKIT</span><h2>Tools of the <span>trade.</span></h2></div><p className="heading-note">A practical toolkit for building<br/>across the stack.</p></motion.div><div className="skills-grid">{skillGroups.map((group, i) => <motion.article {...reveal} transition={{ duration: .5, delay: i * .07 }} className="skill-group" key={group.title}><div className="skill-group-head"><group.icon size={18}/><h3>{group.title}</h3><span>0{i + 1}</span></div><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></motion.article>)}</div></div></section>

    <section className="section projects-section" id="projects"><div className="container"><motion.div {...reveal} className="section-heading heading-row"><div><span className="section-index">04 — SELECTED WORK</span><h2>Made with <span>intention.</span></h2></div><p className="heading-note">A selection of personal projects<br/>and experiments.</p></motion.div><div className="projects-grid">{projects.map((project, i) => <motion.article {...reveal} transition={{ duration: .5, delay: (i % 2) * .1 }} className="project-card" key={project.name}><a className="project-image" href={project.live || project.github} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}><Image src={project.image} alt={`${project.name} project preview`} fill sizes="(max-width: 720px) 100vw, 50vw" /><span className="project-open"><ArrowUpRight size={18}/></span><span className="project-number">{project.number}</span></a><div className="project-info"><div><span className="project-type">{project.type}</span><h3>{project.name}</h3><p>{project.stack}</p></div><a className="project-github" href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.name} source on GitHub`}><Github size={18}/></a></div></motion.article>)}</div><div className="all-projects"><a href="/Project">Explore all projects <ArrowRight size={16}/></a></div></div></section>

    <section className="contact-section" id="contact"><div className="container contact-inner"><motion.div {...reveal}><span className="section-index">05 — CONTACT</span><h2>Have something<br/><span>good in mind?</span></h2><p>I&apos;m open to conversations about frontend and full-stack opportunities.</p><a className="button button-primary" href="https://github.com/1UDIT" target="_blank" rel="noreferrer">Let&apos;s connect <ArrowUpRight size={17}/></a></motion.div><div className="contact-aside"><a href="https://github.com/1UDIT" target="_blank" rel="noreferrer">github.com/1UDIT <ArrowUpRight size={16}/></a><div className="contact-links"><a href="https://github.com/1UDIT" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a></div></div></div></section>
    <footer className="site-footer"><div className="container"><a href="#home" className="footer-brand">US<span>.</span></a><span>Designed &amp; built by Udit Sharma</span><a href="#home">BACK TO TOP ↑</a><span>© {new Date().getFullYear()} UDIT SHARMA</span></div></footer>
  </div>;
}
