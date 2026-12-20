import { motion, useReducedMotion } from 'framer-motion'

// Consistent section heading: a monospace "// comment" eyebrow, a large
// Space Grotesk heading (the site's display face), and an optional index
// number set beside it — echoing the numbered sections of the old design
// but rendered as typography rather than a decorative badge.
function SectionTitle({
  eyebrow,
  title,
  titleId,
  description,
  align = 'left',
  index,
  size = 'default',
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion()
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'
  const headingSize =
    size === 'editorial'
      ? 'text-4xl sm:text-5xl lg:text-6xl leading-[1.04]'
      : 'text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08]'

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col gap-3 mb-12 md:mb-16 max-w-2xl ${alignment} ${className}`}
    >
      <div className="flex items-center gap-3">
        {typeof index === 'string' && (
          <span className="font-mono text-xs text-muted/80">{index}</span>
        )}
        {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      </div>
      <h2 id={titleId} className={`font-display font-semibold tracking-tight text-ink ${headingSize}`}>
        {title}
      </h2>
      {description && <p className="text-muted text-base md:text-lg leading-relaxed">{description}</p>}
    </motion.div>
  )
}

export default SectionTitle
