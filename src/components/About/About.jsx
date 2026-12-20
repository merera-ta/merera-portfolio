import { motion, useReducedMotion } from "framer-motion";
import { Code2, GraduationCap, Layers, MapPin } from "lucide-react";
import GlassCard from "../ui/GlassCard.jsx";
import { siteConfig } from "../../data/siteConfig.js";

const EASE = [0.22, 1, 0.36, 1];

const HIGHLIGHTS = [
  {
    icon: Layers,
    label: "Core Stack",
    value: "MERN Stack",
    detail: "MongoDB · Express.js · React · Node.js",
  },
  {
    icon: GraduationCap,
    label: "Education",
    value: siteConfig.university,
    detail: `${siteConfig.department} · ${siteConfig.year}`,
  },
  {
    icon: Code2,
    label: "Focus",
    value: "Full-Stack Engineering",
    detail: "Scalable REST APIs & responsive interfaces",
  },
  {
    icon: MapPin,
    label: "Location",
    value: siteConfig.location,
    detail: "Available for remote & local collaboration",
  },
];

function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-20 md:py-28 scroll-mt-28"
    >
      <div className="max-w-wide mx-auto px-6">
        {/* Section Eyebrow */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="font-mono text-xs text-muted/80">01</span>
          <span className="section-eyebrow">{"// about"}</span>
        </motion.div>

        {/* Editorial Top Row */}
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 items-start">
          <motion.h2
            id="about-heading"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-ink leading-[1.08]"
          >
            Engineering clean,{" "}
            <span className="text-gradient">reliable software</span> from
            database to interface.
          </motion.h2>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
            className="space-y-4 lg:pt-1"
          >
            <p className="text-muted text-base sm:text-lg leading-relaxed">
              {siteConfig.about}
            </p>
          </motion.div>
        </div>

        {/* Structured Highlights Bento */}
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {HIGHLIGHTS.map(({ icon: Icon, label, value, detail }, index) => (
            <motion.div
              key={label}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.06, ease: EASE }}
            >
              <GlassCard
                glow
                className="group h-full p-5 sm:p-6 flex flex-col justify-between gap-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted/85 transition-colors duration-200 group-hover:text-ink">
                    {label}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-elevated border border-border text-accent transition-all duration-200 group-hover:border-accent/45 group-hover:bg-accent/10">
                    <Icon size={15} strokeWidth={2} aria-hidden="true" />
                  </span>
                </div>

                <div>
                  <p className="font-display text-lg font-semibold text-ink tracking-tight">
                    {value}
                  </p>
                  <p className="mt-1 text-xs text-muted leading-relaxed">
                    {detail}
                  </p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
