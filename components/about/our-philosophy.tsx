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
    badgeColor: "bg-[#c89f2f] text-black",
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
    badgeColor: "bg-[#c89f2f] text-black",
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
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#c89f2f]/30 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6 lg:min-h-[620px] lg:px-10 flex flex-col justify-center">
        {/* Curved SVG connector arcs (desktop) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 620"
          fill="none"
          className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M 145 255 Q 230 225 295 145"
            stroke="#171717"
            strokeWidth="1.2"
            strokeOpacity="0.45"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.35 }}
          />
          <motion.path
            d="M 1030 165 Q 1035 245 1095 305"
            stroke="#171717"
            strokeWidth="1.2"
            strokeOpacity="0.45"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.45 }}
          />
          <motion.path
            d="M 650 535 Q 760 515 860 540"
            stroke="#171717"
            strokeWidth="1.2"
            strokeOpacity="0.45"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.55 }}
          />
          <motion.path
            d="M 595 570 L 595 615"
            stroke="#171717"
            strokeWidth="1.2"
            strokeOpacity="0.4"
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
            className="mb-3 block text-xs font-semibold uppercase tracking-[0.3em] text-[#c89f2f]"
          >
            Our Philosophy
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="font-serif text-3xl font-medium leading-[1.15] tracking-tight text-neutral-900 sm:text-5xl lg:text-[52px]"
          >
            Principles that shape
            <br />
            every space we craft.
          </motion.h2>

          {/* 3-Column Statements */}
          <div className="mt-10 grid grid-cols-1 gap-6 text-left sm:grid-cols-3 sm:gap-8 sm:text-center">
            {philosophyStatements.map((item, idx) => (
              <motion.p
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                className="font-mono text-xs leading-relaxed text-neutral-700 sm:text-[13px]"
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
