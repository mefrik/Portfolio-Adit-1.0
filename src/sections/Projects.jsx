import { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Code2,
  Layers3,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { projects } from "../data/portfolio";

const icons = { ai: Bot, web: Code2, portfolio: Layers3 };

function getDriveImageUrl(url) {
  if (!url) return "";

  if (url.startsWith("/")) return url;

  const match = url.match(/\/file\/d\/([^/?]+)/) || url.match(/[?&]id=([^&]+)/);

  if (!match) return url;

  return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1600`;
}

function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [imageFailed, setImageFailed] = useState(false);
  const imageUrl = getDriveImageUrl(project.image);
  const showImage = imageUrl && !imageFailed;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rotateX = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    reduce ? [0, 0, 0] : [5, 0, -3],
  );

  const y = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    reduce ? [0, 0, 0] : [38, 0, -22],
  );

  const Icon = icons[project.visual] || Layers3;

  return (
    <motion.article
      ref={ref}
      className={`project-card project-${project.visual} ${project.link ? "project-clickable" : ""}`}
      style={{
        rotateX,
        y,
        transformPerspective: 1100,
        zIndex: 3 - index,
      }}
    >
      {project.link && (
        <a
          className="project-card-overlay"
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${project.title}`}
        />
      )}

      <div className={`project-visual ${showImage ? "has-image" : ""}`}>
        {showImage ? (
          <img
            className="project-image"
            src={imageUrl}
            alt={`${project.title} screenshot`}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <>
            <div className="visual-grid" />
            <div className="visual-symbol">
              <Icon size={60} strokeWidth={1} />
            </div>
          </>
        )}

        <span className="visual-index">{project.number}</span>
        <span className="visual-type">{project.category}</span>
      </div>
      {/* <div className="project-visual">
        <div className="visual-grid" />
        <div className="visual-symbol">
          <Icon size={60} strokeWidth={1} />
        </div>
        <span className="visual-index">{project.number}</span>
        <span className="visual-type">{project.category}</span>
      </div> */}

      <div className="project-content">
        <div>
          <span className="eyebrow">{project.status}</span>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
        </div>

        <div className="project-bottom">
          <div className="tag-list">
            {project.stack.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <span className="project-arrow">
            <ArrowUpRight size={18} />
          </span>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  const hasMoreProjects = projects.length > 3;

  return (
    <section className="section section-wrap projects-section" id="projects">
      <Reveal>
        <SectionHeading
          eyebrow="SELECTED WORK"
          title={
            <>
              A few things <span className="muted">I’m building.</span>
            </>
          }
          description="A selection of projects and explorations across business, technology, and automation."
        />
      </Reveal>

      <div className="project-stack">
        {visibleProjects.map((p, i) => (
          <ProjectCard key={p.number} project={p} index={i} />
        ))}
      </div>

      {hasMoreProjects && (
        <div className="projects-toggle-wrap">
          <button
            type="button"
            className="button button-dark projects-toggle"
            onClick={() => setShowAll(!showAll)}
            aria-expanded={showAll}
          >
            {showAll ? (
              <>
                Show Less <ChevronUp size={16} />
              </>
            ) : (
              <>
                Show More Projects <ChevronDown size={16} />
              </>
            )}
          </button>
        </div>
      )}
    </section>
  );
}
