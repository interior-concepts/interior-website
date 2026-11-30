"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"

interface ServiceCard {
  id: string
  title: string
  subtitle: string | null
  description: string
  href: string
  imageUrl: string | null
  sortOrder: number
}

const DEFAULT_FALLBACK_IMAGES = [
  "/beautiful-modern-interior-design-living-space-warm.jpg",
  "/modern-corporate-office-interior-with-glass-partit.jpg",
  "/architectural-interior-design-blueprint-sketch-flo.jpg",
]

const FALLBACK_CARDS: ServiceCard[] = [
  {
    id: "1",
    title: "Residential Interior",
    subtitle: "Homes & Villas",
    description:
      "Crafting luxury home interiors, duplexes, and apartment spaces tailored to your personal style and way of living.",
    href: "/services/residential",
    imageUrl: "/beautiful-modern-interior-design-living-space-warm.jpg",
    sortOrder: 0,
  },
  {
    id: "2",
    title: "Commercial & Workspace",
    subtitle: "Offices & Lounges",
    description:
      "Designing corporate offices, retail boutiques, and hospitality venues engineered to elevate your brand identity.",
    href: "/services/commercial",
    imageUrl: "/modern-corporate-office-interior-with-glass-partit.jpg",
    sortOrder: 1,
  },
  {
    id: "3",
    title: "Architectural Planning",
    subtitle: "Structure & Facade",
    description:
      "End-to-end structural planning, 3D facade elevation, and comprehensive architectural blueprints for your vision.",
    href: "/services/architectural",
    imageUrl: "/architectural-interior-design-blueprint-sketch-flo.jpg",
    sortOrder: 2,
  },
]

