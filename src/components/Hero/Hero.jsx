import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Download } from "lucide-react";

import Button from "../ui/Button.jsx";
import TerminalWindow from "./TerminalWindow.jsx";
import PhotoFrame from "./PhotoFrame.jsx";
import ScrollIndicator from "./ScrollIndicator.jsx";
import GradientMesh from "../Background/GradientMesh.jsx";
import { siteConfig } from "../../data/siteConfig.js";

const STAGE = {
  meta: 0.12,
  nameLine1: 0.24,
  nameLine2: 0.36,
  portrait: 0.45,
  support: 0.7,
  actions: 0.85,
  terminal: 0.98,
  scroll: 1.25,
};

const EASE = [0.22, 1, 0.36, 1];

function FadeUp({ children, delay = 0, className = "" }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function RevealLine({ children, delay = 0, className = "" }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        initial={shouldReduceMotion ? false : { y: "108%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.85, delay, ease: [0.65, 0, 0.35, 1] }}
        className={`block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28 pb-16 sm:pt-32 md:pt-36 lg:pb-20"
    >
      <GradientMesh />

      <div className="relative mx-auto w-full max-w-wide px-6">
        <div className="grid items-center gap-12 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.25fr)] lg:gap-16">
          {/* Portrait */}
          <div className="relative order-2 md:order-1">
            <PhotoFrame revealDelay={STAGE.portrait} />
          </div>

          {/* Copy & Actions */}
          <div className="order-1 md:order-2">
            {/* Editorial Metadata Eyebrow */}
            <FadeUp delay={STAGE.meta} className="mb-5">
              <p className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs uppercase tracking-[0.16em] text-muted">
                <span className="inline-flex items-center gap-2 text-accent">
                  <span
                    className={`h-1.5 w-1.5 rounded-full bg-accent ${
                      shouldReduceMotion ? "" : "animate-glowPulse"
                    }`}
                    aria-hidden="true"
                  />
                  {siteConfig.role}
                </span>
                <span aria-hidden="true" className="text-border-strong">
                  /
                </span>
                <span>{siteConfig.location}</span>
              </p>
            </FadeUp>

            {/* Name & Headline */}
            <h1
              id="hero-title"
              className="font-display font-semibold leading-[1.03] tracking-tight text-ink"
            >
              <RevealLine
                delay={STAGE.nameLine1}
                className="text-3xl font-medium text-ink/90 sm:text-4xl lg:text-5xl"
              >
                Hello, I&rsquo;m
              </RevealLine>

              <RevealLine
                delay={STAGE.nameLine2}
                className="text-[clamp(2.65rem,7.2vw,5.25rem)] font-bold leading-[0.98] tracking-[-0.04em]"
              >
                <span className="text-gradient">{siteConfig.name}</span>
              </RevealLine>
            </h1>

            {/* Supporting Copy */}
            <FadeUp
              delay={STAGE.support}
              className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg"
            >
              <p>
                {siteConfig.department} student at {siteConfig.university}{" "}
                building full-stack web apps with the MERN stack &mdash;
                MongoDB, Express, React, and Node.js.
              </p>
            </FadeUp>

            {/* Actions */}
            <FadeUp
              delay={STAGE.actions}
              className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4"
            >
              <Button href="#contact" variant="ink" data-cursor-hover>
                Get in touch
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Button>

              <Button
                href={siteConfig.resumeUrl}
                variant="outline"
                download
                icon={Download}
                data-cursor-hover
              >
                Download CV
              </Button>

              <Button
                href="#projects"
                variant="ghost"
                magnetic={false}
                className="px-3"
                data-cursor-hover
              >
                Projects
              </Button>
            </FadeUp>
          </div>
        </div>

        {/* Single Terminal Instance (shared across breakpoints) */}
        <FadeUp
          delay={STAGE.terminal}
          className="mx-auto mt-12 w-full max-w-sm md:mx-0 md:mt-10 md:max-w-md lg:max-w-sm"
        >
          <TerminalWindow />
        </FadeUp>
      </div>

      {/* Desktop Scroll Indicator */}
      <ScrollIndicator delay={STAGE.scroll} />

      {/* Mobile Scroll Indicator */}
      <motion.a
        href="#about"
        data-cursor-hover
        aria-label="Scroll to About section"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: STAGE.scroll }}
        className="mx-auto mt-10 flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent lg:hidden"
      >
        <span>Scroll</span>
        <ArrowDown size={13} aria-hidden="true" className="animate-bounce" />
      </motion.a>
    </section>
  );
}

export default Hero;
