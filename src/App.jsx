import { useCallback, useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import {
  Link,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Expertise from "./sections/Expertise";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Contact from "./sections/Contact";
import Resume from "./pages/Resume";
import ChatAssistant from "./features/ai-assistant/ChatAssistant";
import { profile } from "./data/portfolio";
import Reveal from "./components/Reveal";
import SystemIntro from "./components/SystemIntro";

const links = [
  ["About", "about"],
  ["Expertise", "expertise"],
  ["Work", "projects"],
  ["Experience", "experience"],
];

// =====================================================
// STORY BRIDGE
// =====================================================

function StoryBridge({ index, eyebrow, children }) {
  return (
    <div className="section-wrap story-bridge-wrap">
      <Reveal>
        <div className="story-bridge">
          <span className="story-bridge-index">{index}</span>

          <div className="story-bridge-content">
            <span className="story-bridge-eyebrow">{eyebrow}</span>
            <p>{children}</p>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

// =====================================================
// HOME PAGE
// =====================================================

function Home() {
  return (
    <>
      <Hero />

      <StoryBridge index="01 / 05" eyebrow="BEYOND THE INTRODUCTION">
        To understand the work, it helps to understand the thinking behind it.
      </StoryBridge>

      <About />

      <StoryBridge index="02 / 05" eyebrow="FROM PERSPECTIVE TO PRACTICE">
        Understanding a problem is only the beginning. The next step is turning
        it into a clear and practical approach.
      </StoryBridge>

      <Expertise />

      <StoryBridge index="03 / 05" eyebrow="PUTTING IDEAS INTO ACTION">
        Capabilities become meaningful when they move beyond ideas and take
        shape through real projects.
      </StoryBridge>

      <Projects />

      <StoryBridge index="04 / 05" eyebrow="EVERY STEP ADDS PERSPECTIVE">
        Every project and experience contributes to a continuous journey of
        learning, exploring, and building.
      </StoryBridge>

      <Experience />

      <StoryBridge index="05 / 05" eyebrow="THE STORY CONTINUES">
        There are always new problems to understand, ideas to explore, and
        opportunities to create something meaningful.
      </StoryBridge>

      <Contact />
    </>
  );
}

// =====================================================
// PAGE READY DETECTOR
// =====================================================

function PageReady({ onReady, children, scrollTop = false }) {
  useEffect(() => {
    let frame2;

    if (scrollTop) {
      window.scrollTo({
        top: 0,
        behavior: "instant",
      });
    }

    const frame1 = window.requestAnimationFrame(() => {
      frame2 = window.requestAnimationFrame(() => {
        onReady();
      });
    });

    return () => {
      window.cancelAnimationFrame(frame1);

      if (frame2) {
        window.cancelAnimationFrame(frame2);
      }
    };
  }, [onReady, scrollTop]);

  return children;
}

// =====================================================
// PAGE LOADING SCREEN
// =====================================================

function PageLoader({ progress, isClosing, label }) {
  const circumference = 2 * Math.PI * 42;

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label={`${label} ${progress}%`}
      initial={{
        opacity: 1,
        clipPath: "circle(0% at 50% 50%)",
      }}
      animate={{
        opacity: isClosing ? 0 : 1,
        clipPath: isClosing
          ? "circle(0% at 50% 50%)"
          : "circle(150% at 50% 50%)",
      }}
      transition={{
        duration: isClosing ? 0.42 : 0.65,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 49,
        background: "#fafafa",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "18px",
        pointerEvents: "auto",
      }}
    >
      <svg width="100" height="100" viewBox="0 0 100 100">
        {/* Background ring */}
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke="#dedede"
          strokeWidth="5"
        />

        {/* Progress ring */}
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke="#171717"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - progress / 100)}
          transform="rotate(-90 50 50)"
          style={{
            transition: "stroke-dashoffset 0.08s linear",
          }}
        />

        {/* White center */}
        <circle cx="50" cy="50" r="35" fill="#ffffff" />

        {/* AR Logo */}
        <image
          href="/images/ar-logo.svg"
          x="35"
          y="35"
          width="30"
          height="30"
          preserveAspectRatio="xMidYMid meet"
        />
      </svg>

      {/* Percentage */}
      <motion.span
        key={progress}
        initial={{ opacity: 0.5, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          fontSize: "16px",
          fontWeight: 500,
          color: "#171717",
          fontVariantNumeric: "tabular-nums",
          letterSpacing: "0.02em",
        }}
      >
        {progress}%
      </motion.span>

      {/* Loading text */}
      <span
        style={{
          fontSize: "13px",
          fontWeight: 400,
          color: "#777777",
          letterSpacing: "0.04em",
        }}
      >
        {label}
      </span>
    </motion.div>
  );
}

// =====================================================
// PAGE TRANSITION
// =====================================================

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

// =====================================================
// MAIN APP
// =====================================================

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [showSystemIntro, setShowSystemIntro] = useState(() => {
    try {
      return sessionStorage.getItem("aditya-portfolio-intro") !== "completed";
    } catch {
      return false;
    }
  });

  const completeSystemIntro = useCallback(() => {
    try {
      sessionStorage.setItem("aditya-portfolio-intro", "completed");
    } catch {
      // Intro tetap bisa ditutup jika sessionStorage tidak tersedia.
    }

    setShowSystemIntro(false);
  }, []);

  const [isTransitionLoading, setIsTransitionLoading] = useState(false);
  const [isTransitionClosing, setIsTransitionClosing] = useState(false);

  const [loadingProgress, setLoadingProgress] = useState(0);
  const [pageReady, setPageReady] = useState(false);
  const [loadingLabel, setLoadingLabel] = useState("Preparing Resume...");

  const location = useLocation();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const isResume = location.pathname === "/resume";

  // ===================================================
  // PAGE TITLE
  // ===================================================

  useEffect(() => {
    document.title = isResume
      ? `${profile.name} — Resume`
      : `${profile.name} — Portfolio`;
  }, [isResume]);

  // ===================================================
  // LOADING PROGRESS
  // ===================================================

  useEffect(() => {
    if (!isTransitionLoading) return;

    let progress = 0;

    const timer = window.setInterval(() => {
      progress = Math.min(progress + 2, 100);

      setLoadingProgress(progress);

      if (progress >= 100) {
        window.clearInterval(timer);
      }
    }, 28);

    return () => {
      window.clearInterval(timer);
    };
  }, [isTransitionLoading]);

  // ===================================================
  // WAIT UNTIL PAGE READY + PROGRESS 100%
  // ===================================================

  useEffect(() => {
    if (!isTransitionLoading || !pageReady || loadingProgress < 100) {
      return;
    }

    setIsTransitionClosing(true);
  }, [isTransitionLoading, pageReady, loadingProgress]);

  // ===================================================
  // CLOSE LOADING SCREEN
  // ===================================================

  useEffect(() => {
    if (!isTransitionClosing) return;

    const timer = window.setTimeout(() => {
      setIsTransitionLoading(false);
      setIsTransitionClosing(false);
      setLoadingProgress(0);
      setPageReady(false);
    }, 420);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isTransitionClosing]);

  // ===================================================
  // PAGE READY CALLBACK
  // ===================================================

  const handlePageReady = useCallback(() => {
    setPageReady(true);
  }, []);

  // ===================================================
  // NAVIGATION & SCROLL
  // ===================================================

  useEffect(() => {
    setMenuOpen(false);

    // Resume always starts at the top.
    if (location.pathname === "/resume") {
      window.scrollTo({
        top: 0,
        behavior: "instant",
      });

      return;
    }

    // Home section navigation.
    if (location.pathname === "/" && location.hash) {
      const targetId = decodeURIComponent(location.hash.slice(1));

      const timer = window.setTimeout(() => {
        const target = document.getElementById(targetId);
        const header = document.querySelector(".site-header");

        if (!target) return;

        const headerHeight = header?.offsetHeight ?? 78;

        const targetPosition =
          target.getBoundingClientRect().top +
          window.scrollY -
          headerHeight -
          16;

        window.scrollTo({
          top: Math.max(0, targetPosition),
          behavior: "smooth",
        });
      }, 650);

      return () => {
        window.clearTimeout(timer);
      };
    }

    // Home without hash starts at the top.
    if (location.pathname === "/" && !location.hash) {
      window.scrollTo({
        top: 0,
        behavior: "instant",
      });
    }
  }, [location.pathname, location.hash]);

  // ===================================================
  // SHARED PAGE NAVIGATION
  // ===================================================

  const handlePageNavigation = (event, destination) => {
    const targetIsResume = destination.startsWith("/resume");

    // Only show loading when changing between Resume and Portfolio.
    const needsLoading =
      (isResume && !targetIsResume) || (!isResume && targetIsResume);

    if (!needsLoading || isTransitionLoading) {
      return;
    }

    event.preventDefault();

    setMenuOpen(false);
    setLoadingProgress(0);
    setPageReady(false);
    setIsTransitionClosing(false);

    setLoadingLabel(
      targetIsResume ? "Preparing Resume..." : "Preparing Portfolio...",
    );

    setIsTransitionLoading(true);

    // Navigate immediately. The destination renders behind the loader.
    navigate(destination);
  };

  const handleLogoClick = (event) => {
    if (isResume) {
      handlePageNavigation(event, "/");
      return;
    }

    event.preventDefault();
    setMenuOpen(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <>
      <AnimatePresence>
        {showSystemIntro && <SystemIntro onComplete={completeSystemIntro} />}
      </AnimatePresence>

      {/* Reading progress */}
      <motion.div className="reading-progress" style={{ scaleX }} />

      {/* Navbar */}
      <header className="site-header">
        <Link className="brand" to="/" onClick={handleLogoClick}>
          <img
            src="/images/ar-logo.svg"
            alt="Aditya Rachman"
            className="brand-logo"
          />
        </Link>

        <nav className={menuOpen ? "nav-open" : ""}>
          {links.map(([label, id]) => (
            <Link
              key={id}
              to={`/#${id}`}
              onClick={(event) => handlePageNavigation(event, `/#${id}`)}
            >
              {label}
            </Link>
          ))}

          <Link
            className="nav-contact"
            to="/#contact"
            onClick={(event) => handlePageNavigation(event, "/#contact")}
          >
            Let's talk <ArrowUpRight size={14} />
          </Link>

          <Link
            to="/resume"
            onClick={(event) => handlePageNavigation(event, "/resume")}
            className="nav-contact"
          >
            Resume <ArrowUpRight size={14} />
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

      {/* Main page content */}
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          className="page-transition"
          key={location.pathname}
          variants={pageVariants}
          initial={shouldReduceMotion ? false : "initial"}
          animate="animate"
          exit={shouldReduceMotion ? undefined : "exit"}
          transition={
            isTransitionLoading || shouldReduceMotion
              ? { duration: 0 }
              : pageTransition
          }
        >
          <Routes location={location}>
            <Route
              path="/"
              element={
                <PageReady onReady={handlePageReady}>
                  <Home />
                </PageReady>
              }
            />

            <Route
              path="/resume"
              element={
                <PageReady onReady={handlePageReady} scrollTop>
                  <Resume />
                </PageReady>
              }
            />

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

      {/* Page loading overlay */}
      <AnimatePresence>
        {isTransitionLoading && (
          <PageLoader
            progress={loadingProgress}
            isClosing={isTransitionClosing}
            label={loadingLabel}
          />
        )}
      </AnimatePresence>

      {/* AI Assistant */}
      <ChatAssistant />
    </>
  );
}
