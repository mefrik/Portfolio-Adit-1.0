import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { experiences } from "../data/portfolio";

export default function Experience() {
  return (
    <section
      className="section section-wrap experience-section"
      id="experience"
    >
      <Reveal>
        <SectionHeading
          chapter="05"
          eyebrow="THE JOURNEY"
          title={
            <>
              A journey across
              <br />
              <span className="muted">business and technology.</span>
            </>
          }
          description="From telecommunications and IT support to business analysis, application development, and financial market research. Each experience has shaped how I understand problems, analyze systems, and develop practical solutions."
        />
      </Reveal>

      <div className="timeline">
        {experiences.map((experience, index) => (
          <Reveal
            key={`${experience.role}-${experience.period}`}
            delay={index * 0.08}
          >
            <article className="timeline-item">
              <span className="timeline-dot" />

              <div className="timeline-period">{experience.period}</div>

              <div className="timeline-content">
                <h3>{experience.role}</h3>
                <span className="timeline-org">{experience.organization}</span>
                <p>{experience.description}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
