"use client"

import { useEffect, useRef, useState } from "react"

const IMAGES = [
  {
    src: "/content/Modern-Bathroom.jpg",
    alt: "Modern Bathroom — Interior Concepts Studio",
  },
  {
    src: "/content/modern-kitchen.jpg",
    alt: "Modern Kitchen — Interior Concepts Studio",
  },
]

const DISPLAY_DURATION = 7000  // how long each image shows (ms)
const TRANSITION_DURATION = 1600 // crossfade duration (ms)

export function InspiredSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [prevIndex, setPrevIndex] = useState<number | null>(null)
  const [transitioning, setTransitioning] = useState(false)
  const [sectionVisible, setSectionVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const transitionRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  /* ── Scroll reveal ── */
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSectionVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.08 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  /* ── Image cycle ── */
  useEffect(() => {
    timerRef.current = setTimeout(() => {
      const next = (currentIndex + 1) % IMAGES.length
      setPrevIndex(currentIndex)
      setCurrentIndex(next)
      setTransitioning(true)

      transitionRef.current = setTimeout(() => {
        setPrevIndex(null)
        setTransitioning(false)
      }, TRANSITION_DURATION)
    }, DISPLAY_DURATION)

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
      if (transitionRef.current) clearTimeout(transitionRef.current)
    }
  }, [currentIndex])

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{ background: "#f7f5f0", paddingTop: "7rem", paddingBottom: "7rem" }}
    >
      {/* ── BACKGROUND LAYERS ── */}

      {/* 1. Architectural faint grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `repeating-linear-gradient(
            to right,
            rgba(13,61,61,0.035) 0px, rgba(13,61,61,0.035) 1px,
            transparent 1px, transparent 140px
          ), repeating-linear-gradient(
            to bottom,
            rgba(13,61,61,0.025) 0px, rgba(13,61,61,0.025) 1px,
            transparent 1px, transparent 140px
          )`,
          zIndex: 0,
        }}
      />

      {/* 2. Warm amber radial glow — right side, behind image */}
      <div
        aria-hidden
        className="pointer-events-none absolute"
        style={{
          right: "-5%",
          top: "50%",
          transform: "translateY(-50%)",
          width: "55%",
          aspectRatio: "1",
          background:
            "radial-gradient(ellipse at center, rgba(200,159,47,0.13) 0%, rgba(200,159,47,0.05) 45%, transparent 70%)",
          zIndex: 0,
          filter: "blur(40px)",
        }}
      />

      {/* 3. Subtle left-side cool shadow vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0"
        style={{
          width: "30%",
          background:
            "linear-gradient(to right, rgba(13,61,61,0.04) 0%, transparent 100%)",
          zIndex: 0,
        }}
      />

      {/* 4. Film grain texture overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          zIndex: 1,
          opacity: 0.4,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.08'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "180px 180px",
        }}
      />

      {/* 5. Ghost serif watermark — large background text */}
      <div
        aria-hidden
        className="pointer-events-none absolute select-none"
        style={{
          bottom: "-1rem",
          left: "-0.5rem",
          fontSize: "clamp(5rem, 12vw, 11rem)",
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontWeight: 700,
          letterSpacing: "-0.04em",
          color: "rgba(13,61,61,0.04)",
          lineHeight: 1,
          whiteSpace: "nowrap",
          zIndex: 0,
          userSelect: "none",
        }}
      >
        INSPIRED
      </div>

      {/* ── MAIN CONTENT ── */}
      <div
        className="relative mx-auto flex max-w-[1400px] items-center px-6"
        style={{ zIndex: 2, gap: 0 }}
      >
        {/* Left vertical label */}
        <div className="hidden lg:flex flex-col items-center justify-center pr-10 select-none">
          <span
            style={{
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
              letterSpacing: "0.24em",
              fontSize: "0.6rem",
              fontFamily: "var(--font-roboto, sans-serif)",
              color: "rgba(13,61,61,0.3)",
              textTransform: "uppercase",
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            LET&apos;S GET INSPIRED
          </span>
        </div>

        {/* Two-column grid */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-16 lg:gap-20 items-center">

          {/* ── LEFT: Text ── */}
          <div
            className="flex flex-col gap-7"
            style={{
              opacity: sectionVisible ? 1 : 0,
              transform: sectionVisible ? "translateY(0)" : "translateY(44px)",
              transition: "opacity 1s ease, transform 1s ease",
            }}
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-3">
              <span style={{ display: "inline-block", height: "1px", width: "2.5rem", background: "#c89f2f", minWidth: "2.5rem" }} />
              <span style={{ fontFamily: "var(--font-roboto, sans-serif)", fontSize: "0.72rem", letterSpacing: "0.26em", textTransform: "uppercase", color: "#c89f2f", fontWeight: 600 }}>
                Let&apos;s get inspired.
              </span>
            </div>

            {/* Headline */}
            <h2 style={{ fontFamily: "var(--font-playfair, Georgia, serif)", fontSize: "clamp(3rem, 5vw, 4.6rem)", fontWeight: 700, lineHeight: 1.06, color: "#0d3d3d", letterSpacing: "-0.015em", margin: 0 }}>
              Interior
              <br />
              <span style={{ color: "#c89f2f" }}>Concepts.</span>
            </h2>

            {/* Gradient rule */}
            <div style={{ width: "3.5rem", height: "2px", background: "linear-gradient(90deg, #c89f2f, transparent)" }} />

            {/* Body */}
            <p style={{ fontFamily: "var(--font-roboto, sans-serif)", fontSize: "clamp(0.8rem, 1vw, 0.9rem)", lineHeight: 1.9, color: "rgba(13,61,61,0.55)", maxWidth: "34ch", textTransform: "uppercase", letterSpacing: "0.07em", fontWeight: 400, margin: 0 }}>
              Here at our studio, we find inspiration in the textures of
              Bangladeshi craftsmanship, the rhythm of contemporary living,
              and the quiet stories each space holds. We believe great design
              is never generic — it is a precise reflection of who you are,
              translated into every material choice, every light angle,
              and every spatial proportion.
            </p>

            {/* CTA */}
            <div style={{ marginTop: "0.25rem", opacity: sectionVisible ? 1 : 0, transform: sectionVisible ? "translateY(0)" : "translateY(16px)", transition: "opacity 1.2s ease 0.35s, transform 1.2s ease 0.35s" }}>
              <a
                href="/projects"
                style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem", fontFamily: "var(--font-roboto, sans-serif)", fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#0d3d3d", fontWeight: 700, textDecoration: "none", borderBottom: "1px solid rgba(13,61,61,0.3)", paddingBottom: "2px", transition: "color 0.25s, border-color 0.25s" }}
                onMouseEnter={e => { const a = e.currentTarget as HTMLAnchorElement; a.style.color = "#c89f2f"; a.style.borderBottomColor = "#c89f2f" }}
                onMouseLeave={e => { const a = e.currentTarget as HTMLAnchorElement; a.style.color = "#0d3d3d"; a.style.borderBottomColor = "rgba(13,61,61,0.3)" }}
              >
                View Our Work
                <span style={{ fontSize: "1.1rem", lineHeight: 1 }}>→</span>
              </a>
            </div>
          </div>

          {/* ── RIGHT: Image Frame ── */}
          <div
            style={{
              opacity: sectionVisible ? 1 : 0,
              transform: sectionVisible ? "translateX(0)" : "translateX(56px)",
              transition: "opacity 1.1s ease 0.15s, transform 1.1s ease 0.15s",
            }}
          >
            {/* Outer glow ring */}
            <div
              className="relative"
              style={{
                filter: "drop-shadow(0 32px 64px rgba(13,61,61,0.14)) drop-shadow(0 8px 24px rgba(200,159,47,0.1))",
              }}
            >
              {/* Offset decorative border */}
              <div
                aria-hidden
                style={{
                  position: "absolute",
                  inset: 0,
                  transform: "translate(16px, 16px)",
                  border: "1.5px solid rgba(200,159,47,0.35)",
                  zIndex: 0,
                  pointerEvents: "none",
                  borderRadius: "1px",
                }}
              />

              {/* Second offset layer for depth */}
              <div
                aria-hidden
                style={{
                  position: "absolute",
                  inset: 0,
                  transform: "translate(28px, 28px)",
                  border: "1px solid rgba(13,61,61,0.1)",
                  zIndex: 0,
                  pointerEvents: "none",
                  borderRadius: "1px",
                }}
              />

              {/* IMAGE STAGE */}
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  paddingBottom: "72%",
                  overflow: "hidden",
                  zIndex: 1,
                  background: "#1a1a1a",
                  borderRadius: "1px",
                }}
              >
                {/* Outgoing image — fades out + slight scale down */}
                {prevIndex !== null && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={IMAGES[prevIndex].src}
                    alt={IMAGES[prevIndex].alt}
                    style={{
                      position: "absolute",
                      top: "-6%",
                      left: "-6%",
                      width: "112%",
                      height: "112%",
                      objectFit: "cover",
                      objectPosition: "center",
                      display: "block",
                      opacity: transitioning ? 0 : 1,
                      transform: transitioning ? "scale(1.04)" : "scale(1)",
                      transition: `opacity ${TRANSITION_DURATION}ms cubic-bezier(0.4,0,0.2,1), transform ${TRANSITION_DURATION}ms cubic-bezier(0.4,0,0.2,1)`,
                      animation: `kenBurns${prevIndex % 2 === 0 ? "A" : "B"} ${DISPLAY_DURATION + TRANSITION_DURATION}ms ease-in-out forwards`,
                      zIndex: 1,
                    }}
                  />
                )}

                {/* Current (incoming) image — zooms in from slightly larger */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  key={currentIndex}
                  src={IMAGES[currentIndex].src}
                  alt={IMAGES[currentIndex].alt}
                  style={{
                    position: "absolute",
                    top: "-6%",
                    left: "-6%",
                    width: "112%",
                    height: "112%",
                    objectFit: "cover",
                    objectPosition: "center",
                    display: "block",
                    opacity: transitioning || prevIndex === null ? 1 : 1,
                    transform: "scale(1)",
                    animation: `kenBurns${currentIndex % 2 === 0 ? "A" : "B"} ${DISPLAY_DURATION + TRANSITION_DURATION}ms ease-in-out forwards`,
                    zIndex: transitioning ? 2 : 1,
                    // Entrance animation
                    animationFillMode: "both",
                  }}
                  className="inspired-img-enter"
                />

                {/* Dark gradient overlay — bottom & corners */}
                <div
                  aria-hidden
                  style={{
                    position: "absolute",
                    inset: 0,
                    zIndex: 3,
                    pointerEvents: "none",
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0.0) 50%, rgba(0,0,0,0.38) 100%), linear-gradient(135deg, rgba(0,0,0,0.1) 0%, transparent 40%)",
                  }}
                />

                {/* Warm gold corner accent line — bottom left */}
                <div
                  aria-hidden
                  style={{
                    position: "absolute",
                    bottom: "1.1rem",
                    left: "1.1rem",
                    zIndex: 4,
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.3rem",
                    pointerEvents: "none",
                  }}
                >
                  <span style={{ display: "block", width: "2rem", height: "1.5px", background: "#c89f2f", opacity: 0.8 }} />
                  <span style={{ fontFamily: "var(--font-roboto, sans-serif)", fontSize: "0.6rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.7)", fontWeight: 500 }}>
                    Interior Concepts
                  </span>
                </div>

                {/* Dot indicators — bottom right */}
                <div
                  style={{
                    position: "absolute",
                    bottom: "1.1rem",
                    right: "1.1rem",
                    zIndex: 4,
                    display: "flex",
                    gap: "0.35rem",
                    alignItems: "center",
                  }}
                >
                  {IMAGES.map((_, i) => (
                    <span
                      key={i}
                      style={{
                        display: "block",
                        width: i === currentIndex ? "1.6rem" : "0.35rem",
                        height: "0.35rem",
                        borderRadius: "999px",
                        background: i === currentIndex ? "#c89f2f" : "rgba(255,255,255,0.35)",
                        transition: "width 0.5s cubic-bezier(0.4,0,0.2,1), background 0.5s ease",
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Keyframes + entrance animation */}
      <style>{`
        @keyframes kenBurnsA {
          0%   { transform: scale(1.0)  translate(0%,    0%);    }
          100% { transform: scale(1.08) translate(-1.2%, -0.8%); }
        }
        @keyframes kenBurnsB {
          0%   { transform: scale(1.0)  translate(0%,   0%);     }
          100% { transform: scale(1.08) translate(1.2%, -1.2%);  }
        }
        @keyframes imgEnter {
          0%   { opacity: 0; transform: scale(1.055) translate(0%, 0%); }
          100% { opacity: 1; transform: scale(1.0)   translate(0%, 0%); }
        }
        .inspired-img-enter {
          animation: imgEnter ${TRANSITION_DURATION}ms cubic-bezier(0.4,0,0.2,1) forwards !important;
        }
      `}</style>
    </section>
  )
}
