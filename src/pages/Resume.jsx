
import { ArrowLeft, ArrowUpRight, MapPin, Mail, Github, Linkedin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '../data/portfolio'
import { resume } from '../data/resume'

export default function Resume() {
  return (
    <main className="resume-page">
      <div className="resume-container">

        <Link to="/" className="resume-back">
          <ArrowLeft size={15} />
          Back to Portfolio
        </Link>

        <section className="resume-intro">
          {/* <span className="eyebrow">PROFESSIONAL RESUME</span> */}
          <h1>{profile.name}</h1>
          <h2>{profile.role}</h2>
          <p>{resume.summary}</p>

          <div className="resume-contact">
            <span><MapPin size={14} /> {profile.location}</span>
            <a href={`mailto:${profile.email}`}>
              <Mail size={14} /> {profile.email}
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer">
              <Github size={14} /> GitHub
              <ArrowUpRight size={12} />
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={14} /> LinkedIn
              <ArrowUpRight size={12} />
            </a>
          </div>
        </section>

        <div className="resume-divider" />

        <section className="resume-section">
          <span className="eyebrow">01 / EXPERIENCE</span>
          <h2>Professional Experience</h2>

          <div className="resume-timeline">
            {resume.experiences.map((item, index) => (
              <article className="resume-experience" key={`${item.organization}-${item.role}`}>
                <div className="resume-period">
                  <span>{item.period}</span>
                  <span>{item.type}</span>
                </div>

                <div className="resume-experience-content">
                  <span className="resume-index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3>{item.role}</h3>
                  <h4>{item.organization}</h4>

                  <ul>
                    {item.description.map((detail, i) => (
                      <li key={i}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="resume-divider" />

        <section className="resume-section">
          <span className="eyebrow">02 / EDUCATION</span>
          <h2>Education</h2>

          <div className="resume-education-list">
            {resume.education.map((item) => (
              <article className="resume-education" key={item.institution}>
                <span className="resume-period">{item.period}</span>
                <div>
                  <h3>{item.degree}</h3>
                  <h4>{item.institution}</h4>
                  {item.detail && <p>{item.detail}</p>}
                  {item.thesis && (
                    <p className="resume-thesis">
                      <strong>Thesis:</strong> {item.thesis}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="resume-divider" />

        <section className="resume-section">
          <span className="eyebrow">03 / SKILLS</span>
          <h2>Skills & Expertise</h2>

          <div className="resume-skills-grid">
            {Object.entries(resume.skills).map(([category, skills]) => (
              <article className="resume-skill-group" key={category}>
                <h3>{category}</h3>
                <div className="tag-list">
                  {skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="resume-divider" />

        <section className="resume-section">
          <span className="eyebrow">04 / LANGUAGES</span>
          <h2>Languages</h2>

          <div className="resume-languages">
            {resume.languages.map((language) => (
              <div key={language.name}>
                <strong>{language.name}</strong>
                <span>{language.level}</span>
              </div>
            ))}
          </div>
        </section>

        <footer className="resume-footer">
          <p>Interested in working together?</p>
          <a href={`mailto:${profile.email}`} className="button button-dark">
            Get in touch <ArrowUpRight size={15} />
          </a>
        </footer>

      </div>
    </main>
  )
}
