"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

interface ServiceCard {
  id: string
  title: string
  subtitle: string | null
  description: string
  href: string
  imageUrl: string | null
  sortOrder: number
}

const FALLBACK_CARDS: ServiceCard[] = [
  {
    id: "1",
    title: "Residential Interior",
    subtitle: "Homes & Villas",
    description: "Crafting luxury home interiors, duplexes, and apartment spaces tailored to your personal style and way of living.",
    href: "/services/residential",
    imageUrl: null,
    sortOrder: 0,
  },
  {
    id: "2",
    title: "Commercial & Workspace",
    subtitle: "Offices & Lounges",
    description: "Designing corporate offices, retail boutiques, and hospitality venues engineered to elevate your brand identity.",
    href: "/services/commercial",
    imageUrl: null,
    sortOrder: 1,
  },
  {
    id: "3",
    title: "Architectural Planning",
    subtitle: "Structure & Facade",
    description: "End-to-end structural planning, 3D facade elevation, and comprehensive architectural blueprints for your vision.",
    href: "/services/architectural",
    imageUrl: null,
    sortOrder: 2,
  },
]

const FALLBACK_BG = [
  "linear-gradient(135deg,#0d3d3d 0%,#0a2a2a 100%)",
  "linear-gradient(135deg,#1a1200 0%,#0a0a0a 100%)",
  "linear-gradient(135deg,#0a0a1a 0%,#0d3d3d 100%)",
]

