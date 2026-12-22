"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"

interface HeroImageItem {
  id: string
  url: string
  title: string | null
}

const FALLBACK_IMAGES: HeroImageItem[] = [
  { id: "default-1", url: "/bannerinterior/Banner1.jpeg", title: "Interior Concepts Studio" },
  { id: "default-2", url: "/bannerinterior/Banner2.jpeg", title: "Modern Living Space" },
  { id: "default-3", url: "/bannerinterior/Banner4.jpeg", title: "Architectural Interior" },
  { id: "default-4", url: "/bannerinterior/Banner5.jpeg", title: "Bespoke Commercial Design" },
]

export function HomeHeroSection() {
  const [images, setImages] = useState<HeroImageItem[]>(FALLBACK_IMAGES)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    fetch("/api/hero-images", { cache: "no-store" })
      .then((res) => res.json())
      .then((json) => {
        if (json.success && Array.isArray(json.data) && json.data.length > 0) {
          setImages(json.data)
          setCurrent(0)
        }
      })
      .catch(() => {
        // Keep fallback images on network error
      })
  }, [])

  useEffect(() => {
    if (images.length <= 1) return
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [images.length])

  const activeImage = images[current] ?? FALLBACK_IMAGES[0]
  const prevSlide = () => setCurrent((prev) => (prev - 1 + images.length) % images.length)
  const nextSlide = () => setCurrent((prev) => (prev + 1) % images.length)

  const handleScrollDown = () => {
    window.scrollBy({ top: window.innerHeight * 0.9, behavior: "smooth" })
  }

  const FaWhatsappIcon = FaWhatsapp as any

  return (
    <section className="relative h-screen min-h-[640px] w-full overflow-hidden bg-neutral-950 text-white">
      {/* ── FULL-BLEED BACKGROUND IMAGE SLIDESHOW ── */}
      <AnimatePresence mode="sync">
        <motion.div
          key={activeImage.id + activeImage.url}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={activeImage.url}
            alt={activeImage.title || "Interior Concepts Studio"}
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Dark vignette & readability gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/75" />

      {/* ── SUBTLE VERTICAL ARCHITECTURAL GRID LINES ── */}
      <div className="pointer-events-none absolute inset-0 z-10 grid grid-cols-2 md:grid-cols-4">
        <div className="border-r border-white/10" />
        <div className="border-r border-white/10" />
        <div className="hidden border-r border-white/10 md:block" />
        <div className="hidden md:block" />
      </div>

      {/* ── CENTER BRAND WORDMARK ── */}
      <div className="relative z-20 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="select-none flex flex-col items-center"
        >
          <span className="mb-4 text-[10px] font-medium uppercase tracking-[0.55em] text-brand-slate-light sm:text-xs">
            Architecture · Interior Design
          </span>

          <h1 className="flex flex-col items-center uppercase drop-shadow-[0_6px_30px_rgba(0,0,0,0.75)]">
            <span className="font-thin tracking-[0.32em] text-white/75 text-3xl leading-none sm:text-5xl md:text-6xl lg:text-[4.25rem]">
              INTERIOR
            </span>
            <span className="mt-2 font-black tracking-[0.06em] text-white/90 text-5xl leading-[0.9] sm:text-7xl md:text-8xl lg:text-[7.5rem]">
              CONCEPTS
            </span>
          </h1>

          <div className="mt-6 flex items-center gap-4">
            <span className="h-px w-8 bg-brand-slate-medium/70 sm:w-14" />
            <p className="text-[10px] font-light uppercase tracking-[0.45em] text-white/80 sm:text-xs">
              Studio · Art Meets Design
            </p>
            <span className="h-px w-8 bg-brand-slate-medium/70 sm:w-14" />
          </div>
        </motion.div>

        {/* Slide navigation controls when multiple hero images exist */}
        {images.length > 1 && (
          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous hero image"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white/75 backdrop-blur-sm transition hover:border-white/50 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2">
              {images.map((img, idx) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => setCurrent(idx)}
                  aria-label={`Show hero image ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === current ? "w-6 bg-white" : "w-1.5 bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next hero image"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white/75 backdrop-blur-sm transition hover:border-white/50 hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* ── BOTTOM BAR: ORDER A PROJECT | SCROLL INDICATOR | PHONE + WHATSAPP ── */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between px-4 pb-5 sm:px-10 sm:pb-8">
        {/* Bottom-left: ORDER A PROJECT */}
        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-full border border-white/25 bg-black/45 px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.18em] text-white/90 backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white hover:text-black sm:px-8 sm:py-3.5 sm:text-xs sm:tracking-[0.2em]"
        >
          Order A Project
        </Link>

        {/* Bottom-center: Vertical scroll line indicator */}
        <button
          type="button"
          onClick={handleScrollDown}
          aria-label="Scroll down"
          className="hidden flex-col items-center sm:flex group"
        >
          <span className="h-3.5 w-[2px] bg-white transition-transform duration-300 group-hover:translate-y-1" />
          <span className="h-10 w-px bg-white/30" />
        </button>

        {/* Bottom-right: Phone pill + WhatsApp icon */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="tel:+8801334935532"
            className="hidden items-center rounded-full border border-white/25 bg-black/45 px-5 py-2.5 text-xs font-medium tracking-wider text-white/90 backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white hover:text-black sm:inline-flex sm:px-6 sm:py-3.5"
          >
            +880 1334 935532
          </a>
          <a
            href="https://wa.me/8801334935532"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white hover:text-black sm:h-11 sm:w-11"
          >
            <FaWhatsappIcon className="h-4 w-4 sm:h-5 sm:w-5" />
          </a>
        </div>
      </div>
    </section>
  )
}
