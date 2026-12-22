'use client'

import { motion } from 'framer-motion'
import Image from "next/image"

interface HeroProps {
  subtitle: string
  title: string
  titleHighlight: string
  description: string
  buttonText: string
  backgroundImage?: string
  theme?: 'light' | 'dark'
}

export function Hero({
  subtitle,
  title,
  titleHighlight,
  description,
  buttonText,
  backgroundImage = '/background/background9.jpg',
  theme = 'light',
}: HeroProps) {
  const isDark = theme === 'dark'

  return (
    <section className="relative min-h-screen">
      {/* Fixed background image effect */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className={`absolute inset-0 ${isDark ? 'bg-neutral-950' : 'bg-brand-slate-light'}`}>
          <Image
            src={backgroundImage}
            alt={`${subtitle} hero background`}
            fill
            priority
            sizes="100vw"
            className={`object-cover object-center ${isDark ? 'opacity-100' : 'opacity-20'}`}
          />
          {isDark && (
            <div className="absolute inset-0 bg-black/50" />
          )}
        </div>
      </div>
      <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-8 py-32 md:py-40 flex flex-col items-center justify-center text-center min-h-screen">
        {/* Accent line */}
        <div className="mb-8 flex items-center justify-center gap-3">
          <div className={`h-px w-8 ${isDark ? 'bg-brand-slate' : 'bg-brand-slate'}`} />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={`${isDark ? 'text-brand-slate-light' : 'text-brand-slate'} text-sm uppercase tracking-widest font-medium`}
          >
            {subtitle}
          </motion.p>
          <div className={`h-px w-8 ${isDark ? 'bg-brand-slate' : 'bg-brand-slate'}`} />
        </div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className={`text-4xl md:text-6xl lg:text-7xl font-serif font-light leading-tight mb-6 ${isDark ? 'text-white drop-shadow-md' : 'text-brand-slate'} text-balance`}
        >
          {title}
          <br className="hidden sm:block" />
          {" "}
          <span className={isDark ? 'text-brand-slate-light' : 'text-brand-slate-light'}>{titleHighlight}</span>
        </motion.h1>

        {/* Sub-text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={`mt-6 text-lg md:text-xl max-w-2xl leading-relaxed font-light ${isDark ? 'text-neutral-100 drop-shadow' : 'text-brand-slate'}`}
        >
          {description}
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-10"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-8 py-3 font-medium text-sm uppercase rounded-full tracking-wider transition-all ${
              isDark
                ? 'bg-brand-slate text-neutral-950 hover:bg-brand-slate shadow-lg shadow-brand-slate-medium/20'
                : 'bg-brand-slate text-brand-white hover:bg-brand-slate'
            }`}
          >
            {buttonText}
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
