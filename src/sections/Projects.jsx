import { useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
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
  const reduce = useReducedMotion();
  const [imageFailed, setImageFailed] = useState(false);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, {
    stiffness: 180,
    damping: 24,
    mass: 0.5,
  });

  const smoothY = useSpring(pointerY, {
    stiffness: 180,
    damping: 24,
    mass: 0.5,
  });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3, 3]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3, -3]);

  const imageUrl = getDriveImageUrl(project.image);
  const showImage = Boolean(imageUrl) && !imageFailed;
  const Icon = icons[project.visual] || Layers3;

  function handlePointerMove(event) {
    if (reduce || event.pointerType !== "mouse") return;

    const rect = event.currentTarget.getBoundingClientRect();

    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function resetPointer() {
    pointerX.set(0);
    pointerY.set(0);
  }

  const Visual = project.link ? motion.a : motion.div;

  const visualProps = {
    className: `project-visual ${showImage ? "has-image" : ""} ${
      project.link ? "project-visual-link" : "project-visual-static"
    }`,
    onPointerMove: handlePointerMove,
    onPointerLeave: resetPointer,
    style: reduce
      ? undefined
      : {
          rotateX,
          rotateY,
          transformPerspective: 900,
        },
    ...(project.link
      ? {
          href: project.link,
          target: "_blank",
          rel: "noopener noreferrer",
          "aria-label": `Visit ${project.title}`,
        }
      : {}),
  };

  return (
    <motion.article
      className="project-card"
      initial={reduce ? false : { opacity: 0, y: 35 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.7,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Visual {...visualProps}>
        {showImage ? (
          <img
            className="project-image"
            src={imageUrl}
            alt={`${project.title} project preview`}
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

        {project.link && (
          <span className="project-image-hint">
            <span>Visit website</span>
            <ArrowUpRight size={14} />
          </span>
        )}
      </Visual>

      <div className="project-content">
        <div className="project-intro">
          <div className="project-meta">
            <span className="eyebrow">{project.status}</span>
            <span className="project-number">PROJECT / {project.number}</span>
          </div>

          <motion.h3
            whileHover={reduce ? undefined : { x: 3 }}
            transition={{ duration: 0.3 }}
          >
            {project.title}
          </motion.h3>

          <p className="project-description">{project.description}</p>

          {project.story && (
            <div className="project-story">
              {[
                ["01 — THE CHALLENGE", project.story.challenge],
                ["02 — THE APPROACH", project.story.approach],
                ["03 — THE DIRECTION", project.story.direction],
              ].map(([label, description], storyIndex) => (
                <motion.div
                  className="project-story-item"
                  key={label}
                  initial={false}
                  whileHover={
                    reduce
                      ? undefined
                      : {
                          x: 4,
                          transition: { duration: 0.25 },
                        }
                  }
                  transition={{
                    duration: 0.3,
                    delay: storyIndex * 0.04,
                  }}
                >
                  <span>{label}</span>
                  <p>{description}</p>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        <div className="project-bottom">
          <div className="tag-list">
            {project.stack.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          {project.link ? (
            <a
              className="project-explore-link"
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Explore ${project.title}`}
            >
              <span>Explore project</span>
              <ArrowUpRight size={15} />
            </a>
          ) : (
            <span className="project-unavailable">In development</span>
          )}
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
          chapter="04"
          eyebrow="IDEAS INTO REAL PROJECTS"
          title={
            <>
              Turning ideas into
              <br />
              <span className="muted">practical solutions.</span>
            </>
          }
          description="From understanding business needs to developing digital products and analytical tools, each project reflects how I approach challenges, connect ideas, and turn concepts into practical solutions."
        />
      </Reveal>

      <div className="project-stack">
        {visibleProjects.map((project, index) => (
          <ProjectCard key={project.number} project={project} index={index} />
        ))}
      </div>

      {hasMoreProjects && (
        <div className="projects-toggle-wrap">
          <button
            type="button"
            className="button button-dark projects-toggle"
            onClick={() => setShowAll((current) => !current)}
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
