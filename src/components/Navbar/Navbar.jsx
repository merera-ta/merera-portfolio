import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import { useScrolled } from "../../hooks/useScrollPosition.js";
import { useActiveSection } from "../../hooks/useActiveSection.js";
import { useTheme } from "../../hooks/useTheme.js";
import ThemeToggle from "../ui/ThemeToggle.jsx";
import { cn } from "../../utils/cn.js";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

// Defined once at module scope so useActiveSection doesn't tear down and
// re-create its IntersectionObserver on every render.
const SECTION_IDS = NAV_LINKS.map((link) => link.id);

function NavPath({ id, label, active, onClick, mobile = false }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <a
      href={`#${id}`}
      onClick={onClick}
      aria-current={active ? "true" : undefined}
      className={cn(
        "relative font-mono text-sm font-semibold transition-colors duration-200 rounded-sm",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
        mobile ? "py-1" : "py-1.5",
        active ? "text-accent" : "text-ink/75 hover:text-accent",
      )}
    >
      {label}
      {!mobile && active && (
        <motion.span
          layoutId="activeNavIndicator"
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 380, damping: 32 }
          }
          className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-accent"
          aria-hidden="true"
        />
      )}
    </a>
  );
}

function Navbar() {
  const scrolled = useScrolled(24);
  const activeId = useActiveSection(SECTION_IDS);
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const closeMobile = () => setMobileOpen(false);

  useEffect(() => {
    if (!mobileOpen) return undefined
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      {/* Subtle scroll-progress bar */}
      <motion.div
        aria-hidden="true"
        style={
          shouldReduceMotion ? { scaleX: scrollYProgress } : { scaleX }
        }
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-accent via-accent to-violet pointer-events-none"
      />

      <header className="fixed top-0 inset-x-0 z-50 flex justify-center px-4">
        <motion.div
          animate={{
            marginTop: scrolled ? 12 : 20,
            paddingTop: scrolled ? 10 : 14,
            paddingBottom: scrolled ? 10 : 14,
          }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "w-full max-w-content rounded-2xl px-5 transition-colors duration-300",
            scrolled || mobileOpen
              ? "glass border border-border-strong shadow-lg shadow-black/20"
              : "bg-transparent border border-transparent",
          )}
        >
          <nav className="flex items-center justify-between" aria-label="Primary">
            {/* Logo */}
            <a
              href="#home"
              data-cursor-hover
              className="group inline-flex items-center font-mono font-extrabold text-2xl tracking-[-0.08em] transition-transform duration-200 hover:scale-105 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              <span className="text-accent">&lt;MT/&gt;</span>
              <span className="ml-1 h-1.5 w-1.5 rounded-full bg-accent opacity-80 group-hover:opacity-100 transition-opacity" />
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <NavPath
                  key={link.id}
                  {...link}
                  active={activeId === link.id}
                />
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-3">
              <ThemeToggle theme={theme} onToggle={toggleTheme} />

              <a
                href="#contact"
                data-cursor-hover
                className="font-mono text-sm font-semibold rounded-full border border-accent text-accent px-4 py-1.5 hover:bg-accent hover:text-bg transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                let&rsquo;s talk
              </a>
            </div>

            {/* Mobile Actions */}
            <div className="flex items-center gap-2 md:hidden">
              <ThemeToggle theme={theme} onToggle={toggleTheme} />

              <button
                type="button"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((v) => !v)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-ink hover:border-accent hover:text-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </nav>

          {/* Mobile Navigation */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="md:hidden overflow-hidden border-t border-border mt-4"
              >
                <div className="py-6 flex flex-col gap-4">
                  {NAV_LINKS.map((link) => (
                    <NavPath
                      key={link.id}
                      {...link}
                      mobile
                      active={activeId === link.id}
                      onClick={closeMobile}
                    />
                  ))}

                  <a
                    href="#contact"
                    onClick={closeMobile}
                    className="mt-2 font-mono text-sm font-semibold rounded-full border border-accent text-accent px-4 py-2.5 text-center hover:bg-accent hover:text-bg transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                  >
                    let&rsquo;s talk
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </header>
    </>
  );
}

export default Navbar;
