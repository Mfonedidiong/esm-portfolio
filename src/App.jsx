import React from 'react'

export default function App() {
  return (
    <main className="portfolio">
      <nav className="navbar">
        <a href="#" className="logo">ESM<span>.</span></a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#work">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <p className="eyebrow">SOFTWARE DEVELOPER & CREATIVE TECHNOLOGIST</p>

        <h1>
          Building digital
          <br />
          experiences with
          <br />
          <span>purpose.</span>
        </h1>

        <p className="intro">
          I'm Edidiong Sunday Mfon. I create meaningful digital
          experiences, build useful technology and turn ideas
          into reality.
        </p>

        <div className="hero-buttons">
          <a href="#work" className="primary-btn">Explore my work ↗</a>
          <a href="#contact" className="secondary-btn">Let's talk</a>
        </div>
      </section>

      <section id="about" className="section">
        <p className="eyebrow">01 / ABOUT ME</p>
        <h2>Technology meets creativity.</h2>
        <p>
          I am passionate about software development, digital
          innovation, entrepreneurship and creating solutions
          that make a difference.
        </p>
      </section>

      <section id="work" className="section">
        <p className="eyebrow">02 / SELECTED WORK</p>
        <h2>Things I've built.</h2>

        <div className="project-grid">
          <article className="project-card">
            <span>01</span>
            <h3>IBOM CONNECT</h3>
            <p>
              A cooperative community management platform
              for savings, contributions and loans.
            </p>
          </article>

          <article className="project-card">
            <span>02</span>
            <h3>VEYORA</h3>
            <p>
              A modern digital news platform bringing
              important stories and opportunities together.
            </p>
          </article>

          <article className="project-card">
            <span>03</span>
            <h3>MY CREATIVE STUDIO</h3>
            <p>
              A digital creative space for ideas,
              experimentation and innovation.
            </p>
          </article>
        </div>
      </section>

      <section id="contact" className="section contact">
        <p className="eyebrow">03 / GET IN TOUCH</p>
        <h2>Have an idea? Let's build something meaningful.</h2>
        <a href="mailto:hello@example.com" className="primary-btn">
          Contact me ↗
        </a>
      </section>

      <footer>
        <p>© {new Date().getFullYear()} Edidiong Sunday Mfon.</p>
        <p>Designed with purpose.</p>
      </footer>
    </main>
  )
}
