"use client"

import { useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Project } from "@/lib/projects-data"

interface ProjectCardProps {
  project: Project
  index: number
  spanClass?: string
  onClick?: (project: Project) => void
}

export function ProjectCard({ project, index, spanClass = "", onClick }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const router = useRouter()

  const handleClick = () => {
    if (onClick) {
      onClick(project)
    } else {
      router.push(`/projects/${project.id}`)
    }
  }

  const scopeSubtitle = [
    project.category,
    project.location,
    project.completionYear,
  ]
    .filter(Boolean)
    .join(" · ")

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, delay: (index % 7) * 0.04 }}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "group relative overflow-hidden rounded-2xl cursor-pointer bg-[#181B20] border border-black/[0.08] shadow-[0_12px_32px_-12px_rgba(15,20,28,0.22)] hover:shadow-[0_22px_44px_-12px_rgba(15,20,28,0.34)] transition-shadow duration-500 h-[300px] md:h-full w-full",
        spanClass
      )}
    >
      {/* Full-bleed Project Photography */}
      <Image
        src={project.image || "/placeholder.svg"}
        alt={`${project.title} in ${project.location}`}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        className={cn(
          "w-full h-full object-cover transition-transform duration-700 ease-out",
          isHovered ? "scale-[1.05]" : "scale-100"
        )}
      />

      {/* Top Scrim for Editorial Top-Left Typography */}
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-2/3 bg-gradient-to-b from-black/75 via-black/30 to-transparent transition-opacity duration-500 pointer-events-none z-10",
          isHovered ? "from-black/85 via-black/40" : ""
        )}
      />

      {/* Subtle Bottom Vignette */}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent pointer-events-none z-10" />

      {/* Top-Left Card Text (Title + Scope/Location) */}
      <div className="absolute top-0 inset-x-0 p-5 md:p-6 z-20 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-serif text-lg md:text-xl font-medium text-white tracking-tight leading-snug line-clamp-2 drop-shadow-sm">
            {project.title}
          </h3>
          <p className="text-xs text-white/75 mt-1 font-normal tracking-wide capitalize truncate">
            {scopeSubtitle}
          </p>
        </div>

        {/* Minimal Hover Action Indicator */}
        <span
          className={cn(
            "shrink-0 w-8 h-8 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-white transition-all duration-300",
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1"
          )}
        >
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>

      {/* Subtle Bottom Hover Caption */}
      <div
        className={cn(
          "absolute bottom-0 inset-x-0 p-5 md:p-6 z-20 flex items-center justify-between gap-3 transition-all duration-300 pointer-events-none",
          isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
        )}
      >
        {project.description ? (
          <p className="text-xs text-white/85 line-clamp-1 font-light">
            {project.description}
          </p>
        ) : (
          <span />
        )}
        <span className="shrink-0 text-[11px] font-semibold uppercase tracking-widest text-[#E8B86D]">
          View Case
        </span>
      </div>
    </motion.div>
  )
}
