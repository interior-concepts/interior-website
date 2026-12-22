"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  ArrowLeft,
  MapPin,
  User,
  Maximize2,
  Images as ImagesIcon,
  Calendar,
  Users,
  FileText,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  X,
  CheckCircle2,
  Sparkles,
  FileSignature,
  Hammer,
  TrendingUp,
  Flag,
  KeyRound,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Project } from "@/lib/projects-data"

interface ProjectDetailViewProps {
  project: Project
}

export function ProjectDetailView({ project }: ProjectDetailViewProps) {
  const [showAllImages, setShowAllImages] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const bannerSrc = project.bannerImage || project.image || "/placeholder.svg"

  const allImages =
    project.galleryImages && project.galleryImages.length > 0
      ? project.galleryImages
      : project.image
      ? [project.image]
      : []

  const totalImages = allImages.length
  const visibleImages = showAllImages ? allImages : allImages.slice(0, 6)
  const remainingCount = Math.max(0, totalImages - 6)

  const timelineSteps = [
    {
      label: "Agreement",
      value: project.timelineAgreement || "Completed",
      hasDate: Boolean(project.timelineAgreement),
      icon: FileSignature,
    },
    {
      label: "Start",
      value: project.timelineStart || "Completed",
      hasDate: Boolean(project.timelineStart),
      icon: Hammer,
    },
    {
      label: "60 Percent Work",
      value: project.timelineSixtyPercent || "Completed",
      hasDate: Boolean(project.timelineSixtyPercent),
      icon: TrendingUp,
    },
    {
      label: "End",
      value: project.timelineEnd || "Completed",
      hasDate: Boolean(project.timelineEnd),
      icon: Flag,
    },
    {
      label: "Handover Ceremony",
      value: project.timelineHandover || "Completed",
      hasDate: Boolean(project.timelineHandover),
      icon: KeyRound,
    },
  ]

  const teamMembers =
    project.teamMembers && project.teamMembers.length > 0
      ? project.teamMembers
      : []

  const nextLightbox = () => {
    if (lightboxIndex === null || allImages.length === 0) return
    setLightboxIndex((lightboxIndex + 1) % allImages.length)
  }

  const prevLightbox = () => {
    if (lightboxIndex === null || allImages.length === 0) return
    setLightboxIndex((lightboxIndex - 1 + allImages.length) % allImages.length)
  }

  return (
    <main className="min-h-screen bg-brand-white text-brand-slate">
      {/* 1. BANNER OF THE PROJECT */}
      <section className="relative h-[58vh] min-h-[420px] max-h-[680px] w-full overflow-hidden bg-brand-slate">
        <Image
          src={bannerSrc}
          alt={`${project.title} banner`}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-slate via-brand-slate/45 to-black/30" />

        {/* Back to Projects */}
        <div className="absolute top-24 left-0 right-0 z-20 mx-auto max-w-7xl px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full bg-brand-white/90 backdrop-blur-md px-4 py-2 text-xs font-semibold uppercase tracking-wider text-brand-slate shadow-md hover:bg-brand-white transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Projects
          </Link>
        </div>

        {/* 2. PROJECT NAME & CLIENT NAME (Hero Overlay) */}
        <div className="absolute bottom-0 left-0 right-0 z-10 mx-auto max-w-7xl px-6 lg:px-8 pb-10 sm:pb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-3"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-slate-light text-brand-slate px-3.5 py-1 text-xs font-semibold uppercase tracking-widest">
                {project.category}
              </span>
              {project.featured && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white px-3.5 py-1 text-xs font-semibold uppercase tracking-widest">
                  <Sparkles className="w-3.5 h-3.5" />
                  Featured Project
                </span>
              )}
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-white leading-tight drop-shadow-md">
              {project.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm sm:text-base text-brand-slate-light pt-1">
              <span className="inline-flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>
                  Client:{" "}
                  <strong className="font-semibold text-white">
                    {project.clientName || "Private Client"}
                  </strong>
                </span>
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-14 sm:py-20 space-y-16 sm:space-y-20">
        {/* 2, 3, 4. PROJECT NAME & CLIENT NAME, LOCATION, SQFT */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="rounded-2xl border border-brand-slate-light bg-brand-slate-light/25 p-6 space-y-2">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-brand-slate/70 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Project Name
            </span>
            <p className="font-serif text-lg font-semibold text-brand-slate">{project.title}</p>
          </div>

          <div className="rounded-2xl border border-brand-slate-light bg-brand-slate-light/25 p-6 space-y-2">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-brand-slate/70 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" />
              Client Name
            </span>
            <p className="font-serif text-lg font-semibold text-brand-slate">
              {project.clientName || "Private Client"}
            </p>
          </div>

          <div className="rounded-2xl border border-brand-slate-light bg-brand-slate-light/25 p-6 space-y-2">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-brand-slate/70 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              Project Location
            </span>
            <p className="font-serif text-lg font-semibold text-brand-slate">{project.location}</p>
          </div>

          <div className="rounded-2xl border border-brand-slate-light bg-brand-slate-light/25 p-6 space-y-2">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-brand-slate/70 flex items-center gap-1.5">
              <Maximize2 className="w-3.5 h-3.5" />
              Project SQFT
            </span>
            <p className="font-serif text-lg font-semibold text-brand-slate">
              {project.sqft || "Custom Area"}
            </p>
          </div>
        </section>

        {/* 5. PROJECT IMAGES (Show 6, remaining under Show More with count) */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-brand-slate-light pb-4">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-slate/70 mb-2">
                <ImagesIcon className="w-4 h-4" />
                Visual Showcase
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light text-brand-slate">
                Project Images
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-slate-light/50 border border-brand-slate-medium/40 px-4 py-1.5 text-xs font-semibold text-brand-slate self-start sm:self-auto">
              <ImagesIcon className="w-3.5 h-3.5" />
              <span>
                {totalImages} {totalImages === 1 ? "Image" : "Images"} Total
              </span>
            </div>
          </div>

          {allImages.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-brand-slate-medium p-12 text-center text-brand-slate/60 text-sm">
              No gallery images uploaded for this project yet.
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleImages.map((imgUrl, idx) => (
                  <motion.div
                    key={`${imgUrl}-${idx}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: (idx % 6) * 0.05 }}
                    onClick={() => setLightboxIndex(idx)}
                    className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-brand-slate-light bg-brand-slate-light/20 cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
                  >
                    <Image
                      src={imgUrl}
                      alt={`${project.title} - Image ${idx + 1}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-brand-slate/0 group-hover:bg-brand-slate/25 transition-colors flex items-end justify-between p-4 opacity-0 group-hover:opacity-100">
                      <span className="rounded-full bg-brand-white/90 px-3 py-1 text-xs font-semibold text-brand-slate">
                        Photo {idx + 1} of {totalImages}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {remainingCount > 0 && (
                <div className="flex justify-center pt-2">
                  <Button
                    type="button"
                    onClick={() => setShowAllImages((prev) => !prev)}
                    className="rounded-full bg-brand-slate text-brand-white hover:bg-brand-slate/90 px-8 py-6 text-sm font-semibold shadow-md transition-all flex items-center gap-2"
                  >
                    {showAllImages ? (
                      <>
                        <ChevronUp className="w-4 h-4" />
                        Show Less Images
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-4 h-4" />
                        Show More ({remainingCount} more{" "}
                        {remainingCount === 1 ? "image" : "images"} of {totalImages})
                      </>
                    )}
                  </Button>
                </div>
              )}
            </>
          )}
        </section>

        {/* 6. PROJECT TIMELINE (Agreement - Start - 60 Percent Work - End - Handover Ceremony) */}
        <section className="rounded-3xl bg-brand-slate text-brand-white p-8 sm:p-12 space-y-10 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/15 pb-5">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-slate-light mb-2">
                <Calendar className="w-4 h-4" />
                Execution Milestones
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light text-white">
                Project Timeline
              </h2>
            </div>
            {project.completionYear && (
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-slate-light bg-white/10 border border-white/15 px-4 py-1.5 rounded-full self-start sm:self-auto">
                Completion Year: {project.completionYear}
              </span>
            )}
          </div>

          {/* Horizontal Timeline on Desktop / Vertical on Mobile */}
          <div className="relative">
            {/* Connector Line (Desktop) */}
            <div className="hidden lg:block absolute top-7 left-[10%] right-[10%] h-0.5 bg-brand-slate-medium/40" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
              {timelineSteps.map((step, index) => {
                const Icon = step.icon
                return (
                  <div
                    key={step.label}
                    className="flex lg:flex-col items-start lg:items-center lg:text-center gap-4 lg:gap-3 bg-white/5 lg:bg-transparent border border-white/10 lg:border-0 rounded-2xl p-4 lg:p-0"
                  >
                    <div className="w-14 h-14 rounded-full bg-brand-slate-light text-brand-slate flex items-center justify-center shrink-0 shadow-lg border-4 border-brand-slate">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] font-semibold uppercase tracking-widest text-brand-slate-medium block">
                        Stage {index + 1}
                      </span>
                      <h3 className="font-serif text-base sm:text-lg font-medium text-white">
                        {step.label}
                      </h3>
                      <p className="text-xs sm:text-sm text-brand-slate-light/90">
                        {step.value}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* 7. TEAM WORKED ON THIS PROJECT */}
        <section className="space-y-6">
          <div className="border-b border-brand-slate-light pb-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-slate/70 mb-2">
              <Users className="w-4 h-4" />
              Project Credits
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-light text-brand-slate">
              Team Worked on This Project
            </h2>
          </div>

          {teamMembers.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {teamMembers.map((member, idx) => (
                <div
                  key={`${member}-${idx}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-brand-slate-light bg-brand-slate-light/20 px-5 py-4"
                >
                  <div className="w-10 h-10 rounded-full bg-brand-slate text-brand-white flex items-center justify-center shrink-0">
                    <Users className="w-4 h-4" />
                  </div>
                  <span className="text-sm sm:text-base font-medium text-brand-slate">
                    {member}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-brand-slate-light bg-brand-slate-light/20 px-6 py-5 text-sm text-brand-slate/80">
              Interior Concepts Studio Design & Execution Team
            </div>
          )}
        </section>

        {/* 8. PROJECT DESCRIPTION */}
        <section className="rounded-3xl border border-brand-slate-light bg-brand-slate-light/15 p-8 sm:p-12 space-y-6">
          <div className="border-b border-brand-slate-light pb-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-slate/70 mb-2">
              <FileText className="w-4 h-4" />
              Project Story & Concept
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-light text-brand-slate">
              Project Description
            </h2>
          </div>

          <div className="space-y-4 text-brand-slate/90 text-base sm:text-lg leading-relaxed whitespace-pre-line">
            {project.fullDescription ? (
              <>
                {project.description && (
                  <p className="font-medium text-brand-slate">{project.description}</p>
                )}
                <p>{project.fullDescription}</p>
              </>
            ) : (
              <p>{project.description || "Bespoke interior design and execution by Interior Concepts Studio."}</p>
            )}
          </div>

          {project.scopeOfWork && project.scopeOfWork.length > 0 && (
            <div className="pt-4 border-t border-brand-slate-light/70 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-brand-slate/70">
                Scope of Work
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {project.scopeOfWork.map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 rounded-full bg-brand-white border border-brand-slate-medium/50 px-4 py-1.5 text-xs font-medium text-brand-slate"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-slate" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="pt-6 flex flex-wrap items-center justify-between gap-4 border-t border-brand-slate-light/70">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-slate hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              Explore All Projects
            </Link>
            <Link href="/contact">
              <Button className="rounded-full bg-brand-slate text-brand-white hover:bg-brand-slate/90 px-7 py-5 text-sm font-semibold">
                Start a Similar Project
              </Button>
            </Link>
          </div>
        </section>
      </div>

      {/* Lightbox Modal for Fullscreen Image Viewing */}
      {lightboxIndex !== null && allImages[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
            aria-label="Close image viewer"
          >
            <X className="w-6 h-6" />
          </button>

          {allImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  prevLightbox()
                }}
                className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  nextLightbox()
                }}
                className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div
            className="relative w-full max-w-5xl h-[80vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={allImages[lightboxIndex]}
              alt={`${project.title} - Photo ${lightboxIndex + 1}`}
              fill
              className="object-contain"
              unoptimized
            />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-4 py-1.5 text-xs font-semibold text-white">
              {lightboxIndex + 1} / {allImages.length}
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