export function ServicesSection() {
  const [cards, setCards] = useState<ServiceCard[]>(FALLBACK_CARDS)
  const [hovered, setHovered] = useState<number | null>(null)
  const [bgImage, setBgImage] = useState<string>("")
  const [bgFading, setBgFading] = useState(false)
  const [sectionIn, setSectionIn] = useState(false)
  const bgTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  /* fetch service cards */
  useEffect(() => {
    fetch("/api/service-cards", { cache: "no-store" })
      .then(r => r.json())
      .then(json => { if (json.success && json.data?.length) setCards(json.data) })
      .catch(() => {})
  }, [])

  /* scroll reveal */
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setSectionIn(true); io.disconnect() } },
      { threshold: 0.07 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  /* bg wash crossfade on hover */
  const handleHoverEnter = (idx: number) => {
    setHovered(idx)
    const card = cards[idx]
    const newBg = card.imageUrl
      ? `url("${card.imageUrl}")`
      : FALLBACK_BG[idx % FALLBACK_BG.length]
    if (bgTimer.current) clearTimeout(bgTimer.current)
    setBgFading(false)
    bgTimer.current = setTimeout(() => {
      setBgImage(newBg)
      setBgFading(true)
    }, 30)
  }
  const handleHoverLeave = () => {
    setHovered(null)
    setBgFading(false)
    bgTimer.current = setTimeout(() => setBgImage(""), 500)
  }

  return (
    <section
      ref={sectionRef}
      className="services-section relative overflow-hidden"
      style={{ background: "#080808", minHeight: "100vh" }}
    >
      {/* ── Ambient bg wash (blurred image of hovered card) ── */}
      <div
        aria-hidden
        style={{
          position: "absolute", inset: 0, zIndex: 0,
          backgroundImage: bgImage,
          backgroundSize: "cover", backgroundPosition: "center",
          filter: "blur(80px) saturate(0.6) brightness(0.22)",
          opacity: bgFading ? 1 : 0,
          transition: "opacity 0.9s cubic-bezier(0.4,0,0.2,1)",
          transform: "scale(1.08)",
        }}
      />

      {/* Architectural grid */}
      <div aria-hidden style={{
        position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none",
        backgroundImage: `repeating-linear-gradient(to right,rgba(200,159,47,0.03) 0px,rgba(200,159,47,0.03) 1px,transparent 1px,transparent 120px),repeating-linear-gradient(to bottom,rgba(200,159,47,0.02) 0px,rgba(200,159,47,0.02) 1px,transparent 1px,transparent 120px)`,
      }} />

      {/* Top gold gradient line */}
      <div aria-hidden style={{
        position: "absolute", top: 0, left: "10%", right: "10%", height: "1px", zIndex: 2,
        background: "linear-gradient(90deg,transparent,rgba(200,159,47,0.5) 40%,rgba(200,159,47,0.5) 60%,transparent)",
      }} />

      {/* Ghost watermark */}
      <div aria-hidden style={{
        position: "absolute", bottom: "-2rem", right: "-1rem",
        fontSize: "clamp(6rem,13vw,14rem)",
        fontFamily: "Georgia,'Times New Roman',serif", fontWeight: 700,
        letterSpacing: "-0.05em", color: "rgba(200,159,47,0.03)",
        lineHeight: 1, whiteSpace: "nowrap", zIndex: 1, userSelect: "none",
        pointerEvents: "none",
      }}>SERVICES</div>

      {/* Left vertical label */}
      <div aria-hidden className="services-left-label" style={{
        position: "absolute", left: 0, top: 0, bottom: 0,
        width: "2.5rem", zIndex: 3,
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
      }}>
        <span style={{
          writingMode: "vertical-rl", transform: "rotate(180deg)",
          fontSize: "0.58rem", letterSpacing: "0.26em",
          fontFamily: "var(--font-roboto,sans-serif)",
          color: "rgba(200,159,47,0.3)", textTransform: "uppercase",
          fontWeight: 600, whiteSpace: "nowrap",
        }}>WHAT WE OFFER · INTERIOR CONCEPTS</span>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="services-inner relative" style={{ zIndex: 4 }}>

        {/* Header */}
        <div
          className="services-header"
          style={{
            opacity: sectionIn ? 1 : 0,
            transform: sectionIn ? "translateY(0)" : "translateY(32px)",
            transition: "opacity 0.9s ease, transform 0.9s ease",
          }}
        >
          {/* eyebrow */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem" }}>
            <span style={{ display: "inline-block", height: "1px", width: "2rem", background: "#c89f2f" }} />
            <span style={{
              fontFamily: "var(--font-roboto,sans-serif)", fontSize: "0.68rem",
              letterSpacing: "0.3em", textTransform: "uppercase",
              color: "#c89f2f", fontWeight: 600,
            }}>What will we work on?</span>
          </div>

          {/* headline */}
          <h2 className="services-h2" style={{
            fontFamily: "var(--font-playfair,Georgia,serif)",
            fontWeight: 400, lineHeight: 1.1,
            color: "#f0ece4", margin: 0,
            letterSpacing: "-0.01em",
          }}>
            Select your desired service,{" "}
            <em style={{ color: "#c89f2f", fontStyle: "italic" }}>
              and discover our<br className="services-br" /> collaborative approach.
            </em>
          </h2>
        </div>

        {/* ── Cards ── */}
        <div className="services-cards-row">
          {cards.map((card, idx) => {
            const isHovered = hovered === idx
            const isAnyHovered = hovered !== null
            return (
              <div
                key={card.id}
                className="services-card"
                style={{
                  /* accordion expand */
                  flex: isHovered ? "2.4 1 0" : isAnyHovered ? "0.7 1 0" : "1 1 0",
                  opacity: isAnyHovered && !isHovered ? 0.42 : 1,
                  transition: "flex 0.65s cubic-bezier(0.4,0,0.2,1), opacity 0.45s ease",
                  cursor: "pointer",
                  position: "relative",
                  overflow: "hidden",
                  outline: "none",
                }}
                onMouseEnter={() => handleHoverEnter(idx)}
                onMouseLeave={handleHoverLeave}
                /* scroll reveal stagger */
                data-stagger={idx}
              >
                {/* animated entrance */}
                <div style={{
                  opacity: sectionIn ? 1 : 0,
                  transform: sectionIn ? "translateY(0)" : "translateY(60px)",
                  transition: `opacity 0.9s ease ${0.15 + idx * 0.13}s, transform 0.9s cubic-bezier(0.4,0,0.2,1) ${0.15 + idx * 0.13}s`,
                  height: "100%", display: "flex", flexDirection: "column",
                }}>

                  {/* ── IMAGE ── */}
                  <div className="services-card-img-wrap">
                    {/* image or gradient */}
                    {card.imageUrl ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={card.imageUrl}
                        alt={card.title}
                        style={{
                          position: "absolute", inset: 0, width: "100%", height: "100%",
                          objectFit: "cover", objectPosition: "center",
                          transform: isHovered ? "scale(1.07)" : "scale(1)",
                          transition: "transform 0.85s cubic-bezier(0.4,0,0.2,1)",
                          filter: isHovered ? "brightness(0.75)" : "brightness(0.6)",
                        }}
                      />
                    ) : (
                      <div style={{
                        position: "absolute", inset: 0,
                        background: idx === 0
                          ? "linear-gradient(160deg,#1a3a3a 0%,#0d2020 100%)"
                          : idx === 1
                            ? "linear-gradient(160deg,#2a1a00 0%,#0a0a0a 100%)"
                            : "linear-gradient(160deg,#0a0a2a 0%,#0d2030 100%)",
                        transform: isHovered ? "scale(1.07)" : "scale(1)",
                        transition: "transform 0.85s cubic-bezier(0.4,0,0.2,1)",
                      }} />
                    )}

                    {/* image overlay gradient */}
                    <div style={{
                      position: "absolute", inset: 0,
                      background: "linear-gradient(180deg,rgba(0,0,0,0.1) 0%,rgba(0,0,0,0.65) 100%)",
                      zIndex: 1,
                    }} />

                    {/* gold top border on hover */}
                    <div style={{
                      position: "absolute", top: 0, left: 0, right: 0, height: "2px", zIndex: 2,
                      background: "#c89f2f",
                      transform: isHovered ? "scaleX(1)" : "scaleX(0)",
                      transformOrigin: "left",
                      transition: "transform 0.5s cubic-bezier(0.4,0,0.2,1) 0.1s",
                    }} />

                    {/* service number */}
                    <div style={{
                      position: "absolute", top: "1.1rem", left: "1.1rem", zIndex: 3,
                      fontFamily: "var(--font-playfair,Georgia,serif)",
                      fontSize: "0.75rem", fontWeight: 700,
                      color: "rgba(200,159,47,0.6)", letterSpacing: "0.1em",
                    }}>
                      {String(idx + 1).padStart(2, "0")}
                    </div>

                    {/* title overlay — always visible */}
                    <div style={{
                      position: "absolute", bottom: 0, left: 0, right: 0,
                      zIndex: 3, padding: "1rem 1.1rem",
                    }}>
                      {card.subtitle && (
                        <div style={{
                          fontFamily: "var(--font-roboto,sans-serif)",
                          fontSize: "0.6rem", letterSpacing: "0.22em",
                          textTransform: "uppercase", color: "#c89f2f",
                          fontWeight: 600, marginBottom: "0.3rem",
                          opacity: isHovered ? 1 : 0.7,
                          transition: "opacity 0.35s ease",
                        }}>{card.subtitle}</div>
                      )}
                      <div className="services-card-title" style={{
                        fontFamily: "var(--font-roboto,sans-serif)",
                        fontWeight: 700, letterSpacing: "0.08em",
                        textTransform: "uppercase", color: "#fff",
                        lineHeight: 1.15,
                      }}>{card.title}</div>
                    </div>
                  </div>

                  {/* ── DESCRIPTION PANEL ── */}
                  <div className="services-card-body" style={{
                    background: isHovered
                      ? "rgba(200,159,47,0.07)"
                      : "rgba(255,255,255,0.02)",
                    borderTop: isHovered
                      ? "1px solid rgba(200,159,47,0.2)"
                      : "1px solid rgba(255,255,255,0.05)",
                    transition: "background 0.4s ease, border-color 0.4s ease",
                    flex: 1, display: "flex", flexDirection: "column",
                    justifyContent: "space-between",
                  }}>
                    <p style={{
                      fontFamily: "var(--font-roboto,sans-serif)",
                      lineHeight: 1.8,
                      textTransform: "uppercase", letterSpacing: "0.06em",
                      fontWeight: 400, margin: 0,
                      /* clip reveal on hover */
                      maxHeight: isHovered ? "10rem" : "5rem",
                      overflow: "hidden",
                      transition: "max-height 0.6s cubic-bezier(0.4,0,0.2,1), color 0.4s ease",
                      color: isHovered ? "rgba(240,236,228,0.72)" : "rgba(240,236,228,0.45)",
                    }} className="services-card-desc">
                      {card.description}
                    </p>

                    <Link
                      href={card.href}
                      style={{
                        display: "inline-flex", alignItems: "center", gap: "0.5rem",
                        fontFamily: "var(--font-roboto,sans-serif)",
                        fontSize: "0.65rem", letterSpacing: "0.22em",
                        textTransform: "uppercase", fontWeight: 700,
                        color: isHovered ? "#c89f2f" : "rgba(255,255,255,0.3)",
                        textDecoration: "none",
                        opacity: isHovered ? 1 : 0.5,
                        transform: isHovered ? "translateX(0)" : "translateX(-6px)",
                        transition: "color 0.35s ease, opacity 0.4s ease, transform 0.4s ease",
                        marginTop: "0.75rem",
                      }}
                    >
                      Explore Service
                      <ArrowRight style={{
                        width: "0.85rem", height: "0.85rem",
                        transform: isHovered ? "translateX(4px)" : "translateX(0)",
                        transition: "transform 0.35s ease",
                      }} />
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div
          className="services-cta-row"
          style={{
            opacity: sectionIn ? 1 : 0,
            transform: sectionIn ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.9s ease 0.5s, transform 0.9s ease 0.5s",
          }}
        >
          <span style={{
            fontFamily: "var(--font-roboto,sans-serif)", fontSize: "0.75rem",
            color: "rgba(240,236,228,0.35)", letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}>
            Need a custom interior consultation?
          </span>
          <Link
            href="/contact"
            style={{
              display: "inline-flex", alignItems: "center", gap: "0.6rem",
              fontFamily: "var(--font-roboto,sans-serif)",
              fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase",
              fontWeight: 700, color: "#0a0a0a", background: "#c89f2f",
              padding: "0.85rem 2rem", textDecoration: "none",
              transition: "background 0.25s ease, transform 0.25s ease",
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = "#a57c00" }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "#c89f2f" }}
          >
            Start Your Project
            <ArrowRight style={{ width: "0.85rem", height: "0.85rem" }} />
          </Link>
        </div>

      </div>

      {/* ── RESPONSIVE STYLES ── */}
      <style>{`
        /* mobile */
        .services-left-label { display: none; }
        .services-inner       { padding: 4rem 1.25rem 3.5rem; max-width: 1500px; margin: 0 auto; }
        .services-header      { margin-bottom: 2.5rem; }
        .services-h2          { font-size: clamp(1.8rem, 7vw, 2.6rem); }
        .services-br          { display: none; }
        .services-cards-row   { display: flex; flex-direction: column; gap: 0; }
        .services-card        { flex: none !important; opacity: 1 !important; border-bottom: 1px solid rgba(255,255,255,0.06); }
        .services-card-img-wrap { position: relative; width: 100%; padding-bottom: 56%; overflow: hidden; }
        .services-card-title  { font-size: 0.85rem; }
        .services-card-body   { padding: 1.1rem 1.1rem 1.25rem; }
        .services-card-desc   { font-size: 0.72rem; max-height: 10rem !important; color: rgba(240,236,228,0.55) !important; }
        .services-cta-row     { display: flex; flex-direction: column; align-items: flex-start; gap: 1.25rem; margin-top: 3rem; padding-top: 2rem; border-top: 1px solid rgba(255,255,255,0.07); }

        /* tablet */
        @media (min-width:640px) {
          .services-inner   { padding: 5rem 2rem 4rem; }
          .services-h2      { font-size: clamp(2.2rem, 5vw, 3rem); }
          .services-card-img-wrap { padding-bottom: 62%; }
        }

        /* tablet landscape — 2 col */
        @media (min-width:768px) {
          .services-inner { padding: 5.5rem 2.5rem 4.5rem; }
          .services-cards-row { flex-direction: row; gap: 0; }
          .services-card  { flex: 1 1 0 !important; border-bottom: none; border-right: 1px solid rgba(255,255,255,0.06); }
          .services-card:last-child { border-right: none; }
          .services-card-img-wrap { padding-bottom: 100%; }
          .services-card-title { font-size: 0.88rem; }
          .services-card-body { padding: 1.25rem 1.25rem 1.5rem; }
          .services-cta-row   { flex-direction: row; align-items: center; justify-content: space-between; }
        }

        /* laptop */
        @media (min-width:1024px) {
          .services-left-label { display: flex; }
          .services-inner  { padding: 6.5rem 2.5rem 5rem 4rem; }
          .services-header { margin-bottom: 3.5rem; }
          .services-h2     { font-size: clamp(2.6rem, 3.5vw, 3.6rem); }
          .services-br     { display: block; }
          .services-cards-row { gap: 0; }
          .services-card   { transition: flex 0.65s cubic-bezier(0.4,0,0.2,1), opacity 0.45s ease !important; }
          .services-card-img-wrap { padding-bottom: 115%; }
          .services-card-title { font-size: 0.9rem; }
          .services-card-desc  { font-size: 0.75rem; }
        }

        /* large desktop */
        @media (min-width:1280px) {
          .services-inner { padding: 7rem 3rem 5.5rem 4.5rem; }
          .services-h2    { font-size: clamp(3rem, 3.2vw, 4rem); }
          .services-card-img-wrap { padding-bottom: 120%; }
          .services-card-body { padding: 1.5rem 1.5rem 1.75rem; }
          .services-card-title { font-size: 0.95rem; }
          .services-card-desc  { font-size: 0.78rem; }
        }

        /* big desktop */
        @media (min-width:1536px) {
          .services-inner { padding: 8rem 4rem 6rem 5rem; max-width: 1600px; }
          .services-h2    { font-size: 4.2rem; }
          .services-card-img-wrap { padding-bottom: 125%; }
          .services-card-body { padding: 1.75rem 1.75rem 2rem; }
          .services-card-title { font-size: 1rem; }
          .services-card-desc  { font-size: 0.82rem; }
        }
      `}</style>
    </section>
  )
}
