"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import Link from "next/link"
import { ArrowRight, MessageSquare, Paintbrush, FileText, Hammer, CheckCheck } from "lucide-react"

const processSteps = [
  {
    number: "01",
    shortNumber: "1",
    title: "Consultation",
    tag: "Discovery",
    description: "Understanding your vision, lifestyle requirements, and project scope.",
    icon: MessageSquare,
    // Coordinates on a 1200x600 canvas
    xPercent: 10.83,
    yPercent: 70,
  },
  {
    number: "02",
    shortNumber: "2",
    title: "Concept & Design",
    tag: "Creativity",
    description: "Tailored 3D visualizations, spatial layouts, and curated material palettes.",
    icon: Paintbrush,
    xPercent: 29.58,
    yPercent: 57.5,
  },
  {
    number: "03",
    shortNumber: "3",
    title: "Detailed Planning",
    tag: "Precision",
    description: "Complete technical blueprints, transparent budgets, and timelines.",
    icon: FileText,
    xPercent: 48.33,
    yPercent: 52.5,
  },
  {
    number: "04",
    shortNumber: "4",
    title: "Execution",
    tag: "Craftsmanship",
    description: "Flawless site supervision, custom fabrication, and quality installation.",
    icon: Hammer,
    xPercent: 67.08,
    yPercent: 32.5,
  },
  {
    number: "05",
    shortNumber: "5",
    title: "Handover",
    tag: "Completion",
    description: "Final walkthrough, warranty delivery, and ongoing aftercare support.",
    icon: CheckCheck,
    xPercent: 85.83,
    yPercent: 17.5,
  },
]

// Smooth cubic Bezier passing through:
// (20, 360) -> (130, 420) -> (355, 345) -> (580, 315) -> (805, 195) -> (1030, 105) -> (1130, 105)
const CURVE_PATH =
  "M 20 360 C 65 395, 95 420, 130 420 C 205 420, 275 345, 355 345 C 435 345, 500 330, 580 315 C 675 297, 730 228, 805 195 C 885 160, 955 105, 1030 105 L 1130 105"

export function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" })

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-white py-20 lg:py-28">
      {/* Top golden gradient accent */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-brand-slate-medium/40 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 xl:px-16">
        {/* ── Desktop Wavy Ascending Timeline (lg and above) ── */}
        <div className="relative hidden lg:block lg:h-[600px]">
          {/* Soft circular backdrop accent behind the final step (like reference) */}
          <div className="pointer-events-none absolute -right-10 top-6 h-72 w-72 rounded-full bg-brand-slate/[0.05]" />

          {/* Top-Left Header Block */}
          <div className="relative z-20 max-w-md pt-2">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="mb-3"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-slate sm:text-sm">
                How We Work
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-4xl font-light leading-tight text-neutral-900 xl:text-5xl"
            >
              Our Design{" "}
              <span className="italic text-brand-slate">Process</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mt-2.5 text-base font-medium text-brand-slate"
              style={{ fontFamily: 'var(--font-noto-bengali), "Noto Sans Bengali", sans-serif' }}
            >
              নকশা থেকে বাস্তবায়ন, প্রতিটি ধাপে যত্ন
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-3 text-sm leading-relaxed text-neutral-600"
            >
              A clear 5-step journey from initial concept to your dream space.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-6"
            >
              <Link
                href="/how-we-work"
                className="group inline-flex items-center gap-2 rounded-full border border-neutral-900 bg-neutral-900 px-7 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:border-brand-slate-medium hover:bg-brand-slate hover:text-black"
              >
                See Full Process
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>

          {/* Flowing Curved SVG Path */}
          <svg
            viewBox="0 0 1200 600"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <filter id="processCurveShadow" x="-10%" y="-20%" width="120%" height="150%">
                <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="var(--brand-slate-medium)" floodOpacity="0.18" />
              </filter>
            </defs>
            <motion.path
              d={CURVE_PATH}
              fill="none"
              stroke="var(--brand-slate-medium)"
              strokeWidth="3.5"
              strokeLinecap="round"
              filter="url(#processCurveShadow)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
              transition={{ duration: 1.2, ease: "easeInOut" }}
            />
          </svg>

          {/* 5 Step Nodes & Content along the Curve */}
          {processSteps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.12, ease: "easeOut" }}
                style={{
                  left: `${step.xPercent}%`,
                  top: `${step.yPercent}%`,
                }}
                className="group absolute z-10"
              >
                {/* Node centered directly on the curve coordinate */}
                <div className="relative -translate-x-1/2 -translate-y-1/2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-slate-medium/25 bg-white text-brand-slate shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all duration-300 group-hover:scale-110 group-hover:border-brand-slate-medium group-hover:bg-brand-slate group-hover:text-black">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                </div>

                {/* Text & Large Watermark Number positioned below the node */}
                <div className="relative -ml-6 mt-2 w-48">
                  {/* Large subtle watermark number (like 1, 2, 3 in reference) */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-5 right-0 select-none font-serif text-7xl font-bold leading-none text-neutral-100 transition-colors duration-300 group-hover:text-brand-slate/15"
                  >
                    {step.shortNumber}
                  </span>

                  <div className="relative z-10">
                    <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-slate">
                      {step.number} · {step.tag}
                    </span>
                    <h3 className="mb-1.5 font-serif text-lg font-medium leading-snug text-neutral-900">
                      {step.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-neutral-600">
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* ── Mobile & Tablet Layout (< lg) ── */}
        <div className="lg:hidden">
          <div className="mb-12 max-w-xl">
            <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.3em] text-brand-slate sm:text-sm">
              How We Work
            </span>
            <h2 className="font-serif text-4xl font-light leading-tight text-neutral-900 sm:text-5xl">
              Our Design <span className="italic text-brand-slate">Process</span>
            </h2>
            <p
              className="mt-3 text-base font-medium text-brand-slate sm:text-lg"
              style={{ fontFamily: 'var(--font-noto-bengali), "Noto Sans Bengali", sans-serif' }}
            >
              নকশা থেকে বাস্তবায়ন, প্রতিটি ধাপে যত্ন
            </p>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
              A clear 5-step journey from initial concept to your dream space.
            </p>
            <div className="mt-6">
              <Link
                href="/how-we-work"
                className="group inline-flex items-center gap-2 rounded-full border border-neutral-900 bg-neutral-900 px-7 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:border-brand-slate-medium hover:bg-brand-slate hover:text-black sm:text-sm"
              >
                See Full Process
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="relative space-y-8 pl-8 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-0.5 before:bg-gradient-to-b before:from-brand-slate-medium before:via-brand-slate-medium/60 before:to-brand-slate-medium/20">
            {processSteps.map((step, index) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 16 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="relative pl-6"
                >
                  <div className="absolute -left-8 top-0 flex h-10 w-10 items-center justify-center rounded-xl border border-brand-slate-medium/30 bg-white text-brand-slate shadow-md">
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                  <div className="relative">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-2 right-0 select-none font-serif text-5xl font-bold leading-none text-neutral-100"
                    >
                      {step.shortNumber}
                    </span>
                    <span className="mb-1 block text-xs font-semibold uppercase tracking-[0.2em] text-brand-slate">
                      {step.number} · {step.tag}
                    </span>
                    <h3 className="mb-1 font-serif text-xl font-medium text-neutral-900">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-neutral-600">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Bottom divider line */}
        <div className="mt-14 h-px w-full bg-gradient-to-r from-transparent via-neutral-200 to-transparent" />
      </div>
    </section>
  )
}
