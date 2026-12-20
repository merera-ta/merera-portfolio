import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { journey } from '../../data/journey.js'

const EASE = [0.22, 1, 0.36, 1]

// The developer journey as a vertical editorial narrative with a
// scroll-linked progress line that fills as you move through the steps.
function Journey() {
  const shouldReduceMotion = useReducedMotion()
  const listRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 75%', 'end 60%'],
  })

  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="py-24 md:py-36 scroll-mt-28"
    >
      <div className="max-w-wide mx-auto px-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mb-16 md:mb-24"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="font-mono text-xs text-muted/80">04</span>
            <span className="section-eyebrow">{"// journey"}</span>
          </div>
          <h2
            id="journey-heading"
            className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-ink max-w-xl"
          >
            Still early &mdash; here&rsquo;s the path so far.
          </h2>
        </motion.div>

        <ol ref={listRef} className="relative max-w-2xl">
          {/* Base timeline rule */}
          <div
            className="absolute left-[3.25rem] sm:left-[4rem] top-2 bottom-2 w-px bg-border"
            aria-hidden="true"
          />
          {/* Scroll-linked accent progress rule */}
          <motion.div
            className="absolute left-[3.25rem] sm:left-[4rem] top-2 bottom-2 w-px bg-gradient-to-b from-accent via-accent to-violet origin-top"
            style={shouldReduceMotion ? undefined : { scaleY: progressScale }}
            aria-hidden="true"
          />

          {journey.map((step, index) => (
            <motion.li
              key={step.id}
              initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: index * 0.04, ease: EASE }}
              className="group relative flex gap-7 sm:gap-9 pb-12 last:pb-0"
            >
              <span
                className={`shrink-0 w-10 sm:w-12 font-display text-2xl sm:text-3xl font-semibold leading-none pt-1 transition-colors duration-300 ${
                  step.current
                    ? 'text-accent'
                    : 'text-ink/25 group-hover:text-ink/60'
                }`}
              >
                {String(step.id).padStart(2, '0')}
              </span>

              {/* Marker dot on the timeline */}
              <span
                aria-hidden="true"
                className={`absolute left-[3.25rem] sm:left-[4rem] top-3 -translate-x-1/2 h-2.5 w-2.5 rounded-full border-2 border-bg transition-colors duration-300 ${
                  step.current
                    ? 'bg-accent shadow-[0_0_0_4px_rgb(var(--accent)/0.18)]'
                    : 'bg-border-strong group-hover:bg-accent/70'
                }`}
              />

              <div className="pt-0.5 pl-4">
                <h3 className="font-display text-lg sm:text-xl font-semibold text-ink flex items-center gap-2.5 flex-wrap">
                  {step.title}
                  {step.current && (
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/35">
                      in progress
                    </span>
                  )}
                </h3>
                <p className="text-sm sm:text-base text-muted mt-1.5 max-w-lg leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Journey
