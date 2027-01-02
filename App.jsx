import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Menu, X, Github, Linkedin, Mail, Code2, Sparkles } from "lucide-react";

const projects = [
  {
    number: "01",
    name: "IBOM CONNECT",
    type: "Cooperative management platform",
    status: "Completed",
    description: "A cooperative platform for managing savings, contributions, withdrawals and loans.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    url: "https://ibom-connect.vercel.app/",
    github: "https://github.com/Mfonedidiong/ibom-connect",
    tone: "ibom"
  },
  {
    number: "02",
    name: "VEYORA",
    type: "Digital news & information platform",
    status: "In development",
    description: "A Nigeria-first editorial platform covering important stories from Nigeria, Africa and the wider world.",
    stack: ["React", "Vite", "JavaScript", "CSS"],
    url: "",
    github: "",
    tone: "veyora"
  },
  {
    number: "03",
    name: "MY CREATIVE STUDIO",
    type: "Creative website",
    status: "Completed",
    description: "A creative studio website built to present a distinctive visual identity and digital experience.",
    stack: ["React", "Vite", "CSS"],
    url: "https://my-creative-studio-hh2l.vercel.app/",
    github: "https://github.com/Mfonedidiong/my-creative-studio",
    tone: "studio"
  },
  {
    number: "04",
    name: "AFRICAN KINGDOM: THE LOST CROWN",
    type: "2D adventure game",
    status: "In development",
    description: "An African fantasy adventure game concept being developed with Godot.",
    stack: ["Godot", "GDScript", "2D Game Development"],
    url: "",
    github: "",
    tone: "game"
  }
];

const skills = ["React", "JavaScript", "HTML & CSS", "Vite", "Node.js", "Express", "MongoDB", "Git & GitHub", "Vercel", "Godot"];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}>ESM<span>.</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#expertise" onClick={closeMenu}>Expertise</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line"></span> DEVELOPER · DIGITAL CREATOR</div>
            <h1>Ideas into<br/><em>digital experiences.</em></h1>
            <p className="hero-lede">I'm <strong>Edidiong Sunday Mfon</strong> — I design, develop and bring meaningful digital products to life through creativity, technology and thoughtful execution.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore my work <ArrowUpRight size={17}/></a>
              <a className="text-link" href="#about">A little about me <ArrowDownRight size={16}/></a>
            </div>
            <div className="hero-note"><span className="status-dot"></span> Open to learning, building and meaningful collaborations</div>
          </div>
          <div className="portrait-wrap">
            <div className="portrait-frame">
              <img src="/edidiong-portrait.png" alt="Edidiong Sunday Mfon in a professional software development workspace" />
            </div>
            <div className="portrait-caption"><span>EDIDIONG SUNDAY MFON</span><span>PORTFOLIO & STUDIO · 2026</span></div>
            <div className="portrait-stamp"><Code2 size={18}/><span>BUILD<br/>WITH PURPOSE</span></div>
          </div>
          <a className="scroll-cue" href="#work">SCROLL TO EXPLORE <span>↓</span></a>
        </section>

        <section className="work-section section-wrap" id="work">
          <div className="section-heading">
            <div><div className="eyebrow">A SELECTION OF MY WORK</div><h2>Selected <em>projects.</em></h2></div>
            <p>Different ideas. Different challenges.<br/>One commitment to thoughtful building.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className={`project-card ${project.tone}`} key={project.number}>
                <div className={`project-visual project-preview ${project.tone}`}>
                  <span className="project-number">{project.number} / 04</span>
                  <span className="preview-label">PROJECT</span>
                  <span className="visual-caption">{project.type}</span>
                </div>
                <div className="project-info">
                  <div className="project-topline"><span>{project.type}</span><span className={project.status === "Completed" ? "status complete" : "status progress"}>{project.status}</span></div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                  <div className="project-actions">
                    {project.url ? <a className="project-link" href={project.url} target="_blank" rel="noreferrer">View live project <ArrowUpRight size={16}/></a> : <span className="project-link muted-link">Live preview coming soon</span>}
                    {project.github ? <a className="project-link github-link" href={project.github} target="_blank" rel="noreferrer"><Github size={15}/> View on GitHub <ArrowUpRight size={15}/></a> : <span className="project-link muted-link github-link">GitHub link to be added</span>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="section-wrap about-inner">
            <div className="about-kicker"><Sparkles size={16}/> THE PERSON BEHIND THE PROJECTS</div>
            <div className="about-content">
              <h2>Curiosity drives me.<br/><em>Creation moves me.</em></h2>
              <div className="about-text">
                <p>I enjoy turning ideas into useful, engaging digital experiences. My work brings together design thinking, problem-solving and software development.</p>
                <p>From community-focused platforms to editorial products and creative experiments, I'm continually learning, building and refining my craft.</p>
                <a className="light-link" href="#contact">Let's create something meaningful <ArrowUpRight size={17}/></a>
              </div>
            </div>
            <div className="about-signature">Edidiong Sunday Mfon<span>.</span></div>
          </div>
        </section>

        <section className="expertise-section section-wrap" id="expertise">
          <div className="section-heading">
            <div><div className="eyebrow">TOOLS OF THE TRADE</div><h2>My growing <em>toolkit.</em></h2></div>
            <p>Technologies and tools I use<br/>to turn concepts into working products.</p>
          </div>
          <div className="skills-grid">{skills.map((skill, i) => <div className="skill" key={skill}><span>0{i + 1}</span>{skill}<ArrowUpRight size={15}/></div>)}</div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div className="eyebrow gold-eyebrow">HAVE AN IDEA IN MIND?</div>
            <h2>Let's build something<br/><em>worth remembering.</em></h2>
            <p>I'm interested in meaningful projects, collaborations and opportunities to keep growing.</p>
            <a className="button button-gold" href="mailto:hello@edidiong.dev">Start a conversation <ArrowUpRight size={17}/></a>
            <div className="contact-foot"><span>EDIDIONG SUNDAY MFON</span><span>DEVELOPER · DIGITAL CREATOR</span></div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home">ESM<span>.</span></a>
        <span>Designed with intention. Built with purpose.</span>
        <span>© 2026 Edidiong Sunday Mfon</span>
      </footer>
    </div>
  );
}

export default App;