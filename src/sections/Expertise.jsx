
import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, X, Check } from 'lucide-react'

import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { capabilities } from '../data/portfolio'

export default function Expertise() {
  const [activeItem, setActiveItem] = useState(null)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (!activeItem) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveItem(null)
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeItem])

  const animation = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.3, ease: 'easeOut' }

  return (
    <>
      <section
        className="section section-wrap expertise-section"
        id="expertise"
      >
        <Reveal>
          <SectionHeading
            eyebrow="WHAT I DO"
            title={<>Areas of <span className="muted">focus.</span></>}
            description="A combination of business understanding, technical curiosity, and practical problem-solving."
          />
        </Reveal>

        <div className="capability-list">
          {capabilities.map((item, i) => (
            <Reveal key={item.number} delay={i * 0.06}>
              <button
                type="button"
                className="capability-card"
                onClick={() => setActiveItem(item)}
                aria-label={`Explore ${item.title}`}
              >
                <span className="card-number">{item.number}</span>

                <div className="capability-main">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <div className="tag-list">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>

                <ArrowUpRight
                  className="capability-arrow"
                  size={19}
                />
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {activeItem && (
          <motion.div
            className="expertise-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={animation}
            onClick={() => setActiveItem(null)}
          >
            <motion.div
              className="expertise-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="expertise-modal-title"
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 25, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.98 }}
              transition={animation}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="expertise-modal-close"
                onClick={() => setActiveItem(null)}
                aria-label="Close dialog"
              >
                <X size={20} />
              </button>

              <span className="expertise-modal-number">
                EXPERTISE / {activeItem.number}
              </span>

              <h2 id="expertise-modal-title">
                {activeItem.title}
                <span>.</span>
              </h2>

              <p className="expertise-modal-overview">
                {activeItem.details.overview}
              </p>

              <div className="expertise-modal-divider" />

              <div className="expertise-modal-section">
                <h3>Core competencies</h3>

                <ul>
                  {activeItem.details.competencies.map((item) => (
                    <li key={item}>
                      <Check size={15} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="expertise-modal-section">
                <h3>Tools & technologies</h3>

                <div className="expertise-modal-tags">
                  {activeItem.details.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
              </div>

              {activeItem.details.project && (
                <div className="expertise-modal-project">
                  <span>RELATED PROJECT</span>
                  <strong>{activeItem.details.project}</strong>
                </div>
              )}

              <button
                type="button"
                className="expertise-modal-done"
                onClick={() => setActiveItem(null)}
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
