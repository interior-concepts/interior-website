"use client"

import { useState, useEffect, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ProjectFilter } from "./project-filter"
import { ProjectCard } from "./project-card"
import { Button } from "@/components/ui/button"
import { ChevronDown, ChevronUp, Search, FolderOpen, Sparkles } from "lucide-react"
import { Project, fetchProjectsFromDatabase, getStoredProjects } from "@/lib/projects-data"

const INITIAL_DISPLAY_COUNT = 14

/**
 * 7-card repeating Bento Grid pattern on desktop (3 columns, 120px base rows, grid-flow-dense).
 * Each 7-card cycle packs flush into 7 rows across 3 columns:
 *  Col 1: Card 0 (3 rows) + Card 4 (4 rows) = 7 rows
 *  Col 2: Card 1 (2 rows) + Card 3 (3 rows) + Card 5 (2 rows) = 7 rows
 *  Col 3: Card 2 (5 rows tall hero) + Card 6 (2 rows) = 7 rows
 */
const BENTO_SPAN_PATTERNS = [
  "md:col-span-1 md:row-span-3 lg:row-span-3",
  "md:col-span-1 md:row-span-2 lg:row-span-2",
  "md:col-span-1 md:row-span-3 lg:row-span-5",
  "md:col-span-1 md:row-span-2 lg:row-span-3",
  "md:col-span-1 md:row-span-3 lg:row-span-4",
  "md:col-span-1 md:row-span-2 lg:row-span-2",
  "md:col-span-2 md:row-span-2 lg:col-span-1 lg:row-span-2",
]

export function ProjectGallery() {
  const [projectsList, setProjectsList] = useState<Project[]>([])
  const [activeFilter, setActiveFilter] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [showAll, setShowAll] = useState(false)

  const loadProjects = async () => {
    const cached = getStoredProjects()
    if (cached.length > 0) setProjectsList(cached)

    try {
      const live = await fetchProjectsFromDatabase()
      if (Array.isArray(live)) {
        setProjectsList(live)
      }
    } catch (e) {
      console.error("Error loading live projects:", e)
    }
  }

  useEffect(() => {
    loadProjects()

    const handleProjectsUpdated = () => {
      loadProjects()
    }

    window.addEventListener("projects-updated", handleProjectsUpdated)
    return () => {
      window.removeEventListener("projects-updated", handleProjectsUpdated)
    }
  }, [])

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: projectsList.length,
      residential: 0,
      commercial: 0,
      renovation: 0,
      furniture: 0,
    }
    projectsList.forEach((p) => {
      const cat = p.category.toLowerCase()
      if (counts[cat] !== undefined) {
        counts[cat] += 1
      }
    })
    return counts
  }, [projectsList])

  const filteredProjects = useMemo(() => {
    return projectsList.filter((project) => {
      const matchesCategory =
        activeFilter === "all" || project.category.toLowerCase() === activeFilter.toLowerCase()
      const matchesSearch =
        searchQuery.trim() === "" ||
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase())

      return matchesCategory && matchesSearch
    })
  }, [projectsList, activeFilter, searchQuery])

  const displayedProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, INITIAL_DISPLAY_COUNT)
  const hasMoreProjects = filteredProjects.length > INITIAL_DISPLAY_COUNT

  return (
    <section
      id="project-gallery"
      className="relative overflow-hidden py-20 md:py-28 bg-brand-white text-brand-slate border-t border-brand-slate-light"
    >
      {/* Subtle Architectural Topographic Contour Background Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-brand-slate-light/30 blur-3xl" />
        <svg
          className="absolute inset-0 w-full h-full opacity-55 text-brand-slate-light"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M-120 180C180 90 420 290 740 210C1060 130 1240 20 1560 120"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M-120 240C200 140 440 350 760 260C1080 170 1260 70 1560 170"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M-120 300C220 190 460 410 780 310C1100 210 1280 120 1560 220"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M-120 360C240 240 480 470 800 360C1120 250 1300 170 1560 270"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M-120 460C260 360 520 580 840 470C1160 360 1340 280 1560 380"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M-120 530C280 430 540 650 860 540C1180 430 1360 350 1560 450"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M-120 600C300 500 560 720 880 610C1200 500 1380 420 1560 520"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M-120 670C320 570 580 790 900 680C1220 570 1400 490 1560 590"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M-120 750C340 650 600 870 920 760C1240 650 1420 570 1560 670"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Editorial Section Header + Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-slate-medium/15 text-brand-slate text-xs font-semibold uppercase tracking-widest mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Our Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-light text-brand-slate text-balance">
              Explore Our <span className="font-normal italic text-brand-slate/80">Projects</span>
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-brand-slate/45" />
            <input
              type="text"
              placeholder="Search by space title or city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-brand-white/90 backdrop-blur-sm border border-brand-slate-light rounded-full pl-11 pr-4 py-2.5 text-sm font-sans text-brand-slate placeholder:text-brand-slate/45 focus:outline-none focus:border-brand-slate shadow-xs transition-colors"
            />
          </div>
        </div>

        {/* Iconic Tabbed Filter Bar */}
        <div className="mb-10">
          <ProjectFilter
            activeFilter={activeFilter}
            onFilterChange={(filter) => {
              setActiveFilter(filter)
              setShowAll(false)
            }}
            counts={categoryCounts}
          />
        </div>

        {/* 3-Column Asymmetric Bento Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:auto-rows-[120px] grid-flow-dense gap-5 md:gap-6"
        >
          <AnimatePresence>
            {displayedProjects.map((project, index) => {
              const spanClass = BENTO_SPAN_PATTERNS[index % BENTO_SPAN_PATTERNS.length]
              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  spanClass={spanClass}
                />
              )
            })}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20 bg-brand-white/85 backdrop-blur-sm rounded-3xl border border-brand-slate-light max-w-xl mx-auto shadow-sm mt-6">
            <FolderOpen className="w-10 h-10 text-brand-slate mx-auto mb-3 opacity-60" />
            <h3 className="font-serif text-2xl font-light text-brand-slate">No Projects Found</h3>
            <p className="font-sans text-brand-slate/65 text-sm mt-1">
              Try searching for a different keyword or selecting another category.
            </p>
          </div>
        )}

        {/* Show More Button */}
        {hasMoreProjects && (
          <div className="flex justify-center mt-14">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setShowAll(!showAll)}
              className="bg-brand-slate text-white hover:bg-brand-slate/90 border-none font-semibold text-sm rounded-full px-10 py-6 shadow-lg transition-all duration-300 cursor-pointer"
            >
              {showAll ? (
                <>
                  Show Less <ChevronUp className="ml-2 h-4 w-4" />
                </>
              ) : (
                <>
                  Show More ({filteredProjects.length - INITIAL_DISPLAY_COUNT} More Projects){" "}
                  <ChevronDown className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        )}

        {/* Project Counter */}
        <div className="text-center mt-6">
          <p className="font-sans text-brand-slate/55 text-xs">
            Showing {displayedProjects.length} of {filteredProjects.length} projects
          </p>
        </div>
      </div>
    </section>
  )
}
