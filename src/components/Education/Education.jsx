import { motion, useReducedMotion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig.js'

// A quiet editorial coda beneath the Journey narrative, matching About's
// restrained metadata treatment without inventing extra cards or credentials.
function Education() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="education"
      aria-label="Education"
      className="pb-24 md:pb-36 scroll-mt-28"
    >
      <div className="max-w-wide mx-auto px-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 border-y border-border py-7"
        >
          <div className="flex items-center gap-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent border border-accent/20 shrink-0">
              <GraduationCap size={20} strokeWidth={2} aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted/80">
                Education
              </p>
              <p className="font-display text-lg sm:text-xl font-medium text-ink">
                {siteConfig.university}{' '}
                <span className="text-muted font-normal">
                  &mdash; {siteConfig.department}, {siteConfig.year}
                </span>
              </p>
            </div>
          </div>

          <span className="font-mono text-[11px] uppercase tracking-[0.14em] px-3 py-1 rounded-full border border-accent/30 bg-accent/10 text-accent">
            currently enrolled
          </span>
        </motion.div>
      </div>
    </section>
  )
}

export default Education
