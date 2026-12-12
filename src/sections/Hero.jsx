import { ArrowDown, ArrowUpRight, MoveUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "../data/portfolio";

export default function Hero() {
  const reduce = useReducedMotion();
  const duration = reduce ? 0 : 0.75;

  return (
    <section className="hero hero-editorial section-wrap" id="home">
      <motion.div
        className="hero-copy hero-editorial-copy"
        initial={{ opacity: 0, y: reduce ? 0 : 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration, ease: "easeOut" }}
      >
        {/* <div className="availability">
          <span />
          OPEN TO OPPORTUNITIES
        </div> */}

        <span className="story-chapter-label">
          CHAPTER 01 — THE INTRODUCTION
        </span>

        <motion.p
          className="hero-kicker hero-name"
          initial={{ opacity: 0, y: reduce ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduce ? 0 : 0.12, duration }}
        >
          Hello, I'm Aditya
        </motion.p>

        <motion.h1
          className="hero-editorial-title"
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduce ? 0 : 0.2, duration, ease: "easeOut" }}
        >
          <span>Business</span>
          <span>perspective.</span>
          <span className="title-muted">Technology</span>
          <span className="title-muted">mindset.</span>
        </motion.h1>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: reduce ? 0 : 0.45, duration }}
        >
          I bring together business understanding, analytical thinking, and
          technology to transform complex challenges into clear requirements,
          practical solutions, and meaningful outcomes.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: reduce ? 0 : 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduce ? 0 : 0.55, duration }}
        >
          <a className="button button-dark" href="#projects">
            Explore my work <ArrowUpRight size={16} />
          </a>

          <a className="text-link" href="#about">
            More about me <MoveUpRight size={15} />
          </a>
        </motion.div>
      </motion.div>

      <a className="scroll-cue" href="#about">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={15} />
      </a>
    </section>
  );
}
