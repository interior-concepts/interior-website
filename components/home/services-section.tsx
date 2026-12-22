"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Compass } from "lucide-react"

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
    description: "Tailored residential master planning and bespoke interior environments.",
    href: "/services/residential",
    imageUrl: "/beautiful-modern-interior-design-living-space-warm.jpg",
    sortOrder: 0,
  },
  {
    id: "2",
    title: "Commercial & Workspace",
    subtitle: "Offices & Lounges",
    description: "Corporate headquarters, boutique retail, and branded workspaces.",
    href: "/services/commercial",
    imageUrl: "/modern-corporate-office-interior-with-glass-partit.jpg",
    sortOrder: 1,
  },
  {
    id: "3",
    title: "Architectural Planning",
    subtitle: "Structure & Facade",
    description: "Structural blueprints, 3D facade elevations, and spatial layout.",
    href: "/services/architectural",
    imageUrl: "/architectural-interior-design-blueprint-sketch-flo.jpg",
    sortOrder: 2,
  },
]

export function ServicesSection() {
  const [cards, setCards] = useState<ServiceCard[]>(FALLBACK_CARDS)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const [activeDatumY, setActiveDatumY] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)

  /* Fetch live service cards */
  useEffect(() => {
    fetch("/api/service-cards", { cache: "no-store" })
      .then((r) => r.json())
      .then((json) => {
        if (json.success && Array.isArray(json.data) && json.data.length > 0) {
          const enriched = json.data.map((c: ServiceCard, idx: number) => ({
            ...c,
            imageUrl: c.imageUrl || DEFAULT_FALLBACK_IMAGES[idx % DEFAULT_FALLBACK_IMAGES.length],
          }))
          setCards(enriched)
        }
      })
      .catch(() => {})
  }, [])

  /* Scroll reveal */
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative overflow-hidden bg-brand-white text-brand-slate py-20 lg:py-28 border-t border-black/5"
    >
      {/* ── 1. ARCHITECTURAL CAD GRID & WATERMARK ── */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-40"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(13,61,61,0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(13,61,61,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Subtle blueprint coordinate background text */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-6 top-8 z-0 font-mono text-[10px] uppercase tracking-[0.3em] text-brand-slate/20 hidden sm:block select-none"
      >
        SYS // ARCH-SPEC · LAT 23.8103° N · LONG 90.4125° E
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 xl:px-16">

        {/* ── 2. SECTION HEADER (Harmonious with How We Work & Portfolio) ── */}
        <div
          className="mx-auto mb-16 flex max-w-3xl flex-col items-center text-center transition-all duration-700 ease-out"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(20px)",
          }}
        >
          {/* Eyebrow badge matching Portfolio & Process */}
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-slate-medium/10 text-brand-slate text-xs font-semibold uppercase tracking-[0.25em] mb-4">
            <Compass className="w-3.5 h-3.5" />
            What We Offer
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-brand-slate leading-tight">
            Interior & Architectural{" "}
            <span className="italic font-normal text-brand-slate">Disciplines</span>
          </h2>

          <p className="mt-3 text-sm sm:text-base text-neutral-600 max-w-lg leading-relaxed">
            Focused disciplines, executed with architectural rigor and precision craftsmanship.
          </p>
        </div>

        {/* ── 3. UNIQUE ARCHITECTURAL DATUM / ELEVATION CUTTING LINE ── */}
        <div aria-hidden className="relative w-full mb-8 pointer-events-none select-none">
          {/* Main datum cutting line */}
          <div className="relative h-px w-full bg-gradient-to-r from-transparent via-brand-slate-medium/50 to-transparent flex items-center justify-between">
            {/* Travelling gold laser pulse */}
            <span className="laser-datum" />
            
            {/* Left section marker */}
            <div className="flex items-center gap-1.5 text-[9px] font-mono uppercase tracking-widest text-brand-slate bg-brand-white px-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-slate animate-ping" />
              <span>SEC // A-A</span>
            </div>

            {/* Center architectural level indicator */}
            <div className="hidden sm:flex items-center gap-2 text-[10px] font-mono tracking-[0.2em] uppercase text-neutral-500 bg-brand-white px-3">
              <span className="text-brand-slate font-bold">⌖</span>
              <span>DATUM LEVEL +3.450m</span>
              <span className="text-brand-slate font-bold">⌖</span>
            </div>

            {/* Right scale marker */}
            <div className="text-[9px] font-mono uppercase tracking-widest text-brand-slate bg-brand-white px-2">
              <span>SCALE 1:50</span>
            </div>
          </div>
        </div>

        {/* ── 4. IMAGE-FIRST CARDS (Minimal Text, Architectural Hover) ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {cards.map((card, idx) => {
            const isHovered = hoveredIdx === idx
            const cardImg = card.imageUrl || DEFAULT_FALLBACK_IMAGES[idx % DEFAULT_FALLBACK_IMAGES.length]

            return (
              <Link
                key={card.id}
                href={card.href}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => {
                  setHoveredIdx(null)
                  setActiveDatumY(null)
                }}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect()
                  setActiveDatumY(e.clientY - rect.top)
                }}
                className="group relative flex flex-col h-[460px] sm:h-[500px] md:h-[540px] rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500 bg-neutral-900 border border-neutral-200/80 hover:border-brand-slate-medium"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateY(0)" : "translateY(30px)",
                  transition: `opacity 0.6s ease ${idx * 120}ms, transform 0.6s ease ${idx * 120}ms, border-color 0.4s ease, box-shadow 0.4s ease`,
                }}
              >
                {/* ── 100% EDGE-TO-EDGE IMAGE WITH BREATHING ANIMATION ── */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cardImg}
                  alt={card.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
                  style={{
                    animation: `ambientBreathing ${14 + idx * 2}s ease-in-out infinite alternate`,
                    filter: "brightness(0.96) contrast(1.04)",
                  }}
                />

                {/* Subtle bottom gradient so text is effortlessly readable */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10 transition-opacity duration-300"
                />

                {/* ── ARCHITECTURAL HOVER OVERLAYS (Feels like CAD/Architecture) ── */}

                {/* 1. Technical Drafting Wireframe Lines (Fade in on hover) */}
                <div
                  aria-hidden
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-500 z-10 ${
                    isHovered ? "opacity-100" : "opacity-0"
                  }`}
                  style={{
                    backgroundImage: `
                      linear-gradient(to right, rgba(200,159,47,0.12) 1px, transparent 1px),
                      linear-gradient(to bottom, rgba(200,159,47,0.12) 1px, transparent 1px)
                    `,
                    backgroundSize: "32px 32px",
                  }}
                />

                {/* 2. Precision Corner Crosshairs (Top-Left & Bottom-Right) */}
                <div
                  aria-hidden
                  className={`pointer-events-none absolute top-4 left-4 z-20 flex items-center justify-center transition-all duration-300 ${
                    isHovered ? "scale-100 opacity-100" : "scale-75 opacity-40"
                  }`}
                >
                  <div className="w-4 h-4 border-t-2 border-l-2 border-brand-slate-medium" />
                </div>
                <div
                  aria-hidden
                  className={`pointer-events-none absolute bottom-4 right-4 z-20 flex items-center justify-center transition-all duration-300 ${
                    isHovered ? "scale-100 opacity-100" : "scale-75 opacity-40"
                  }`}
                >
                  <div className="w-4 h-4 border-b-2 border-r-2 border-brand-slate-medium" />
                </div>

                {/* 3. Mouse-Following Architectural Level Line (Unique Hover!) */}
                {isHovered && activeDatumY !== null && (
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 h-px bg-brand-slate-medium/80 z-20 transition-all duration-75 flex items-center justify-between px-4"
                    style={{ top: `${activeDatumY}px` }}
                  >
                    <span className="text-[8px] font-mono tracking-widest text-brand-slate bg-black/80 px-1.5 py-0.5 rounded border border-brand-slate-medium/40">
                      ⌖ EL. +{(2.1 + (activeDatumY / 500) * 1.5).toFixed(2)}m
                    </span>
                    <span className="text-[8px] font-mono text-brand-slate/70 bg-black/80 px-1 rounded">
                      PLANE // {idx + 1}
                    </span>
                  </div>
                )}

                {/* ── CARD TOP BAR (Minimalist Coordinates) ── */}
                <div className="relative z-20 p-5 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-mono tracking-widest text-white/90 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
                    <span className="text-brand-slate font-bold">0{idx + 1}</span>
                    <span className="text-white/30">/</span>
                    <span className="text-white/60">DISCIPLINE</span>
                  </div>

                  {/* Sleek Arrow Action Icon */}
                  <div className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white transition-all duration-300 group-hover:bg-brand-slate group-hover:border-brand-slate-medium group-hover:text-black">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

                {/* ── CARD BOTTOM INFO (Ultra-Minimal: Just Title & Subtitle) ── */}
                <div className="mt-auto relative z-20 p-6 space-y-2">
                  {card.subtitle && (
                    <span className="text-xs uppercase tracking-[0.25em] font-semibold text-brand-slate-light block drop-shadow-sm">
                      {card.subtitle}
                    </span>
                  )}

                  <h3 className="font-serif text-2xl sm:text-3xl font-light text-white leading-tight drop-shadow-md">
                    {card.title}
                  </h3>

                  {/* Single crisp line on hover */}
                  <div
                    className={`overflow-hidden transition-all duration-400 ease-out ${
                      isHovered ? "max-h-16 opacity-100 pt-2" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="text-xs text-white/80 leading-relaxed font-light line-clamp-2">
                      {card.description}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-brand-slate transition-transform duration-300 group-hover:translate-x-1">
                    <span>Explore Space</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>

              </Link>
            )
          })}
        </div>

      </div>

      {/* ── 5. CSS ANIMATIONS: CONTINUOUS LIGHT BEAM & KEN BURNS ── */}
      <style>{`
        /* Continuous Subtle Breathing Ambient Zoom on the Images */
        @keyframes ambientBreathing {
          0% {
            transform: scale(1.0);
          }
          100% {
            transform: scale(1.07);
          }
        }

        /* Architectural Datum Line Continuous Pulse */
        .laser-datum {
          position: absolute;
          top: -0.5px;
          height: 2px;
          width: 25%;
          background: linear-gradient(90deg, transparent, var(--brand-slate-medium), transparent);
          animation: datumScan 5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        @keyframes datumScan {
          0% {
            left: -25%;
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
      `}</style>
    </section>
  )
}
