import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { profile } from "../data/portfolio";
import { ArrowUpRight } from "lucide-react";

const thinkingProcess = [
  {
    number: "01",
    title: "Understand the problem.",
    description:
      "I start by understanding the business context, identifying underlying needs, and breaking complex problems into clear requirements.",
  },
  {
    number: "02",
    title: "Connect the dots.",
    description:
      "I connect business objectives, analytical insights, and technical possibilities to find an approach that makes sense.",
  },
  {
    number: "03",
    title: "Build with purpose.",
    description:
      "I turn those insights into practical solutions, whether through structured processes, digital products, or AI-powered tools.",
  },
];

export default function About() {
  return (
    <section className="section section-wrap about-section" id="about">
      <Reveal>
        <SectionHeading
          chapter="02"
          eyebrow="HOW I THINK"
          title={
            <>
              Turning complexity into
              <br />
              <span className="muted"> clarity and direction.</span>
            </>
          }
          description={profile.intro}
        />
      </Reveal>

      <div className="about-grid">
        <Reveal className="about-portrait">
          <img src="/images/aditya-portrait.png" alt="Aditya Rachman" />
        </Reveal>

        <div className="about-content">
          <Reveal className="about-statement">
            <span className="big-index">01</span>
            <p>
              I believe meaningful solutions begin with understanding the
              problem, not rushing to build the answer.
            </p>
          </Reveal>

          <Reveal delay={0.12} className="about-detail">
            <p>
              My approach brings together business analysis, data-driven
              thinking, web development, and applied AI. I focus on finding
              connections between what people need, what businesses aim to
              achieve, and what technology can make possible.
            </p>

            <a href="#experience" className="inline-link">
              Explore my journey <ArrowUpRight size={15} />
            </a>
          </Reveal>
        </div>
      </div>

      <div className="about-thinking">
        {thinkingProcess.map((item, index) => (
          <Reveal key={item.number} delay={index * 0.1}>
            <article className="thinking-item">
              <span className="big-index">{item.number}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
