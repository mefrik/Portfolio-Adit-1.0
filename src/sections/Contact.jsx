import Reveal from "../components/Reveal";
import { profile } from "../data/portfolio";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section className="contact-section section-wrap" id="contact">
      <Reveal>
        <span className="story-chapter-label">CHAPTER 06 — WHAT'S NEXT</span>

        <span className="eyebrow">LET'S CONNECT</span>

        <h2>
          Let's turn ideas
          <br />
          <span className="muted">into meaningful work.</span>
        </h2>

        <p>
          I'm open to opportunities and collaborations involving business
          analysis, digital product development, data-driven initiatives, and
          practical AI solutions. If you have an idea, a challenge, or a project
          worth exploring, let's start a conversation.
        </p>

        <a className="button button-dark" href={`mailto:${profile.email}`}>
          Get in touch <ArrowUpRight size={16} />
        </a>
      </Reveal>

      <div className="contact-bottom">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>

        <div>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={16} /> GitHub
          </a>

          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin size={16} /> LinkedIn
          </a>

          <a href={`mailto:${profile.email}`}>
            <Mail size={16} /> Email
          </a>
        </div>

        <a href="#home">Back to top ↑</a>
      </div>
    </section>
  );
}
