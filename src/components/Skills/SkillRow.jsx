import { motion, useReducedMotion } from 'framer-motion'

// A single technology in the flowing chain — large display text that lifts
// and shifts color on hover/focus. No card, no border, no icon box: the
// typography itself is the interactive surface.
function SkillWord({ skill, index }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.span
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.4, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      whileHover={shouldReduceMotion ? undefined : { y: -3 }}
      tabIndex={0}
      data-cursor-hover
      className="inline-flex items-center font-display text-2xl sm:text-3xl lg:text-4xl font-medium text-ink/70 hover:text-accent focus-visible:text-accent transition-colors duration-200 cursor-default rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-bg"
    >
      {skill}
    </motion.span>
  )
}

// One category rendered as a row: a small uppercase label on the left (or
// above, on mobile), and its technologies flowing as large text separated
// by a thin mono connector — a chain, not a grid of boxes.
function SkillRow({
  category,
  index,
  isActive = false,
  isDimmed = false,
  onActivate,
  onDeactivate,
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          onDeactivate?.()
        }
      }}
      className={`grid sm:grid-cols-[11rem_1fr] gap-4 sm:gap-8 py-8 sm:py-9 border-t border-border transition-opacity duration-300 ${
        isDimmed ? 'opacity-45' : 'opacity-100'
      }`}
    >
      <div className="flex sm:flex-col items-baseline sm:items-start justify-between sm:justify-start gap-2">
        <p
          className={`font-mono text-xs uppercase tracking-[0.16em] transition-colors duration-200 ${
            isActive ? 'text-accent' : 'text-accent/85'
          }`}
        >
          {category.title}
        </p>
        <p className="font-mono text-[11px] text-muted/70 sm:mt-1">
          {category.comment}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
        {category.skills.map((skill, skillIndex) => (
          <span key={skill} className="inline-flex items-center gap-x-4">
            <SkillWord skill={skill} index={skillIndex} />
            {skillIndex < category.skills.length - 1 && (
              <span
                className="font-mono text-base text-border-strong select-none"
                aria-hidden="true"
              >
                /
              </span>
            )}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export default SkillRow
