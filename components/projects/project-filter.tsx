"use client"

import { motion } from "framer-motion"
import { LayoutGrid, Home, Building2, Hammer, Armchair } from "lucide-react"
import type { LucideIcon } from "lucide-react"

interface CategoryOption {
  id: string
  label: string
  icon: LucideIcon
}

interface ProjectFilterProps {
  activeFilter: string
  onFilterChange: (filter: string) => void
  counts?: Record<string, number>
}

const CATEGORIES: CategoryOption[] = [
  { id: "all", label: "All Projects", icon: LayoutGrid },
  { id: "residential", label: "Residential", icon: Home },
  { id: "commercial", label: "Commercial", icon: Building2 },
  { id: "renovation", label: "Renovation", icon: Hammer },
  { id: "furniture", label: "Furniture", icon: Armchair },
]

export function ProjectFilter({ activeFilter, onFilterChange, counts }: ProjectFilterProps) {
  return (
    <div className="w-full border-b border-brand-slate-light">
      <div className="flex items-center justify-start md:justify-center gap-2 sm:gap-6 md:gap-10 overflow-x-auto no-scrollbar">
        {CATEGORIES.map((category) => {
          const isSelected = activeFilter.toLowerCase() === category.id.toLowerCase()
          const count = counts ? counts[category.id] : null
          const Icon = category.icon

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onFilterChange(category.id)}
              className={`group relative flex items-center gap-3 px-3 py-4 text-left transition-colors duration-200 shrink-0 cursor-pointer ${
                isSelected
                  ? "text-brand-slate"
                  : "text-brand-slate/50 hover:text-brand-slate"
              }`}
            >
              <Icon
                className={`w-5 h-5 shrink-0 transition-colors duration-200 ${
                  isSelected
                    ? "text-brand-slate"
                    : "text-brand-slate/45 group-hover:text-brand-slate/80"
                }`}
                strokeWidth={1.6}
              />

              <div className="flex flex-col">
                <span className="font-serif text-sm sm:text-[15px] font-medium leading-tight tracking-tight">
                  {category.label}
                </span>
                {count !== null && count !== undefined && (
                  <span className="font-sans text-xs font-normal text-brand-slate/55 mt-0.5">
                    {count} {count === 1 ? "project" : "projects"}
                  </span>
                )}
              </div>

              {isSelected && (
                <motion.span
                  layoutId="projectFilterUnderline"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-x-0 -bottom-px h-[2.5px] bg-brand-slate rounded-full"
                />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
