"use client"

import { useEffect, useRef, useState } from "react"

const IMAGES = [
  { src: "/content/Modern-Bathroom.jpg",  alt: "Modern Bathroom — Interior Concepts Studio" },
  { src: "/content/modern-kitchen.jpg",   alt: "Modern Kitchen — Interior Concepts Studio" },
]

const DISPLAY_DURATION    = 7000   // ms each image shows
const TRANSITION_DURATION = 1500   // ms crossfade

export function InspiredSection() {
  const [currentIndex, setCurrentIndex]   = useState(0)
  const [prevIndex,    setPrevIndex]       = useState<number | null>(null)
  const [transitioning, setTransitioning] = useState(false)
  const [visible,      setVisible]         = useState(false)
  const sectionRef   = useRef<HTMLElement>(null)
  const timerRef     = useRef<ReturnType<typeof setTimeout> | null>(null)
  const transRef     = useRef<ReturnType<typeof setTimeout> | null>(null)

  /* scroll reveal */
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect() } },
      { threshold: 0.06 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  /* image cycle */
  useEffect(() => {
    timerRef.current = setTimeout(() => {
      const next = (currentIndex + 1) % IMAGES.length
      setPrevIndex(currentIndex)
      setCurrentIndex(next)
      setTransitioning(true)
      transRef.current = setTimeout(() => {
        setPrevIndex(null)
        setTransitioning(false)
      }, TRANSITION_DURATION)
    }, DISPLAY_DURATION)
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
      if (transRef.current)  clearTimeout(transRef.current)
    }
  }, [currentIndex])

  return (
    <section
      ref={sectionRef}
      className="inspired-section relative w-full overflow-hidden"
      style={{ background: "var(--brand-slate-light)" }}
    >
      {/* ── BG: architectural grid ── */}
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{
        backgroundImage: `repeating-linear-gradient(to right,rgba(13,61,61,0.032) 0px,rgba(13,61,61,0.032) 1px,transparent 1px,transparent 140px),repeating-linear-gradient(to bottom,rgba(13,61,61,0.022) 0px,rgba(13,61,61,0.022) 1px,transparent 1px,transparent 140px)`,
        zIndex: 0,
      }} />

      {/* ── BG: amber glow right ── */}
      <div aria-hidden className="pointer-events-none absolute" style={{
        right: "-8%", top: "50%", transform: "translateY(-50%)",
        width: "60%", aspectRatio: "1",
        background: "radial-gradient(ellipse at center,rgba(200,159,47,0.12) 0%,rgba(200,159,47,0.04) 50%,transparent 70%)",
        filter: "blur(50px)", zIndex: 0,
      }} />

      {/* ── BG: film grain ── */}
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{
        zIndex: 1, opacity: 0.35,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.07'/%3E%3C/svg%3E")`,
        backgroundRepeat: "repeat", backgroundSize: "160px 160px",
      }} />

      {/* ── BG: ghost watermark ── */}
      <div aria-hidden className="pointer-events-none absolute select-none inspired-watermark" style={{
        fontFamily: "Georgia,'Times New Roman',serif", fontWeight: 700,
        letterSpacing: "-0.04em", color: "rgba(13,61,61,0.038)",
        lineHeight: 1, whiteSpace: "nowrap", zIndex: 0, userSelect: "none",
      }}>
        INSPIRED
      </div>

      {/* ── MAIN WRAPPER ── */}
      <div className="inspired-outer relative mx-auto" style={{ zIndex: 2 }}>

        {/* left vertical label — desktop only */}
        <div className="inspired-label hidden lg:flex flex-col items-center justify-center select-none" aria-hidden>
          <span style={{
            writingMode: "vertical-rl", transform: "rotate(180deg)",
            letterSpacing: "0.26em", fontSize: "0.58rem",
            fontFamily: "var(--font-roboto,sans-serif)",
            color: "rgba(13,61,61,0.28)", textTransform: "uppercase",
            fontWeight: 600, whiteSpace: "nowrap",
          }}>
            LET&apos;S GET INSPIRED
          </span>
        </div>

        {/* two-column content */}
        <div className="inspired-grid flex-1">

          {/* ── TEXT COL ── */}
          <div
            className="inspired-text flex flex-col"
            style={{
              opacity:    visible ? 1 : 0,
              transform:  visible ? "translateY(0)" : "translateY(44px)",
              transition: "opacity 1s ease, transform 1s ease",
            }}
          >
            {/* eyebrow */}
            <div className="flex items-center gap-3" style={{ marginBottom: "1.5rem" }}>
              <span style={{ display:"inline-block", height:"1px", minWidth:"2.2rem", background:"var(--brand-slate-medium)" }} />
              <span className="inspired-eyebrow" style={{
                fontFamily: "var(--font-roboto,sans-serif)",
                letterSpacing: "0.26em", textTransform: "uppercase",
                color: "var(--brand-slate-medium)", fontWeight: 600,
              }}>Let&apos;s get inspired.</span>
            </div>

            {/* headline */}
            <h2 className="inspired-h2" style={{
              fontFamily: "var(--font-playfair,Georgia,serif)",
              fontWeight: 700, lineHeight: 1.06,
              color: "var(--brand-slate)", letterSpacing: "-0.015em", margin: 0,
              marginBottom: "1.25rem",
            }}>
              Interior<br />
              <span style={{ color: "var(--brand-slate-medium)" }}>Concepts.</span>
            </h2>

            {/* rule */}
            <div style={{ width:"3.5rem", height:"2px", background:"linear-gradient(90deg,var(--brand-slate-medium),transparent)", marginBottom:"1.5rem" }} />

            {/* body */}
            <p className="inspired-body" style={{
              fontFamily: "var(--font-roboto,sans-serif)",
              lineHeight: 1.9, color: "rgba(13,61,61,0.52)",
              maxWidth: "34ch", textTransform: "uppercase",
              letterSpacing: "0.07em", fontWeight: 400, margin: 0,
              marginBottom: "2rem",
            }}>
              Here at our studio, we find inspiration in the textures of
              Bangladeshi craftsmanship, the rhythm of contemporary living,
              and the quiet stories each space holds. We believe great design
              is never generic — it is a precise reflection of who you are,
              translated into every material choice, every light angle,
              and every spatial proportion.
            </p>

            {/* CTA */}
            <div style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(16px)",
              transition: "opacity 1.2s ease 0.35s, transform 1.2s ease 0.35s",
            }}>
              <a
                href="/projects"
                className="inspired-cta"
                style={{
                  display:"inline-flex", alignItems:"center", gap:"0.6rem",
                  fontFamily:"var(--font-roboto,sans-serif)",
                  letterSpacing:"0.2em", textTransform:"uppercase",
                  color:"var(--brand-slate)", fontWeight:700, textDecoration:"none",
                  borderBottom:"1px solid rgba(74,81,92,0.3)", paddingBottom:"2px",
                  transition:"color 0.25s,border-color 0.25s",
                }}
                onMouseEnter={e=>{const a=e.currentTarget as HTMLAnchorElement;a.style.color="var(--brand-slate-medium)";a.style.borderBottomColor="var(--brand-slate-medium)"}}
                onMouseLeave={e=>{const a=e.currentTarget as HTMLAnchorElement;a.style.color="var(--brand-slate)";a.style.borderBottomColor="rgba(74,81,92,0.3)"}}
              >
                View Our Work <span style={{ fontSize:"1.1rem", lineHeight:1 }}>→</span>
              </a>
            </div>
          </div>

          {/* ── IMAGE COL ── */}
          <div
            className="inspired-img-col"
            style={{
              opacity:    visible ? 1 : 0,
              transform:  visible ? "translateX(0)" : "translateX(50px)",
              transition: "opacity 1.1s ease 0.15s, transform 1.1s ease 0.15s",
            }}
          >
            {/* double offset border container */}
            <div className="relative" style={{
              filter: "drop-shadow(0 28px 56px rgba(13,61,61,0.13)) drop-shadow(0 6px 20px rgba(200,159,47,0.09))",
            }}>
              {/* gold offset border */}
              <div aria-hidden style={{
                position:"absolute", inset:0,
                transform:"translate(14px,14px)",
                border:"1.5px solid rgba(200,159,47,0.32)",
                zIndex:0, pointerEvents:"none",
              }} />
              {/* dark second border */}
              <div aria-hidden style={{
                position:"absolute", inset:0,
                transform:"translate(24px,24px)",
                border:"1px solid rgba(13,61,61,0.09)",
                zIndex:0, pointerEvents:"none",
              }} />

              {/* IMAGE STAGE — aspect ratio via padding trick */}
              <div className="inspired-stage" style={{
                position:"relative", width:"100%",
                overflow:"hidden", zIndex:1,
                background:"var(--brand-slate)",
              }}>
                {/* outgoing */}
                {prevIndex !== null && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={IMAGES[prevIndex].src}
                    alt={IMAGES[prevIndex].alt}
                    style={{
                      position:"absolute", top:"-6%", left:"-6%",
                      width:"112%", height:"112%",
                      objectFit:"cover", objectPosition:"center", display:"block",
                      opacity: transitioning ? 0 : 1,
                      transform: transitioning ? "scale(1.045)" : "scale(1)",
                      transition:`opacity ${TRANSITION_DURATION}ms cubic-bezier(0.4,0,0.2,1),transform ${TRANSITION_DURATION}ms cubic-bezier(0.4,0,0.2,1)`,
                      animation:`kenBurns${prevIndex%2===0?"A":"B"} ${DISPLAY_DURATION+TRANSITION_DURATION}ms ease-in-out forwards`,
                      zIndex:1,
                    }}
                  />
                )}

                {/* incoming */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  key={currentIndex}
                  src={IMAGES[currentIndex].src}
                  alt={IMAGES[currentIndex].alt}
                  className="inspired-img-enter"
                  style={{
                    position:"absolute", top:"-6%", left:"-6%",
                    width:"112%", height:"112%",
                    objectFit:"cover", objectPosition:"center", display:"block",
                    animation:`kenBurns${currentIndex%2===0?"A":"B"} ${DISPLAY_DURATION+TRANSITION_DURATION}ms ease-in-out forwards`,
                    zIndex: transitioning ? 2 : 1,
                    animationFillMode:"both",
                  }}
                />

                {/* gradient overlay */}
                <div aria-hidden style={{
                  position:"absolute", inset:0, zIndex:3, pointerEvents:"none",
                  background:"linear-gradient(180deg,rgba(0,0,0,0) 55%,rgba(0,0,0,0.42) 100%),linear-gradient(135deg,rgba(0,0,0,0.1) 0%,transparent 35%)",
                }} />

                {/* bottom-left studio label */}
                <div aria-hidden style={{
                  position:"absolute", bottom:"1rem", left:"1rem", zIndex:4,
                  display:"flex", flexDirection:"column", gap:"0.28rem", pointerEvents:"none",
                }}>
                  <span style={{ display:"block", width:"1.8rem", height:"1.5px", background:"var(--brand-slate-medium)", opacity:0.85 }} />
                  <span style={{
                    fontFamily:"var(--font-roboto,sans-serif)", fontSize:"0.55rem",
                    letterSpacing:"0.18em", textTransform:"uppercase",
                    color:"rgba(255,255,255,0.65)", fontWeight:500,
                  }}>Interior Concepts</span>
                </div>

                {/* dot indicators */}
                <div style={{ position:"absolute", bottom:"1rem", right:"1rem", zIndex:4, display:"flex", gap:"0.3rem", alignItems:"center" }}>
                  {IMAGES.map((_,i) => (
                    <span key={i} style={{
                      display:"block",
                      width: i===currentIndex ? "1.5rem" : "0.32rem",
                      height:"0.32rem", borderRadius:"999px",
                      background: i===currentIndex ? "var(--brand-slate-medium)" : "rgba(255,255,255,0.32)",
                      transition:"width 0.5s cubic-bezier(0.4,0,0.2,1),background 0.5s ease",
                    }} />
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ── ALL RESPONSIVE STYLES ── */}
      <style>{`
        /* ── keyframes ── */
        @keyframes kenBurnsA {
          0%   { transform: scale(1.0)  translate(0%,    0%);    }
          100% { transform: scale(1.08) translate(-1.2%,-0.8%);  }
        }
        @keyframes kenBurnsB {
          0%   { transform: scale(1.0)  translate(0%,   0%);     }
          100% { transform: scale(1.08) translate(1.2%, -1.2%);  }
        }
        @keyframes imgEnter {
          0%   { opacity:0; transform: scale(1.055) translate(0%,0%); }
          100% { opacity:1; transform: scale(1.0)   translate(0%,0%); }
        }
        .inspired-img-enter {
          animation: imgEnter ${TRANSITION_DURATION}ms cubic-bezier(0.4,0,0.2,1) forwards !important;
        }

        /* ── mobile first (< 640px) ── */
        .inspired-section      { padding: 4rem 0 4rem; }
        .inspired-outer        { max-width: 1400px; padding: 0 1.25rem; display:flex; align-items:center; gap:0; }
        .inspired-label        { display:none; }
        .inspired-grid         { display:grid; grid-template-columns:1fr; gap:2.5rem; width:100%; }
        .inspired-text         { gap:0; order:1; }
        .inspired-img-col      { order:2; }
        .inspired-stage        { padding-bottom:70%; /* 10:7 on mobile */ }
        .inspired-watermark    { font-size:clamp(4rem,22vw,7rem); bottom:-0.5rem; left:-0.25rem; }
        .inspired-h2           { font-size: clamp(2.4rem,9vw,3.2rem); }
        .inspired-eyebrow      { font-size:0.68rem; }
        .inspired-body         { font-size:0.78rem; }
        .inspired-cta          { font-size:0.68rem; }

        /* ── tablet (640px – 1023px) ── */
        @media (min-width:640px) {
          .inspired-section  { padding: 5.5rem 0; }
          .inspired-outer    { padding: 0 2rem; }
          .inspired-stage    { padding-bottom: 66%; }
          .inspired-h2       { font-size: clamp(2.8rem,6vw,3.8rem); }
          .inspired-eyebrow  { font-size: 0.72rem; }
          .inspired-body     { font-size: 0.82rem; }
          .inspired-cta      { font-size: 0.72rem; }
          .inspired-watermark{ font-size: clamp(5rem,15vw,8rem); }
        }

        /* ── tablet landscape / small laptop (768px – 1023px) ── */
        @media (min-width:768px) {
          .inspired-grid  {
            grid-template-columns: 1fr 1fr;
            gap: 3rem;
            align-items: center;
          }
          .inspired-stage { padding-bottom: 72%; }
          .inspired-text  { order: 1; }
          .inspired-img-col { order: 2; }
        }

        /* ── laptop (1024px – 1279px) ── */
        @media (min-width:1024px) {
          .inspired-section  { padding: 7rem 0; }
          .inspired-outer    { padding: 0 2.5rem; }
          .inspired-label    { display:flex; padding-right:2rem; }
          .inspired-grid     {
            grid-template-columns: 1fr 1.15fr;
            gap: 4rem;
          }
          .inspired-stage    { padding-bottom: 72%; }
          .inspired-h2       { font-size: clamp(3rem,4vw,4rem); }
          .inspired-eyebrow  { font-size: 0.72rem; }
          .inspired-body     { font-size: 0.85rem; }
          .inspired-watermark{ font-size: clamp(6rem,10vw,9rem); bottom:-1rem; left:-0.5rem; }
        }

        /* ── large desktop (1280px – 1535px) ── */
        @media (min-width:1280px) {
          .inspired-section  { padding: 7.5rem 0; }
          .inspired-outer    { padding: 0 3rem; }
          .inspired-grid     {
            grid-template-columns: 1fr 1.15fr;
            gap: 5rem;
          }
          .inspired-h2       { font-size: clamp(3.5rem,4vw,4.5rem); }
          .inspired-body     { font-size: 0.88rem; }
        }

        /* ── big desktop (≥ 1536px) ── */
        @media (min-width:1536px) {
          .inspired-section  { padding: 9rem 0; }
          .inspired-outer    { padding: 0 4rem; max-width:1600px; }
          .inspired-grid     {
            grid-template-columns: 1fr 1.2fr;
            gap: 7rem;
          }
          .inspired-h2       { font-size: 5rem; }
          .inspired-body     { font-size: 0.95rem; max-width:38ch; }
          .inspired-stage    { padding-bottom: 68%; }
          .inspired-label    { padding-right: 3rem; }
          .inspired-watermark{ font-size:11rem; }
        }
      `}</style>
    </section>
  )
}
