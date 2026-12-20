import { motion, useReducedMotion } from "framer-motion";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";
import ProjectVisual from "./ProjectVisual.jsx";

function ProjectShowcase({ project, index, reversed }) {
  const shouldReduceMotion = useReducedMotion();
  const isSoon = Boolean(project.comingSoon);

  return (
    <motion.article
      layout
      initial={shouldReduceMotion ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={shouldReduceMotion ? undefined : { opacity: 0, y: -16 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="group grid md:grid-cols-2 gap-8 md:gap-14 items-center"
    >
      <div className={reversed ? "md:order-2" : ""}>
        <motion.a
          href={isSoon ? undefined : project.demo || project.github}
          target={isSoon ? undefined : "_blank"}
          rel={isSoon ? undefined : "noreferrer noopener"}
          data-cursor-label={isSoon ? undefined : "View Project"}
          aria-label={
            isSoon
              ? `${project.title} coming soon`
              : `Open ${project.title} ${project.demo ? "live demo" : "repository"}`
          }
          aria-disabled={isSoon || undefined}
          tabIndex={isSoon ? -1 : undefined}
          whileHover={
            shouldReduceMotion || isSoon ? undefined : { y: -4, scale: 1.01 }
          }
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className={`relative block rounded-2xl overflow-hidden bg-surface border border-border group-hover:border-accent/40 shadow-2xl shadow-black/25 transition-colors duration-300 aspect-[16/11] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${
            isSoon ? "pointer-events-none opacity-80" : ""
          }`}
        >
          <ProjectVisual type={project.visual} />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          {project.featured && (
            <span className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-accent/15 text-accent border border-accent/35 backdrop-blur-sm">
              featured
            </span>
          )}
          {isSoon && (
            <span className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-accent/15 text-accent border border-accent/35 backdrop-blur-sm">
              coming soon
            </span>
          )}
        </motion.a>
      </div>

      <div className={reversed ? "md:order-1" : ""}>
        <div className="flex items-baseline gap-4 mb-3">
          <span className="font-display text-5xl sm:text-6xl font-semibold text-ink/15 group-hover:text-accent/35 transition-colors duration-500 leading-none select-none">
            {String(index + 1).padStart(2, "0")}
          </span>
          {!isSoon && (
            <ArrowUpRight
              size={22}
              strokeWidth={2}
              className="text-accent opacity-0 -translate-x-2 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300"
              aria-hidden="true"
            />
          )}
        </div>

        <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink mb-4 transition-colors duration-200 group-hover:text-accent">
          {project.title}
        </h3>
        <p className="text-muted leading-relaxed mb-6 max-w-md">
          {project.description}
        </p>

        {project.tech.length > 0 && (
          <ul className="flex flex-wrap gap-2 mb-7" aria-label="Technologies used">
            {project.tech.map((tech) => (
              <li
                key={tech}
                className="font-mono text-[11px] px-3 py-1 rounded-full bg-elevated/70 border border-border text-ink/80 transition-colors duration-200 group-hover:border-border-strong"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap items-center gap-5">
          {isSoon ? (
            <span className="inline-flex items-center font-mono text-[11px] px-3 py-1 rounded-full border border-dashed border-border text-muted/70 cursor-default">
              Coming soon
            </span>
          ) : (
            <>
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer noopener"
                data-cursor-hover
                className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-ink hover:text-accent transition-colors duration-200 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                <Github size={16} strokeWidth={2} aria-hidden="true" />
                Source Code
              </a>
              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer noopener"
                  data-cursor-hover
                  className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-accent hover:text-accent-dim transition-colors duration-200 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                >
                  <ExternalLink size={16} strokeWidth={2} aria-hidden="true" />
                  Live Demo
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 font-mono text-sm text-muted/60 cursor-default">
                  <ExternalLink size={16} strokeWidth={2} aria-hidden="true" />
                  Demo soon
                </span>
              )}
            </>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default ProjectShowcase;
