import { useEffect, useState } from 'react'
import { assets } from './data/assets'
import { music } from './data/music'
import { MusicPlayer } from './components/MusicPlayer'
import { experience } from './data/experience'
import { contactLinks } from './data/contact'
import { projects } from './data/projects'
import './App.css'

const sections = ['home', 'about', 'projects', 'experience', 'contact'] as const

function App() {
  const [activeSection, setActiveSection] = useState<string>('home')
  const [photoIndex, setPhotoIndex] = useState(0)
  const currentPhoto = assets.portraits[photoIndex]

  const changePhoto = (direction: number) => {
    setPhotoIndex((current) => (current + direction + assets.portraits.length) % assets.portraits.length)
  }

  useEffect(() => {
    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.35
      let current: string = 'home'
      for (const id of sections) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= marker) current = id
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = 'contact'
      setActiveSection(current)
    }
    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Astha Patel, home">
          <span className="wordmark-monogram">ap<span>.</span></span>
          <span className="wordmark-label">ASTHA PATEL<br /><i>an engineering journal</i></span>
        </a>
        <nav aria-label="Main navigation">
          {sections.map((section) => (
            <a key={section} href={`#${section}`} className={activeSection === section ? 'nav-active' : undefined} aria-current={activeSection === section ? 'location' : undefined}>
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hello">Hi, I&apos;m</p>
            <h1 id="hero-title">Astha<br /><em>Patel<span>.</span></em></h1>
            <div className="intro-rule" aria-hidden="true"><span>&#10043;</span></div>
            <p className="intro">A computer engineering student with an interest in building practical, reliable technology.</p>
          { /* <p className="detail">At Purdue University, exploring embedded systems, software engineering, and data engineering.</p>*/}
            <div className="hero-actions">
              <a className="action action-primary" href="#projects">View Projects <span aria-hidden="true">&#8599;</span></a>
              <a className="action action-secondary" href={assets.resumes.embeddedSoftware}>R&eacute;sum&eacute; <span aria-hidden="true">&#8599;</span></a>
            </div>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="fabric-layer" style={{ backgroundImage: `url("${assets.botanicalArtwork}")` }} />
            <div className="paper-layer" />
            <div className="art-mat"><img src={assets.botanicalArtwork} alt="" /></div>
            <div className="tape" />
           {/* <div className="art-note"><span>ROOTED IN</span><em>curiosity</em></div>*/}
          </div>
        </section>

        <section className="about-section journal-section" id="about" aria-labelledby="about-title">
          <div className="about-inner">
            <div className="portrait-mat" role="region" aria-roledescription="carousel" aria-label="About me photos">
              <div className="portrait-slide" aria-live="polite" aria-atomic="true">
                {currentPhoto.src ? (
                  <img className="portrait-photo" loading="lazy" decoding="async" src={currentPhoto.src} alt={currentPhoto.alt} />
                ) : (
                  <div className="portrait-placeholder">{currentPhoto.alt}</div>
                )}
              </div>
              <div className="portrait-controls">
                <button type="button" onClick={() => changePhoto(-1)} aria-label="Previous photo">&#8592;</button>
                <span aria-live="polite">{photoIndex + 1} / {assets.portraits.length}</span>
                <button type="button" onClick={() => changePhoto(1)} aria-label="Next photo">&#8594;</button>
              </div>
            </div>
            <div className="about-copy">
              <h2 id="about-title">About me!</h2>
              <div className="section-rule" aria-hidden="true" />
              <p>I&apos;m Astha, a Computer Engineering student at Purdue University interested in embedded systems, software engineering, and data engineering.</p>
              <p>I enjoy exploring how thoughtful software and hardware come together to make useful things.</p>
              <div className="personal-interests"><h3>Beyond engineering</h3><p>Outside of school and work, I enjoy hiking, discovering new music, and traveling whenever I get the chance. If you have a favorite album, I'd love to hear about it! </p></div>
              <MusicPlayer track={music} />
            </div>
          </div>
        </section>

        <section className="projects-section" id="projects" aria-labelledby="projects-title">
          <div className="projects-heading">
            <div className="projects-heading-rule" aria-hidden="true"><span>&#10043;</span></div>
            <h2 id="projects-title">Selected <em>projects</em></h2>
            <p>A collection of things made and explored.</p>
          </div>
          <div className="projects-list">
            {projects.map((project, index) => (
              <article className={`project ${index % 2 === 1 ? 'project-reversed' : ''}`} key={project.title}>
                <div className="project-visual">
                  {project.images.length > 0 ? (
                    <div className="project-images">
                      {project.images.map((image) => <img key={image.src} src={image.src} alt={image.alt} loading="lazy" decoding="async" />)}
                    </div>
                  ) : (
                    <div className="project-placeholder" role="img" aria-label={`Image of ${project.title} coming soon`}><span>Image coming soon</span></div>
                  )}
                </div>
                <div className="project-copy">
                  <h3>{project.title}</h3>
                  <div className="project-rule" aria-hidden="true" />
                  <p>{project.description}</p>
                  {project.githubUrl ? (
                    <a className="project-github" href={project.githubUrl}>View on GitHub <span aria-hidden="true">&#8599;</span></a>
                  ) : project.githubComingSoon ? (
                    <span className="project-github project-github-pending">GitHub <small>Coming soon</small></span>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="experience-section journal-section" id="experience" aria-labelledby="experience-title">
          <div className="section-inner">
            <h2 id="experience-title">Experience <em>&amp; education</em></h2>
            <div className="timeline">
              {experience.map((item) => (
                <article className="timeline-entry" key={`${item.organization}-${item.role}`}>
                  <p className="timeline-date">{item.dates}</p>
                  <div className="timeline-copy">
                    <h3>{item.role}</h3>
                    <p className="timeline-organization">{item.organizationUrl ? <a href={item.organizationUrl}>{item.organization}</a> : item.organization}</p>
                    {item.description && <p className="timeline-description">{item.description}</p>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section journal-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-paper">
            <h2 id="contact-title">Let&apos;s <em>connect</em></h2>
            <p>Thank you for stopping by.</p>
            <ul className="contact-links">
              {contactLinks.map((link) => link.href ? (
                <li key={link.label}><a href={link.href}>{link.label} <span aria-hidden="true">&#8599;</span></a></li>
              ) : (
                <li key={link.label}><span className="contact-pending">{link.label} <small>Coming soon</small></span></li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <footer className="page-footer"><span>ASTHA PATEL</span><span aria-hidden="true">&#10043;</span><span>PURDUE UNIVERSITY</span></footer>
    </div>
  )
}

export default App
