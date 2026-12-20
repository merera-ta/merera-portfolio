import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

// Snappy custom cursor for fine-pointer desktops. Both overlays use
// `pointer-events-none` so they never intercept clicks or hover events.
// Disabled automatically on touch devices and for prefers-reduced-motion.
function CustomCursor() {
  const shouldReduceMotion = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [label, setLabel] = useState(null)
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const visibleRef = useRef(false)
  const stateRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, hasMoved: false })

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)')
    const sync = () => setEnabled(media.matches && !shouldReduceMotion)
    sync()
    media.addEventListener?.('change', sync)
    return () => media.removeEventListener?.('change', sync)
  }, [shouldReduceMotion])

  useEffect(() => {
    if (!enabled) return undefined

    document.documentElement.classList.add('custom-cursor')

    let frame
    let lastTime = performance.now()

    const setVisibility = (show) => {
      if (visibleRef.current === show) return
      visibleRef.current = show
      if (dotRef.current) dotRef.current.dataset.visible = show ? 'true' : 'false'
      if (ringRef.current) ringRef.current.dataset.visible = show ? 'true' : 'false'
    }

    const move = (e) => {
      const s = stateRef.current
      const { clientX, clientY } = e

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0) translate(-50%, -50%)`
      }

      if (!s.hasMoved) {
        s.x = clientX
        s.y = clientY
        s.hasMoved = true
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0) translate(-50%, -50%)`
        }
      }

      s.targetX = clientX
      s.targetY = clientY
      setVisibility(true)
    }

    const animateRing = (now) => {
      const dt = Math.min((now - lastTime) / 16.667, 3)
      lastTime = now
      const s = stateRef.current

      if (s.hasMoved) {
        // Frame-rate independent snappy follow (high responsiveness, zero sluggish lag)
        const ease = 1 - Math.pow(1 - 0.42, dt)
        s.x += (s.targetX - s.x) * ease
        s.y += (s.targetY - s.y) * ease
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${s.x}px, ${s.y}px, 0) translate(-50%, -50%)`
        }
      }

      frame = requestAnimationFrame(animateRing)
    }

    const setHoverState = (e) => {
      if (!(e.target instanceof Element)) return
      const labelEl = e.target.closest('[data-cursor-label]')
      const hoverEl = e.target.closest(
        'a, button, [role="button"], input, textarea, [data-cursor-hover]'
      )
      const nextLabel = labelEl ? labelEl.getAttribute('data-cursor-label') : null
      const nextHover = Boolean(hoverEl || labelEl)
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel))
      setHovering((prev) => (prev === nextHover ? prev : nextHover))
    }

    const handleLeave = () => setVisibility(false)
    const handleEnter = () => {
      if (stateRef.current.hasMoved) setVisibility(true)
    }

    window.addEventListener('mousemove', move, { passive: true })
    window.addEventListener('mouseover', setHoverState, { passive: true })
    document.addEventListener('mouseleave', handleLeave)
    document.addEventListener('mouseenter', handleEnter)
    frame = requestAnimationFrame(animateRing)

    return () => {
      document.documentElement.classList.remove('custom-cursor')
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', setHoverState)
      document.removeEventListener('mouseleave', handleLeave)
      document.removeEventListener('mouseenter', handleEnter)
      cancelAnimationFrame(frame)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      <div
        ref={dotRef}
        data-visible="false"
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[200] h-1.5 w-1.5 rounded-full bg-accent will-change-transform transition-opacity duration-150 data-[visible=false]:opacity-0 ${
          label ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <div
        ref={ringRef}
        data-visible="false"
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[200] flex items-center justify-center rounded-full border will-change-transform transition-[width,height,border-color,background-color,opacity] duration-150 ease-out data-[visible=false]:opacity-0 ${
          label
            ? 'h-16 w-16 border-accent bg-bg/90 backdrop-blur-sm'
            : hovering
              ? 'h-9 w-9 border-accent bg-accent/5'
              : 'h-6 w-6 border-ink/40'
        }`}
      >
        {label && (
          <span className="font-mono text-[9px] uppercase tracking-wide text-accent text-center leading-tight px-1">
            {label}
          </span>
        )}
      </div>
    </>
  )
}

export default CustomCursor
