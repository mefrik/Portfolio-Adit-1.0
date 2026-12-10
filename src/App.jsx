import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { Link, Route, Routes, useLocation } from "react-router-dom";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Expertise from "./sections/Expertise";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Contact from "./sections/Contact";
import Resume from "./pages/Resume";
import ChatAssistant from "./features/ai-assistant/ChatAssistant";
import { profile } from "./data/portfolio";

const links = [
  ["About", "about"],
  ["Expertise", "expertise"],
  ["Work", "projects"],
  ["Experience", "experience"],
];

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
  );
}

const pageVariants = {
  initial: {
    opacity: 0,
    y: 8,
  },
  animate: {
    opacity: 1,
    y: 0,
  },
  exit: {
    opacity: 0,
    y: -4,
  },
};

const pageTransition = {
  duration: 0.55,
  ease: [0.22, 1, 0.36, 1],
};

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const isResume = location.pathname === "/resume";

  useEffect(() => {
    document.title = isResume
      ? `${profile.name} — Resume`
      : `${profile.name} — Digital Portfolio`;
  }, [isResume]);

  useEffect(() => {
    setMenuOpen(false);

    if (location.hash) {
      requestAnimationFrame(() => {
        document
          .getElementById(location.hash.slice(1))
          ?.scrollIntoView({ behavior: "smooth" });
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  return (
    <>
      <motion.div className="reading-progress" style={{ scaleX }} />

      <header className="site-header">
        <Link className="brand" to="/" aria-label="Aditya Rachman home">
          AR<span>.</span>
        </Link>

        <nav className={menuOpen ? "nav-open" : ""}>
          {links.map(([label, id]) => (
            <Link key={id} to={`/#${id}`} onClick={() => setMenuOpen(false)}>
              {label}
            </Link>
          ))}

          <Link
            to="/resume"
            onClick={() => setMenuOpen(false)}
            className="nav-contact"
          >
            Resume <ArrowUpRight size={14} />
          </Link>

          <Link
            className="nav-contact"
            to="/#contact"
            onClick={() => setMenuOpen(false)}
          >
            Let's talk <ArrowUpRight size={14} />
          </Link>
        </nav>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          className="page-transition"
          key={location.pathname}
          variants={pageVariants}
          initial={shouldReduceMotion ? false : "initial"}
          animate="animate"
          exit={shouldReduceMotion ? undefined : "exit"}
          transition={shouldReduceMotion ? { duration: 0 } : pageTransition}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/resume" element={<Resume />} />
            <Route
              path="*"
              element={
                <main className="section-wrap section">
                  <h1>Page not found</h1>
                  <Link to="/">Back to Portfolio</Link>
                </main>
              }
            />
          </Routes>
        </motion.div>
      </AnimatePresence>

      <ChatAssistant />
    </>
  );
}
