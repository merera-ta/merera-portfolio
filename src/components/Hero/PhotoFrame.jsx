import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { Code2, Database, Server } from "lucide-react";
import profilePhoto from "../../assets/merera.jpg";
import { siteConfig } from "../../data/siteConfig.js";

// Floating glass chip that hovers near the edge of the portrait, labelling
// one layer of the stack. Purely decorative metadata, not a fake stat.
function FloatingBadge({ icon: Icon, label, className, delay = 0, reduceMotion = false }) {
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, scale: 0.85, y: 6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        duration: 0.55,
        delay: 0.55 + delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`glass absolute flex items-center gap-2 rounded-xl border border-border-strong/70 px-3 py-2 shadow-lg shadow-black/20 ${
        reduceMotion ? "" : "animate-float"
      } ${className}`}
      style={reduceMotion ? undefined : { animationDelay: `${delay}s` }}
    >
      <Icon
        size={14}
        strokeWidth={2}
        className="text-accent"
        aria-hidden="true"
      />
      <span className="font-mono text-xs text-ink/90 whitespace-nowrap">
        {label}
      </span>
    </motion.div>
  );
}

// The hero's portrait: a gradient-bordered circular frame with a restrained
// ambient glow, gentle cursor-parallax tilt, a clip-path reveal on entrance,
// and a few floating stack badges.
function PhotoFrame({ revealDelay = 0 }) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 200, damping: 20 });
  const springRotateY = useSpring(rotateY, { stiffness: 200, damping: 20 });

  const parallaxEnabled = !shouldReduceMotion;

  const handleMouseMove = (e) => {
    if (!parallaxEnabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = e.clientX - (rect.left + rect.width / 2);
    const py = e.clientY - (rect.top + rect.height / 2);
    rotateY.set((px / rect.width) * 8);
    rotateX.set(-(py / rect.height) * 8);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div className="relative mx-auto w-full max-w-sm md:max-w-md">
      {/* Restrained ambient glow — small and dim, supporting the portrait
          rather than competing with it */}
      <div
        className="absolute -inset-4 rounded-full bg-gradient-to-br from-accent/15 via-violet/10 to-transparent blur-2xl animate-glowPulse"
        aria-hidden="true"
      />

      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          parallaxEnabled
            ? {
                rotateX: springRotateX,
                rotateY: springRotateY,
                transformPerspective: 1000,
              }
            : undefined
        }
        initial={
          shouldReduceMotion
            ? false
            : { clipPath: "inset(0 0 100% 0)", opacity: 0.4 }
        }
        animate={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
        transition={{
          duration: 1,
          delay: revealDelay,
          ease: [0.65, 0, 0.35, 1],
        }}
        className="relative rounded-full p-[1.5px] bg-gradient-to-br from-accent/70 via-border to-violet/70 shadow-2xl shadow-black/40"
      >
        <div className="relative overflow-hidden rounded-full bg-elevated">
          <img
            src={profilePhoto}
            alt={`Portrait of ${siteConfig.name}`}
            className="aspect-square w-full object-cover object-top"
            width={600}
            height={600}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/60 via-transparent to-transparent" />
        </div>
      </motion.div>

      <FloatingBadge
        icon={Code2}
        label="React"
        className="left-1 top-[10%] sm:left-0"
        delay={revealDelay + 0.35}
        reduceMotion={shouldReduceMotion}
      />
      <FloatingBadge
        icon={Server}
        label="Node.js"
        className="right-1 top-1/2 -translate-y-1/2 sm:-right-2"
        delay={revealDelay + 0.7}
        reduceMotion={shouldReduceMotion}
      />
      <FloatingBadge
        icon={Database}
        label="MongoDB"
        className="bottom-[10%] left-1 sm:left-[2%]"
        delay={revealDelay + 1.05}
        reduceMotion={shouldReduceMotion}
      />
    </div>
  );
}

export default PhotoFrame;
