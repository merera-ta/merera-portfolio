import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, FolderGit2, Github } from 'lucide-react'
import GlassCard from '../ui/GlassCard.jsx'
import SectionTitle from '../ui/SectionTitle.jsx'
import ProjectShowcase from './ProjectShowcase.jsx'
import { projects, projectTechFilters } from '../../data/projects.js'
import { socialLinks } from '../../data/socialLinks.js'
import { cn } from '../../utils/cn.js'

const ALL = 'All'
const githubLink = socialLinks.find((link) => link.id === 'github')?.href

function Projects() {
  const [filter, setFilter] = useState(ALL)
  const shouldReduceMotion = useReducedMotion()

  const filtered = useMemo(() => {
    if (filter === ALL) return projects
    return projects.filter((project) => project.tech.includes(filter))
  }, [filter])

  const filters = [ALL, ...projectTechFilters]
  const hasProjects = projects.length > 0

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-20 md:py-28 scroll-mt-28"
    >
      <div className="max-w-wide mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
          <SectionTitle
            eyebrow="// projects"
            index="03"
            size="editorial"
            title="Selected work"
            titleId="projects-heading"
            description="Production case studies will be published here as each project goes live."
            className="mb-0 md:mb-0"
          />

          {hasProjects && (
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted/75 shrink-0">
              Showing {filtered.length} of {projects.length}
            </p>
          )}
        </div>

        {hasProjects ? (
          <>
            <div
              className="flex flex-wrap gap-2 mb-16"
              role="group"
              aria-label="Filter projects by technology"
            >
              {filters.map((tech) => {
                const isSelected = filter === tech
                return (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => setFilter(tech)}
                    aria-pressed={isSelected}
                    data-cursor-hover
                    className={cn(
                      'relative font-mono text-xs px-4 py-2 rounded-full border transition-colors duration-200',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
                      isSelected
                        ? 'text-bg border-accent'
                        : 'border-border text-muted hover:text-ink hover:border-border-strong'
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="activeProjectFilter"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 380, damping: 32 }
                        }
                        className="absolute inset-0 rounded-full bg-accent -z-10"
                        aria-hidden="true"
                      />
                    )}
                    {tech}
                  </button>
                )
              })}
            </div>

            <motion.div layout className="flex flex-col gap-20 md:gap-28">
              <AnimatePresence mode="popLayout">
                {filtered.map((project, index) => (
                  <ProjectShowcase
                    key={project.id}
                    project={project}
                    index={index}
                    reversed={index % 2 === 1}
                  />
                ))}
              </AnimatePresence>
            </motion.div>

            {filtered.length === 0 && (
              <p className="text-muted text-sm font-mono">
                No projects match this filter yet.
              </p>
            )}
          </>
        ) : (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <GlassCard
              glow
              className="relative overflow-hidden p-8 sm:p-10 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8 transition-all duration-300 hover:border-border-strong"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-grid opacity-25 [mask-image:radial-gradient(ellipse_70%_70%_at_80%_50%,black,transparent)]"
              />

              <div className="relative flex items-start gap-4 max-w-xl">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-elevated border border-border text-accent">
                  <FolderGit2 size={22} strokeWidth={1.85} aria-hidden="true" />
                </span>
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent mb-3">
                    <span
                      className={`h-1.5 w-1.5 rounded-full bg-accent ${
                        shouldReduceMotion ? '' : 'animate-glowPulse'
                      }`}
                      aria-hidden="true"
                    />
                    In development
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink tracking-tight">
                    Live case studies are on the way
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-muted leading-relaxed">
                    I&rsquo;m preparing my projects for production deployment. Once live, each one will appear here with architecture notes, source code, and a working demo.
                  </p>
                </div>
              </div>

              {githubLink && (
                <a
                  href={githubLink}
                  target="_blank"
                  rel="noreferrer noopener"
                  data-cursor-hover
                  className="relative group inline-flex items-center justify-center gap-2.5 shrink-0 rounded-full border border-border-strong bg-elevated px-5 py-3 font-mono text-xs sm:text-sm font-semibold text-ink hover:border-accent hover:text-accent hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                >
                  <Github size={16} strokeWidth={2} aria-hidden="true" />
                  Follow on GitHub
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              )}
            </GlassCard>
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default Projects
