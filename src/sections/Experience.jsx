import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { experiences } from '../data/portfolio'

export default function Experience() {
  return <section className="section section-wrap experience-section" id="experience">
    <Reveal><SectionHeading eyebrow="THE JOURNEY" title={<>Learning by <span className="muted">building.</span></>} description="A concise view of the professional and academic foundations behind my work."/></Reveal>
    <div className="timeline">{experiences.map((e, i) => <Reveal key={e.role} delay={i * .08}><article className="timeline-item"><span className="timeline-dot"/><div className="timeline-period">{e.period}</div><div><h3>{e.role}</h3><span className="timeline-org">{e.organization}</span><p>{e.description}</p></div></article></Reveal>)}</div>
  </section>
}
