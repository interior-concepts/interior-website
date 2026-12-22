"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useInView } from "framer-motion"

const philosophyStatements = [
  {
    id: "01",
    text: "Purposeful elegance crafted with timeless beauty and intuitive function.",
  },
  {
    id: "02",
    text: "Artisanal quality backed by precision engineering and trusted global brands.",
  },
  {
    id: "03",
    text: "Sustainable materials and complete budgetary clarity from day one.",
  },
]

const floatingBrands = [
  {
    name: "Blum",
    src: "/Blum-logo-brand.webp",
    positionClass: "lg:top-[6%] lg:left-[24%]",
    rotateClass: "-rotate-6",
    delay: 0.05,
    badge: "Hardware",
    badgeColor: "bg-brand-slate text-black",
  },
  {
    name: "Hafele",
    src: "/hafele-logo-brand.png",
    positionClass: "lg:top-[8%] lg:right-[34%]",
    rotateClass: "rotate-6",
    delay: 0.12,
    badge: "Fittings",
    badgeColor: "bg-neutral-900 text-white",
  },
  {
    name: "Hettich",
    src: "/hettich-logo-brand.png",
    positionClass: "lg:top-[16%] lg:right-[12%]",
    rotateClass: "rotate-12",
    delay: 0.18,
  },
  {
    name: "Greenlam",
    src: "/Greenlam-Logo-brand.png",
    positionClass: "lg:top-[38%] lg:left-[5%]",
    rotateClass: "-rotate-12",
    delay: 0.24,
  },
  {
    name: "Bosch",
    src: "/bosch-logo-brand.png",
    positionClass: "lg:top-[48%] lg:right-[5%]",
    rotateClass: "-rotate-6",
    delay: 0.3,
    badge: "Precision",
    badgeColor: "bg-brand-slate text-black",
  },
  {
    name: "Siemens",
    src: "/siemens.png",
    positionClass: "lg:bottom-[10%] lg:left-[22%]",
    rotateClass: "rotate-6",
    delay: 0.36,
  },
  {
    name: "Bosch Home",
    src: "/bosch-brand-logo-simple.jpg",
    positionClass: "lg:bottom-[8%] lg:right-[24%]",
    rotateClass: "-rotate-6",
    delay: 0.42,
    badge: "Trusted",
    badgeColor: "bg-neutral-900 text-white",
  },
]

export function OurPhilosophy() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" })

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-24 lg:py-36"
    >
      {/* Subtle top divider */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-brand-slate-medium/30 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6 lg:min-h-[620px] lg:px-10 flex flex-col justify-center">
        {/* Curved SVG connector arcs (desktop) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 620"
          fill="none"
          className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="phil-arc-1" x1="160" y1="250" x2="295" y2="130" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--brand-slate)" stopOpacity="0.5" />
              <stop offset="65%" stopColor="var(--brand-slate)" stopOpacity="0.25" />
              <stop offset="100%" stopColor="var(--brand-slate)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="phil-arc-2" x1="1030" y1="190" x2="1085" y2="285" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--brand-slate)" stopOpacity="0.5" />
              <stop offset="65%" stopColor="var(--brand-slate)" stopOpacity="0.25" />
              <stop offset="100%" stopColor="var(--brand-slate)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="phil-arc-3" x1="660" y1="535" x2="845" y2="545" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--brand-slate)" stopOpacity="0.5" />
              <stop offset="65%" stopColor="var(--brand-slate)" stopOpacity="0.25" />
              <stop offset="100%" stopColor="var(--brand-slate)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="phil-arc-4" x1="595" y1="555" x2="595" y2="615" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--brand-slate)" stopOpacity="0.45" />
              <stop offset="70%" stopColor="var(--brand-slate)" stopOpacity="0.15" />
              <stop offset="100%" stopColor="var(--brand-slate)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            d="M 160 250 Q 250 220 295 130"
            stroke="url(#phil-arc-1)"
            strokeWidth="1.25"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.35 }}
          />
          <motion.path
            d="M 1030 190 Q 1055 245 1085 285"
            stroke="url(#phil-arc-2)"
            strokeWidth="1.25"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.45 }}
          />
          <motion.path
            d="M 660 535 Q 755 520 845 545"
            stroke="url(#phil-arc-3)"
            strokeWidth="1.25"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.55 }}
          />
          <motion.path
            d="M 595 555 L 595 615"
            stroke="url(#phil-arc-4)"
            strokeWidth="1.25"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.65 }}
          />
        </svg>

        {/* Floating Brand Tiles (Desktop absolute positioning) */}
        <div className="hidden lg:block">
          {floatingBrands.map((brand) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, scale: 0.85, y: 14 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: brand.delay, ease: "easeOut" }}
              whileHover={{ scale: 1.08, rotate: 0 }}
              className={`absolute z-10 ${brand.positionClass} ${brand.rotateClass} transition-transform duration-300`}
            >
              <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-neutral-100 bg-white p-3 shadow-[0_14px_34px_rgba(0,0,0,0.09)]">
                <Image
                  src={brand.src}
                  alt={brand.name}
                  width={64}
                  height={64}
                  className="h-full w-full object-contain"
                />
                {brand.badge && (
                  <span
                    className={`absolute -top-2.5 -right-3 rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide shadow-sm ${brand.badgeColor}`}
                  >
                    {brand.badge}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Center Editorial Content */}
        <div className="relative z-20 mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45 }}
            className="mb-2 block text-xs font-semibold uppercase tracking-[0.3em] text-brand-slate sm:text-sm"
          >
            Our Philosophy
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="font-serif text-3xl font-light leading-tight text-neutral-900 sm:text-4xl lg:text-5xl"
          >
            Principles That Shape{" "}
            <span className="italic text-brand-slate">Every Space</span>
          </motion.h2>

          {/* 3-Column Statements */}
          <div className="mt-8 grid grid-cols-1 gap-6 text-left sm:grid-cols-3 sm:gap-8 sm:text-center">
            {philosophyStatements.map((item, idx) => (
              <motion.p
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                className="text-sm leading-relaxed text-neutral-600 sm:text-base"
              >
                {item.text}
              </motion.p>
            ))}
          </div>
        </div>

        {/* Mobile / Tablet Brand Grid */}
        <div className="mt-12 grid grid-cols-3 gap-4 sm:grid-cols-4 lg:hidden">
          {floatingBrands.map((brand, idx) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.2 + idx * 0.05 }}
              className="flex items-center justify-center rounded-2xl border border-neutral-100 bg-white p-3 shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
            >
              <Image
                src={brand.src}
                alt={brand.name}
                width={64}
                height={64}
                className="h-12 w-full object-contain"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
