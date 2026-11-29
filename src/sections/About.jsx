
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { profile } from '../data/portfolio'
import { ArrowUpRight } from 'lucide-react'

export default function About() {
  return (
    <section className="section section-wrap about-section" id="about">
      <Reveal>
        <SectionHeading
          eyebrow="A LITTLE ABOUT ME"
          title={
            <>
              Turning ideas into<br />
              <span className="muted"> meaningful solutions.</span>
            </>
          }
          description={profile.intro}
        />
      </Reveal>

      <div className="about-grid">
        <Reveal className="about-portrait">
          <img
            src="/images/aditya-portrait.png"
            alt="Aditya Rachman"
          />
        </Reveal>

        <div className="about-content">
          <Reveal className="about-statement">
            <span className="big-index">01</span>
            <p>
              I enjoy turning complex needs into structured thinking,
              useful systems, and experiences people can actually use.
            </p>
          </Reveal>

          <Reveal delay={.12} className="about-detail">
            <p>
              My interests sit at the intersection of business analysis,
              web development, and applied AI. I value clarity,
              thoughtful execution, and continuous learning.
            </p>
            <a href="#experience" className="inline-link">
              Explore my journey <ArrowUpRight size={15} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