export function ServicesSection() {
  const [cards, setCards] = useState<ServiceCard[]>(FALLBACK_CARDS)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const [sectionIn, setSectionIn] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  /* Fetch service cards from API */
  useEffect(() => {
    fetch("/api/service-cards", { cache: "no-store" })
      .then((r) => r.json())
      .then((json) => {
        if (json.success && Array.isArray(json.data) && json.data.length > 0) {
          // If a card has no imageUrl in DB, attach a bright high-res fallback
          const enriched = json.data.map((c: ServiceCard, idx: number) => ({
            ...c,
            imageUrl: c.imageUrl || DEFAULT_FALLBACK_IMAGES[idx % DEFAULT_FALLBACK_IMAGES.length],
          }))
          setCards(enriched)
        }
      })
      .catch(() => {})
  }, [])

  /* Scroll observer for snappy entrance */
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSectionIn(true)
          io.disconnect()
        }
      },
      { threshold: 0.08 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="services-section relative overflow-hidden bg-[#0c0c0d] text-white"
      style={{ minHeight: "100vh" }}
    >
      {/* ── 1. ANIMATED ARCHITECTURAL GRID LINES (Multiple animated lines) ── */}

      {/* Vertical architectural grid lines with travelling light pulses */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6"
      >
        <div className="relative border-r border-white/[0.04]">
          <span className="v-pulse v-pulse-1" />
        </div>
        <div className="relative border-r border-white/[0.04]">
          <span className="v-pulse v-pulse-2" />
        </div>
        <div className="relative hidden border-r border-white/[0.04] md:block">
          <span className="v-pulse v-pulse-3" />
        </div>
        <div className="relative hidden border-r border-white/[0.04] md:block">
          <span className="v-pulse v-pulse-4" />
        </div>
        <div className="relative hidden border-r border-white/[0.04] lg:block">
          <span className="v-pulse v-pulse-5" />
        </div>
        <div className="relative hidden lg:block" />
      </div>

      {/* Top continuous laser beam line */}
      <div aria-hidden className="pointer-events-none absolute top-0 inset-x-0 h-px bg-white/10 z-10 overflow-hidden">
        <span className="h-laser-top" />
      </div>

      {/* Mid decorative laser line across section */}
      <div aria-hidden className="pointer-events-none absolute top-48 inset-x-0 h-px bg-white/[0.03] z-0 overflow-hidden">
        <span className="h-laser-mid" />
      </div>

      {/* Bottom dividing line */}
      <div aria-hidden className="pointer-events-none absolute bottom-0 inset-x-0 h-px bg-white/10 z-10 overflow-hidden">
        <span className="h-laser-bottom" />
      </div>

      {/* Subtle blueprint grid texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-40"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(200,159,47,0.025) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(200,159,47,0.02) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Ghost architectural watermark */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-6 right-6 z-0 select-none font-serif text-[clamp(6rem,14vw,13rem)] font-bold tracking-tight text-white/[0.02] leading-none"
      >
        SERVICES
      </div>

      {/* Left rotated architectural label (desktop) */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 hidden w-16 lg:flex flex-col items-center justify-center select-none"
      >
        <span
          style={{
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
            letterSpacing: "0.28em",
            fontSize: "0.58rem",
            fontFamily: "var(--font-roboto, sans-serif)",
            color: "rgba(200,159,47,0.4)",
            textTransform: "uppercase",
            fontWeight: 600,
            whiteSpace: "nowrap",
          }}
        >
          WHAT WILL WE WORK ON · ARCHITECTURAL SERVICES
        </span>
      </div>

      {/* ── 2. MAIN SECTION CONTENT ── */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        {/* Section Header */}
        <div
          className="mb-14 max-w-3xl transition-all duration-700 ease-out"
          style={{
            opacity: sectionIn ? 1 : 0,
            transform: sectionIn ? "translateY(0)" : "translateY(24px)",
          }}
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-block h-px w-8 bg-[#c89f2f]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#c89f2f] flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-[#c89f2f]" />
              What will we work on?
            </span>
          </div>

          {/* Headline */}
          <h2 className="font-serif text-3xl font-light leading-[1.12] sm:text-5xl lg:text-6xl text-white">
            Select your desired service,{" "}
            <span className="italic font-normal text-[#c89f2f]">
              and discover our collaborative approach.
            </span>
          </h2>

          <p className="mt-4 text-xs sm:text-sm uppercase tracking-widest text-white/50 max-w-xl leading-relaxed">
            Every project begins with a conversation. Explore our core disciplines engineered for distinction and precision.
          </p>
        </div>

        {/* ── 3. SERVICE CARDS ROW ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-8 items-stretch">
          {cards.map((card, idx) => {
            const isHovered = hoveredIdx === idx
            const cardImg = card.imageUrl || DEFAULT_FALLBACK_IMAGES[idx % DEFAULT_FALLBACK_IMAGES.length]

            return (
              <div
                key={card.id}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="group relative flex flex-col transition-all duration-300 ease-out"
                style={{
                  opacity: sectionIn ? 1 : 0,
                  transform: sectionIn ? "translateY(0)" : "translateY(36px)",
                  transitionDelay: `${idx * 120}ms`,
                }}
              >
                {/* ── Architectural Offset Outer Frame (like reference design) ── */}
                <div
                  aria-hidden
                  className={`pointer-events-none absolute inset-0 -bottom-2 -right-2 border transition-all duration-300 z-0 ${
                    isHovered
                      ? "border-[#c89f2f] translate-x-1.5 translate-y-1.5 shadow-[0_0_20px_rgba(200,159,47,0.2)]"
                      : "border-white/10"
                  }`}
                />

                {/* Card Container */}
                <div className="relative z-10 flex flex-col h-full bg-[#121214] border border-white/15 overflow-hidden transition-all duration-300 group-hover:border-[#c89f2f]/80 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.8)]">
                  
                  {/* Glowing Animated Top Border on Hover */}
                  <div
                    className={`h-[2px] w-full transition-all duration-300 ${
                      isHovered ? "bg-gradient-to-r from-transparent via-[#c89f2f] to-transparent" : "bg-transparent"
                    }`}
                  />

                  {/* ── BRIGHT, CRYSTAL CLEAR IMAGE CONTAINER ── */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-900">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cardImg}
                      alt={card.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                      style={{
                        // 100% Brightness and High Contrast — Never dark or muddy!
                        filter: isHovered ? "brightness(1.05) contrast(1.02)" : "brightness(1) contrast(1)",
                      }}
                    />

                    {/* Subtle bottom vignette solely for badge legibility */}
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                    />

                    {/* Architectural Coordinate Marker (top-right) */}
                    <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded bg-black/75 backdrop-blur-md border border-white/10 text-[10px] font-mono tracking-wider text-[#c89f2f]">
                      <span>0{idx + 1}</span>
                      <span className="text-white/30">/</span>
                      <span className="text-white/60">03</span>
                    </div>

                    {/* Corner Crosshairs */}
                    <div aria-hidden className="pointer-events-none absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-[#c89f2f]/60" />
                    <div aria-hidden className="pointer-events-none absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-[#c89f2f]/60" />

                    {/* Solid Architectural Title Badge (Directly like reference screenshot) */}
                    <div className="absolute bottom-3 left-3 right-3 z-10">
                      <div className="inline-block bg-black/90 backdrop-blur-md border-l-2 border-[#c89f2f] px-3.5 py-2 shadow-lg">
                        {card.subtitle && (
                          <span className="block text-[9px] uppercase tracking-[0.25em] text-[#c89f2f] font-semibold mb-0.5">
                            {card.subtitle}
                          </span>
                        )}
                        <h3 className="font-serif text-sm sm:text-base font-medium tracking-wider uppercase text-white">
                          {card.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* ── CARD BODY / DESCRIPTION ── */}
                  <div className="flex flex-1 flex-col justify-between p-6 bg-[#121214]">
                    <p className="text-[12px] sm:text-[13px] uppercase tracking-wider text-white/70 leading-relaxed font-sans line-clamp-4">
                      {card.description}
                    </p>

                    <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
                      <Link
                        href={card.href}
                        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#c89f2f] transition-all duration-200 group-hover:text-white"
                      >
                        <span>Explore Discipline</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>

                      <span className="text-[10px] font-mono text-white/30 tracking-widest uppercase">
                        SEC // 0{idx + 1}
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            )
          })}
        </div>

        {/* ── 4. BOTTOM ACTION BAR ── */}
        <div
          className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-10 sm:flex-row sm:items-center transition-all duration-700 delay-300"
          style={{
            opacity: sectionIn ? 1 : 0,
            transform: sectionIn ? "translateY(0)" : "translateY(16px)",
          }}
        >
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#c89f2f] animate-pulse" />
            <p className="text-xs uppercase tracking-widest text-white/60">
              Need bespoke structural planning or custom fabrication?
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 rounded-full border border-[#c89f2f] bg-[#c89f2f]/10 px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#c89f2f] backdrop-blur-md transition-all duration-300 hover:bg-[#c89f2f] hover:text-black hover:shadow-[0_0_25px_rgba(200,159,47,0.4)]"
          >
            <span>Consult With Our Architects</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* ── 5. HARDWARE-ACCELERATED ANIMATED LINES (CSS) ── */}
      <style>{`
        /* Continuous Top Horizontal Laser Scan */
        .h-laser-top {
          position: absolute;
          top: 0;
          height: 1px;
          width: 35%;
          background: linear-gradient(90deg, transparent, rgba(200,159,47,0.9), transparent);
          animation: laserScanH 4.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        /* Mid Subtle Laser Scan */
        .h-laser-mid {
          position: absolute;
          top: 0;
          height: 1px;
          width: 25%;
          background: linear-gradient(90deg, transparent, rgba(200,159,47,0.5), transparent);
          animation: laserScanH 7s cubic-bezier(0.4, 0, 0.2, 1) infinite 2s;
        }

        /* Bottom Laser Scan */
        .h-laser-bottom {
          position: absolute;
          top: 0;
          height: 1px;
          width: 30%;
          background: linear-gradient(90deg, transparent, rgba(200,159,47,0.8), transparent);
          animation: laserScanH 5.5s cubic-bezier(0.4, 0, 0.2, 1) infinite 1.2s;
        }

        @keyframes laserScanH {
          0% {
            left: -35%;
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          80% {
            opacity: 1;
          }
          100% {
            left: 100%;
            opacity: 0;
          }
        }

        /* Vertical Travelling Light Pulses */
        .v-pulse {
          position: absolute;
          left: -0.5px;
          width: 1px;
          height: 120px;
          background: linear-gradient(180deg, transparent, rgba(200,159,47,0.85), transparent);
          opacity: 0;
          pointer-events: none;
        }

        .v-pulse-1 {
          animation: laserScanV 6s cubic-bezier(0.4, 0, 0.2, 1) infinite 0s;
        }
        .v-pulse-2 {
          animation: laserScanV 7s cubic-bezier(0.4, 0, 0.2, 1) infinite 2.2s;
        }
        .v-pulse-3 {
          animation: laserScanV 6.5s cubic-bezier(0.4, 0, 0.2, 1) infinite 4s;
        }
        .v-pulse-4 {
          animation: laserScanV 8s cubic-bezier(0.4, 0, 0.2, 1) infinite 1.5s;
        }
        .v-pulse-5 {
          animation: laserScanV 6.8s cubic-bezier(0.4, 0, 0.2, 1) infinite 3.5s;
        }

        @keyframes laserScanV {
          0% {
            top: -120px;
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          85% {
            opacity: 1;
          }
          100% {
            top: 100%;
            opacity: 0;
          }
        }
      `}</style>
    </section>
  )
}
