'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { ArrowRight, Sparkles } from 'lucide-react'

export function ProjectsHero() {
  const router = useRouter()

  const scrollToGallery = () => {
    const galleryEl = document.getElementById('gallery') || document.getElementById('project-gallery')
    if (galleryEl) {
      galleryEl.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.scrollTo({ top: 600, behavior: 'smooth' })
    }
  }

  return (
    <section className="relative flex items-center justify-center overflow-hidden bg-brand-slate text-white">
      {/* Hero Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 lg:px-8 pt-32 pb-16 md:pt-36 md:pb-20 flex flex-col items-center text-center">
        
        {/* Subtitle Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-brand-slate-light text-xs font-semibold uppercase tracking-widest mb-5"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Architectural & Interior Showcase</span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-serif font-light leading-[1.15] text-balance tracking-tight text-white max-w-4xl"
        >
          Crafting Extraordinary Spaces <br />
          <span className="text-brand-slate-light font-normal italic">That Tell Your Story</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-5 text-base md:text-lg text-white/80 max-w-2xl leading-relaxed font-light text-balance"
        >
          Explore our curated portfolio of bespoke residential residences, corporate head offices, and luxury renovations designed with meticulous detail across Bangladesh.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={scrollToGallery}
            className="px-8 py-3.5 bg-brand-slate hover:bg-brand-slate text-white font-semibold text-sm uppercase tracking-wider rounded-full shadow-lg shadow-black/20 transition-all duration-300 flex items-center gap-2 group"
          >
            <span>Explore Portfolio</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            type="button"
            onClick={() => router.push('/contact')}
            className="px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold text-sm uppercase tracking-wider rounded-full transition-all duration-300"
          >
            Book Consultation
          </button>
        </motion.div>

      </div>
    </section>
  )
}