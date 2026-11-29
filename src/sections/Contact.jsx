import Reveal from '../components/Reveal'
import { profile } from '../data/portfolio'
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'

export default function Contact() {
  return <section className="contact-section section-wrap" id="contact">
    <Reveal><span className="eyebrow">HAVE A PROJECT IN MIND?</span><h2>Let’s make<br/><span className="muted">something meaningful.</span></h2><p>Open to conversations about business analysis, digital products, and applied AI.</p><a className="button button-dark" href={`mailto:${profile.email}`}>Get in touch <ArrowUpRight size={16}/></a></Reveal>
    <div className="contact-bottom"><span>© {new Date().getFullYear()} {profile.name}</span><div><a href={profile.links.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a><a href={profile.links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a><a href={`mailto:${profile.email}`}><Mail size={16}/> Email</a></div><a href="#home">Back to top ↑</a></div>
  </section>
}
