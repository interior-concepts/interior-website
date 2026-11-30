"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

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

const KEN_BURNS_DURATION = 9000 // ms per image
const FADE_DURATION = 1200 // ms crossfade

export function InspiredSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [nextIndex, setNextIndex] = useState<number | null>(null)
  const [isFading, setIsFading] = useState(false)
  const [sectionVisible, setSectionVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const fadeRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  /* ── Intersection Observer for scroll reveal ── */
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
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  /* ── Image crossfade cycle ── */
  useEffect(() => {
    const cycleImages = () => {
      const next = (currentIndex + 1) % IMAGES.length
      setNextIndex(next)
      setIsFading(true)

      fadeRef.current = setTimeout(() => {
        setCurrentIndex(next)
        setNextIndex(null)
        setIsFading(false)
      }, FADE_DURATION)
    }

    timerRef.current = setTimeout(cycleImages, KEN_BURNS_DURATION)

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
      if (fadeRef.current) clearTimeout(fadeRef.current)
    }
  }, [currentIndex])

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#faf9f6]"
      style={{ minHeight: "100vh" }}
    >
      {/* Subtle vertical grid lines — architectural feel */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage: `repeating-linear-gradient(
            to right,
            rgba(13,61,61,0.04) 0px,
            rgba(13,61,61,0.04) 1px,
            transparent 1px,
            transparent 160px
          )`,
        }}
      />

      {/* Inner layout wrapper */}
      <div
        className="relative z-10 mx-auto flex max-w-[1400px] items-center px-6 py-24 md:py-32"
        style={{ gap: "0" }}
      >
        {/* ── LEFT ROTATED LABEL ── */}
        <div className="hidden lg:flex flex-col items-center justify-center pr-8 select-none">
          <span
            style={{
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
              letterSpacing: "0.22em",
              fontSize: "0.65rem",
              fontFamily: "var(--font-roboto, sans-serif)",
              color: "rgba(13,61,61,0.35)",
              textTransform: "uppercase",
              fontWeight: 500,
              whiteSpace: "nowrap",
            }}
          >
            LET&apos;S GET INSPIRED
          </span>
        </div>

        {/* ── MAIN TWO-COLUMN ── */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-16 lg:gap-24 items-center">

          {/* ─── LEFT: Text Content ─── */}
          <div
            className="flex flex-col gap-7"
            style={{
              opacity: sectionVisible ? 1 : 0,
              transform: sectionVisible ? "translateY(0)" : "translateY(40px)",
              transition: "opacity 0.9s ease, transform 0.9s ease",
            }}
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-3">
              <span
                className="inline-block h-px w-10 bg-[#c89f2f]"
                style={{ minWidth: "2.5rem" }}
              />
              <span
                style={{
                  fontFamily: "var(--font-roboto, sans-serif)",
                  fontSize: "0.75rem",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "#c89f2f",
                  fontWeight: 500,
                }}
              >
                Let&apos;s get inspired.
              </span>
            </div>

            {/* Large serif headline */}
            <h2
              style={{
                fontFamily: "var(--font-playfair, Georgia, serif)",
                fontSize: "clamp(2.8rem, 5vw, 4.5rem)",
                fontWeight: 700,
                lineHeight: 1.08,
                color: "#0d3d3d",
                letterSpacing: "-0.01em",
              }}
            >
              Interior
              <br />
              <span style={{ color: "#c89f2f" }}>Concepts.</span>
            </h2>

            {/* Thin decorative rule */}
            <div
              style={{
                width: "3rem",
                height: "2px",
                background: "linear-gradient(90deg, #c89f2f, transparent)",
              }}
            />

            {/* Body copy */}
            <p
              style={{
                fontFamily: "var(--font-roboto, sans-serif)",
                fontSize: "clamp(0.85rem, 1.1vw, 0.95rem)",
                lineHeight: 1.85,
                color: "rgba(13,61,61,0.6)",
                maxWidth: "36ch",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                fontWeight: 400,
              }}
            >
              Here at our studio, we find inspiration in the textures of
              Bangladeshi craftsmanship, the rhythm of contemporary living,
              and the quiet stories each space holds. We believe great design
              is never generic — it is a precise reflection of who you are,
              translated into every material choice, every light angle,
              and every spatial proportion.
            </p>

            {/* CTA link */}
            <div
              style={{
                marginTop: "0.5rem",
                opacity: sectionVisible ? 1 : 0,
                transform: sectionVisible ? "translateY(0)" : "translateY(16px)",
                transition: "opacity 1.1s ease 0.3s, transform 1.1s ease 0.3s",
              }}
            >
              <a
                href="/projects"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.6rem",
                  fontFamily: "var(--font-roboto, sans-serif)",
                  fontSize: "0.75rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#0d3d3d",
                  fontWeight: 600,
                  textDecoration: "none",
                  borderBottom: "1px solid rgba(13,61,61,0.3)",
                  paddingBottom: "2px",
                  transition: "color 0.2s, border-color 0.2s",
                }}
                onMouseEnter={e => {
                  const a = e.currentTarget as HTMLAnchorElement
                  a.style.color = "#c89f2f"
                  a.style.borderBottomColor = "#c89f2f"
                }}
                onMouseLeave={e => {
                  const a = e.currentTarget as HTMLAnchorElement
                  a.style.color = "#0d3d3d"
                  a.style.borderBottomColor = "rgba(13,61,61,0.3)"
                }}
              >
                View Our Work
                <span style={{ fontSize: "1rem", lineHeight: 1 }}>→</span>
              </a>
            </div>
          </div>

          {/* ─── RIGHT: Cinematic Image Frame ─── */}
          <div
            style={{
              opacity: sectionVisible ? 1 : 0,
              transform: sectionVisible ? "translateX(0)" : "translateX(50px)",
              transition: "opacity 1s ease 0.2s, transform 1s ease 0.2s",
            }}
          >
            {/* Offset decorative border frame */}
            <div className="relative">
              {/* Shadow/offset border — dark green, bottom-right */}
              <div
                aria-hidden
                style={{
                  position: "absolute",
                  inset: 0,
                  transform: "translate(14px, 14px)",
                  border: "1px solid rgba(13,61,61,0.25)",
                  zIndex: 0,
                  pointerEvents: "none",
                }}
              />

              {/* Image container */}
              <div
                className="relative overflow-hidden"
                style={{
                  width: "100%",
                  aspectRatio: "4 / 3",
                  zIndex: 1,
                  background: "#1a1a1a",
                }}
              >
                {/* Current image (Ken Burns) */}
                <div
                  key={`img-${currentIndex}`}
                  style={{
                    position: "absolute",
                    inset: 0,
                    opacity: isFading ? 0 : 1,
                    transition: `opacity ${FADE_DURATION}ms ease`,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      inset: "-5%",
                      animation: `kenBurns${currentIndex % 2 === 0 ? "A" : "B"} ${KEN_BURNS_DURATION + FADE_DURATION}ms ease-in-out forwards`,
                    }}
                  >
                    <Image
                      src={IMAGES[currentIndex].src}
                      alt={IMAGES[currentIndex].alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      style={{ objectFit: "cover", objectPosition: "center" }}
                      priority={currentIndex === 0}
                    />
                  </div>
                </div>

                {/* Next image (crossfade in) */}
                {nextIndex !== null && (
                  <div
                    key={`img-next-${nextIndex}`}
                    style={{
                      position: "absolute",
                      inset: 0,
                      opacity: isFading ? 1 : 0,
                      transition: `opacity ${FADE_DURATION}ms ease`,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        inset: "-5%",
                        animation: `kenBurns${nextIndex % 2 === 0 ? "A" : "B"} ${KEN_BURNS_DURATION + FADE_DURATION}ms ease-in-out forwards`,
                      }}
                    >
                      <Image
                        src={IMAGES[nextIndex].src}
                        alt={IMAGES[nextIndex].alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        style={{ objectFit: "cover", objectPosition: "center" }}
                      />
                    </div>
                  </div>
                )}

                {/* Subtle dark vignette overlay */}
                <div
                  aria-hidden
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(135deg, rgba(0,0,0,0.12) 0%, transparent 50%, rgba(0,0,0,0.18) 100%)",
                    zIndex: 2,
                    pointerEvents: "none",
                  }}
                />

                {/* Image counter dot indicator */}
                <div
                  style={{
                    position: "absolute",
                    bottom: "1rem",
                    right: "1rem",
                    zIndex: 3,
                    display: "flex",
                    gap: "0.4rem",
                  }}
                >
                  {IMAGES.map((_, i) => (
                    <span
                      key={i}
                      style={{
                        display: "block",
                        width: i === currentIndex ? "1.5rem" : "0.4rem",
                        height: "0.4rem",
                        borderRadius: "999px",
                        background:
                          i === currentIndex
                            ? "#c89f2f"
                            : "rgba(255,255,255,0.4)",
                        transition: "width 0.4s ease, background 0.4s ease",
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ken Burns keyframes */}
      <style>{`
        @keyframes kenBurnsA {
          0%   { transform: scale(1)    translateX(0%)    translateY(0%);   }
          100% { transform: scale(1.09) translateX(-1.5%) translateY(-1%);  }
        }
        @keyframes kenBurnsB {
          0%   { transform: scale(1)    translateX(0%)   translateY(0%);    }
          100% { transform: scale(1.09) translateX(1.5%) translateY(-1.5%); }
        }
      `}</style>
    </section>
  )
}
