import { useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Database, Layout, Server, Wrench } from 'lucide-react'
import GlassCard from '../ui/GlassCard.jsx'
import { skillCategories } from '../../data/skills.js'

const EASE = [0.22, 1, 0.36, 1]

const CATEGORY_ICONS = {
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
}

const CATEGORY_SPAN = {
  frontend: 'lg:col-span-7',
  backend: 'lg:col-span-5',
  database: 'lg:col-span-5',
  tools: 'lg:col-span-7',
}

function Skills() {
  const shouldReduceMotion = useReducedMotion()

  const totalSkills = useMemo(
    () => skillCategories.reduce((sum, cat) => sum + cat.skills.length, 0),
    []
  )

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative py-20 md:py-28 scroll-mt-28"
    >
      <div className="max-w-wide mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14"
        >
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="font-mono text-xs text-muted/80">02</span>
              <span className="section-eyebrow">{"// technical stack"}</span>
            </div>
            <h2
              id="skills-heading"
              className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-ink leading-[1.06]"
            >
              Tools &amp; technologies
            </h2>
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted/80 shrink-0">
            {skillCategories.length} domains &middot; {totalSkills} skills
          </p>
        </motion.div>

        {/* Asymmetric Senior Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
          {skillCategories.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Layout
            const spanClass = CATEGORY_SPAN[category.id] ?? 'lg:col-span-6'

            return (
              <motion.div
                key={category.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.06, ease: EASE }}
                className={spanClass}
              >
                <GlassCard
                  glow
                  className="group h-full p-6 sm:p-7 flex flex-col justify-between gap-8 transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong"
                >
                  {/* Card Top Row */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-elevated border border-border text-accent transition-all duration-300 group-hover:border-accent/40 group-hover:bg-accent/10">
                        <Icon size={20} strokeWidth={1.85} aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink tracking-tight">
                          {category.title}
                        </h3>
                        <p className="font-mono text-[11px] text-muted/75 mt-0.5">
                          {category.comment}
                        </p>
                      </div>
                    </div>

                    <span className="font-mono text-xs text-muted/50 select-none">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Tech Chips */}
                  <ul
                    className="flex flex-wrap gap-2.5"
                    aria-label={`${category.title} technologies`}
                  >
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="group/chip inline-flex items-center gap-2 rounded-lg bg-elevated/90 border border-border px-3.5 py-2 font-mono text-xs sm:text-[13px] font-medium text-ink/85 transition-all duration-200 hover:border-accent/55 hover:bg-surface-2 hover:text-accent hover:-translate-y-0.5 cursor-default"
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-accent/50 transition-colors duration-200 group-hover/chip:bg-accent"
                          aria-hidden="true"
                        />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills
