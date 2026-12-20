import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'

// Dark/light switch with a subtle icon swap animation. Theme state and
// persistence live in ThemeContext / useTheme().
function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark'
  const shouldReduceMotion = useReducedMotion()

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={!isDark}
      className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted hover:text-accent hover:border-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg overflow-hidden"
      data-cursor-hover
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={shouldReduceMotion ? false : { rotate: -90, opacity: 0, scale: 0.7 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={shouldReduceMotion ? undefined : { rotate: 90, opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center justify-center"
        >
          {isDark ? <Sun size={16} strokeWidth={2} /> : <Moon size={16} strokeWidth={2} />}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}

export default ThemeToggle
