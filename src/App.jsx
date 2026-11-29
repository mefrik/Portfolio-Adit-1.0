
import { useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Link, Route, Routes, useLocation } from 'react-router-dom'

import Hero from './sections/Hero'
import About from './sections/About'
import Expertise from './sections/Expertise'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Contact from './sections/Contact'
import Resume from './pages/Resume'
import ChatAssistant from './features/ai-assistant/ChatAssistant'
import { profile } from './data/portfolio'

const links = [
  ['About', 'about'],
  ['Expertise', 'expertise'],
  ['Work', 'projects'],
  ['Experience', 'experience']
]

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Expertise />
      <Projects />
      <Experience />
      <Contact />
    </>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  const isResume = location.pathname === '/resume'

  useEffect(() => {
    document.title = isResume
      ? `${profile.name} — Resume`
      : `${profile.name} — Digital Portfolio`
  }, [isResume])

  useEffect(() => {
    setMenuOpen(false)

    if (!location.hash) {
      window.scrollTo(0, 0)
    }
  }, [location.pathname, location.hash])

  return (
    <>
      <motion.div className="reading-progress" style={{ scaleX }} />

      <header className="site-header">
        <Link className="brand" to="/" aria-label="Aditya Rachman home">
          AR<span>.</span>
        </Link>

        <nav className={menuOpen ? 'nav-open' : ''}>
          {links.map(([label, id]) => (
            <a
              key={id}
              href={isResume ? `/#${id}` : `#${id}`}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}

          <Link
            to="/resume"
            onClick={() => setMenuOpen(false)}
            className="nav-contact"
          >
            Resume <ArrowUpRight size={14} />
          </Link>

          <a
            className="nav-contact"
            href={isResume ? '/#contact' : '#contact'}
            onClick={() => setMenuOpen(false)}
          >
            Let's talk <ArrowUpRight size={14} />
          </a>
        </nav>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(value => !value)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="*" element={<main className="section-wrap section">
          <h1>Page not found</h1>
          <Link to="/">Back to Portfolio</Link>
        </main>} />
      </Routes>

      <ChatAssistant />
    </>
  )
}
