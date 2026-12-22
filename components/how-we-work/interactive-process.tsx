"use client"

import { useRef, useState } from "react"
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  MotionValue,
} from "framer-motion"
import {
  MessageSquare,
  Users,
  PenTool,
  FileCheck,
  Receipt,
  Hammer,
  HardHat,
  Eye,
  CheckCircle,
  Camera,
  Home,
  Sparkles,
  Check,
} from "lucide-react"

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "message-square": MessageSquare,
  users: Users,
  "pen-tool": PenTool,
  "file-check": FileCheck,
  receipt: Receipt,
  hammer: Hammer,
  "hard-hat": HardHat,
  eye: Eye,
  "check-circle": CheckCircle,
  camera: Camera,
  home: Home,
}

interface Step {
  title: string
  description: string
  icon: string
}

interface Stage {
  stageNumber: string
  title: string
  subtitle: string
  description: string
  steps: Step[]
}

interface InteractiveProcessProps {
  stages: Stage[]
}

const CX = 400
const CY = 400
const INNER_R = 122
const OUTER_R = 296
const BADGE_R = 304
const CONTENT_R = 214
const ARROW_R = 348

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  }
}

function createSlicePath(startAngle: number, endAngle: number, innerR: number, outerR: number) {
  const p1 = polarToCartesian(CX, CY, outerR, startAngle)
  const p2 = polarToCartesian(CX, CY, outerR, endAngle)
  const p3 = polarToCartesian(CX, CY, innerR, endAngle)
  const p4 = polarToCartesian(CX, CY, innerR, startAngle)

  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${outerR} ${outerR} 0 0 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${innerR} ${innerR} 0 0 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    "Z",
  ].join(" ")
}

function createArcPath(startAngle: number, endAngle: number, r: number) {
  const p1 = polarToCartesian(CX, CY, r, startAngle)
  const p2 = polarToCartesian(CX, CY, r, endAngle)
  return `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} A ${r} ${r} 0 0 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`
}

interface PizzaSliceProps {
  stage: Stage
  index: number
  total: number
  smoothProgress: MotionValue<number>
  isActive: boolean
  isHovered: boolean
  onHoverStart: () => void
  onHoverEnd: () => void
}

function PizzaSlice({
  stage,
  index,
  total,
  smoothProgress,
  isActive,
  isHovered,
  onHoverStart,
  onHoverEnd,
}: PizzaSliceProps) {
  const sliceSpan = 360 / total
  const centerAngle = index * sliceSpan
  const halfWedge = sliceSpan / 2 - 4.5
  const startAngle = centerAngle - halfWedge
  const endAngle = centerAngle + halfWedge

  // Overlapping scroll windows for fluent sequential entry
  const stepStart = 0.04 + index * 0.135
  const stepEnd = stepStart + 0.17

  const opacity = useTransform(smoothProgress, [stepStart, stepStart + 0.08, stepEnd], [0, 0.85, 1])
  const radOffset = useTransform(smoothProgress, [stepStart, stepEnd], [68, 0])
  const radAngle = ((centerAngle - 90) * Math.PI) / 180
  const x = useTransform(radOffset, (d) => Math.cos(radAngle) * d)
  const y = useTransform(radOffset, (d) => Math.sin(radAngle) * d)
  const scale = useTransform(smoothProgress, [stepStart, stepEnd], [0.84, 1])

  // Curved perimeter arrow draws smoothly after slice lands
  const arrowStart = centerAngle + halfWedge + 2.5
  const arrowEnd = centerAngle + sliceSpan - halfWedge - 2.5
  const arrowPathLength = useTransform(
    smoothProgress,
    [stepEnd - 0.04, stepEnd + 0.08],
    [0, 1]
  )
  const arrowOpacity = useTransform(
    smoothProgress,
    [stepEnd - 0.04, stepEnd + 0.03],
    [0, 1]
  )

  const badgePos = polarToCartesian(CX, CY, BADGE_R, centerAngle)
  const contentPos = polarToCartesian(CX, CY, CONTENT_R, centerAngle)
  const isGold = index % 2 === 0

  const firstIconKey = stage.steps?.[0]?.icon || "sparkles"
  const IconComp = iconMap[firstIconKey] || Sparkles

  return (
    <>
      <motion.g
        style={{ opacity, x, y, scale, transformOrigin: `${CX}px ${CY}px` }}
        onMouseEnter={onHoverStart}
        onMouseLeave={onHoverEnd}
        className="cursor-pointer"
      >
        <motion.g
          animate={{ scale: isHovered ? 1.09 : 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          style={{ transformOrigin: `${CX}px ${CY}px` }}
        >
          {/* Pizza slice wedge */}
          <path
            d={createSlicePath(startAngle, endAngle, INNER_R, OUTER_R)}
            fill={isHovered || isActive ? "var(--brand-white)" : "var(--brand-white)"}
            stroke={isHovered || isActive ? "var(--brand-slate-medium)" : "var(--brand-slate-light)"}
            strokeWidth={isHovered ? 3 : isActive ? 2.5 : 1.5}
            strokeLinejoin="round"
            filter={isHovered ? "url(#sliceHoverShadow)" : "url(#sliceShadow)"}
            className="transition-colors duration-300"
          />

          {/* Inner ring accent arc */}
          <path
            d={createSlicePath(startAngle + 1, endAngle - 1, INNER_R - 10, INNER_R + 15)}
            fill={isGold ? "var(--brand-slate-medium)" : "var(--brand-slate)"}
          />

          {/* Upright content inside slice with self-animating icon */}
          <foreignObject
            x={contentPos.x - 74}
            y={contentPos.y - 62}
            width={148}
            height={124}
            className="pointer-events-none overflow-visible"
          >
            <div className="flex h-full w-full flex-col items-center justify-center text-center px-1.5">
              <motion.div
                animate={{
                  y: [-3, 3, -3],
                  rotate: [-4, 4, -4],
                  scale: [1, 1.06, 1],
                }}
                transition={{
                  duration: 3.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.45,
                }}
                className={`mb-2 flex h-10 w-10 items-center justify-center rounded-xl shadow-sm ${
                  isGold
                    ? "bg-brand-slate-medium/15 text-brand-slate"
                    : "bg-brand-slate/10 text-brand-slate"
                }`}
              >
                <IconComp className="h-5 w-5" />
              </motion.div>
              <p className="text-sm font-serif font-medium leading-snug text-brand-slate">
                {stage.subtitle}
              </p>
              <p className="mt-0.5 text-[11px] font-sans leading-snug text-brand-slate line-clamp-2">
                {stage.title}
              </p>
            </div>
          </foreignObject>

          {/* Outer numbered badge */}
          <g filter="url(#badgeShadow)">
            <circle cx={badgePos.x} cy={badgePos.y} r={25} fill="var(--brand-white)" />
            <circle
              cx={badgePos.x}
              cy={badgePos.y}
              r={21}
              fill={isGold ? "var(--brand-slate-medium)" : "var(--brand-slate)"}
            />
            <text
              x={badgePos.x}
              y={badgePos.y + 1}
              textAnchor="middle"
              dominantBaseline="central"
              fill="var(--brand-white)"
              className="text-xs font-sans font-bold tracking-wider"
            >
              {stage.stageNumber}
            </text>
          </g>
        </motion.g>
      </motion.g>

      {/* Smoothly drawn curved directional arrow around perimeter */}
      <motion.path
        d={createArcPath(arrowStart, arrowEnd, ARROW_R)}
        fill="none"
        stroke="var(--brand-slate)"
        strokeOpacity="0.38"
        strokeWidth="1.6"
        strokeLinecap="round"
        markerEnd="url(#arrowHead)"
        style={{
          pathLength: arrowPathLength,
          opacity: arrowOpacity,
        }}
      />
    </>
  )
}

const bgPositions = [
  "top-[14%] left-[6%]",
  "top-[22%] right-[7%]",
  "bottom-[18%] left-[8%]",
  "bottom-[14%] right-[8%]",
  "top-[52%] left-[3%]",
  "top-[56%] right-[4%]",
]

export function InteractiveProcess({ stages }: InteractiveProcessProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeStage, setActiveStage] = useState(0)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [isComplete, setIsComplete] = useState(false)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  // Spring-smoothed scroll progress for fluent, buttery animation
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 24,
    restDelta: 0.001,
  })

  // Center ring rotation during scroll
  const ringRotate = useTransform(smoothProgress, [0, 0.85], [0, 360])

  // Center completion expansion when all slices connect
  const centerScale = useTransform(smoothProgress, [0.78, 0.94], [1, 1.26])
  const processLabelOpacity = useTransform(smoothProgress, [0.76, 0.84], [1, 0])
  const completeLabelOpacity = useTransform(smoothProgress, [0.82, 0.92], [0, 1])

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (latest >= 0.8) {
      setIsComplete(true)
      setActiveStage(stages.length - 1)
    } else {
      setIsComplete(false)
      const idx = Math.min(
        stages.length - 1,
        Math.max(0, Math.floor((latest / 0.78) * stages.length))
      )
      setActiveStage(idx)
    }
  })

  const activeBgIcons = (stages[activeStage]?.steps || []).map(
    (s) => iconMap[s.icon] || Sparkles
  )

  // Sort slices so any hovered slice renders last (on top of all others in SVG)
  const orderedIndices = stages
    .map((_, i) => i)
    .sort((a, b) => (a === hoveredIndex ? 1 : b === hoveredIndex ? -1 : a - b))

  return (
    <section className="relative bg-brand-white text-brand-slate">
      {/* Subtle Background Glows */}
      <div className="pointer-events-none absolute top-20 right-1/4 h-96 w-96 rounded-full bg-brand-slate-medium/5 blur-3xl" />
      <div className="pointer-events-none absolute bottom-20 left-1/4 h-96 w-96 rounded-full bg-brand-slate/5 blur-3xl" />

      {/* Desktop: Full-Width Centered Scroll-Driven Pizza-Slice Diagram */}
      <div ref={containerRef} className="hidden lg:block relative h-[320vh]">
        <div className="sticky top-0 flex min-h-screen flex-col justify-center overflow-hidden py-10">
          {/* Stage-reactive moving background icons */}
          <AnimatePresence mode="wait">
            <motion.div
              key={isComplete ? "complete" : activeStage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="pointer-events-none absolute inset-0 overflow-hidden"
              aria-hidden="true"
            >
              {bgPositions.map((posClass, idx) => {
                const BgIcon = isComplete
                  ? Check
                  : activeBgIcons[idx % Math.max(1, activeBgIcons.length)] || Sparkles
                return (
                  <motion.div
                    key={idx}
                    animate={{
                      y: [0, idx % 2 === 0 ? -24 : 24, 0],
                      x: [0, idx % 2 === 0 ? 14 : -14, 0],
                      rotate: [0, idx % 2 === 0 ? 12 : -12, 0],
                    }}
                    transition={{
                      duration: 6 + idx * 0.9,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className={`absolute ${posClass} text-brand-slate/[0.06]`}
                  >
                    <BgIcon className="h-20 w-20 xl:h-24 xl:w-24" />
                  </motion.div>
                )
              })}
            </motion.div>
          </AnimatePresence>

          <div className="container relative z-10 mx-auto px-6 lg:px-12">
            {/* Section Header (exact existing font & sizes) */}
            <div className="mb-4 flex items-end justify-between">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand-slate-medium/20 bg-brand-slate-medium/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-slate">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Step-by-Step Execution</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-light text-brand-slate leading-tight">
                  Our Design & Build <span className="italic text-brand-slate">Workflow</span>
                </h2>
              </div>

              <div className="text-right">
                <span className="text-xs font-semibold uppercase tracking-widest text-brand-slate/60">
                  {isComplete ? (
                    <strong className="text-brand-slate">All 5 Stages Connected</strong>
                  ) : (
                    <>
                      Stage{" "}
                      <strong className="text-brand-slate">
                        {String(activeStage + 1).padStart(2, "0")}
                      </strong>{" "}
                      / {String(stages.length).padStart(2, "0")}
                    </>
                  )}
                </span>
                <p className="mt-1 text-xs text-brand-slate">Scroll to connect each stage</p>
              </div>
            </div>

            {/* Full-Width Centered Radial Diagram */}
            <div className="flex items-center justify-center">
              <div className="relative w-full max-w-[660px] xl:max-w-[700px] aspect-square">
                <svg
                  viewBox="0 0 800 800"
                  className="h-full w-full overflow-visible"
                  aria-label="5-stage design process diagram"
                >
                  <defs>
                    <filter id="sliceShadow" x="-20%" y="-20%" width="140%" height="140%">
                      <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="var(--brand-slate)" floodOpacity="0.08" />
                    </filter>
                    <filter id="sliceHoverShadow" x="-30%" y="-30%" width="160%" height="160%">
                      <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="var(--brand-slate)" floodOpacity="0.2" />
                    </filter>
                    <filter id="badgeShadow" x="-30%" y="-30%" width="160%" height="160%">
                      <feDropShadow dx="0" dy="5" stdDeviation="6" floodColor="var(--brand-slate)" floodOpacity="0.16" />
                    </filter>
                    <marker
                      id="arrowHead"
                      markerWidth="8"
                      markerHeight="8"
                      refX="6"
                      refY="4"
                      orient="auto"
                    >
                      <path d="M 0 1 L 7 4 L 0 7 z" fill="var(--brand-slate)" fillOpacity="0.45" />
                    </marker>
                  </defs>

                  {/* 5 Pizza-Slice Stages (hovered slice rendered last so it pops above others) */}
                  {orderedIndices.map((idx) => {
                    const stage = stages[idx]
                    return (
                      <PizzaSlice
                        key={stage.stageNumber}
                        stage={stage}
                        index={idx}
                        total={stages.length}
                        smoothProgress={smoothProgress}
                        isActive={activeStage === idx && !isComplete}
                        isHovered={hoveredIndex === idx}
                        onHoverStart={() => setHoveredIndex(idx)}
                        onHoverEnd={() => setHoveredIndex((prev) => (prev === idx ? null : prev))}
                      />
                    )
                  })}

                  {/* Rotating Center Ring */}
                  <motion.g
                    style={{
                      rotate: ringRotate,
                      transformOrigin: `${CX}px ${CY}px`,
                    }}
                  >
                    <circle
                      cx={CX}
                      cy={CY}
                      r={INNER_R - 4}
                      fill="none"
                      stroke="var(--brand-slate-medium)"
                      strokeWidth="6.5"
                      strokeDasharray="52 24"
                      strokeLinecap="round"
                    />
                    <circle
                      cx={CX}
                      cy={CY}
                      r={INNER_R - 15}
                      fill="none"
                      stroke="var(--brand-slate)"
                      strokeWidth="3"
                      strokeDasharray="30 34"
                      strokeLinecap="round"
                      strokeOpacity="0.35"
                    />
                  </motion.g>

                  {/* Center Circle (expands & shows "Project Complete" when all slices connect) */}
                  <motion.g
                    style={{
                      scale: centerScale,
                      transformOrigin: `${CX}px ${CY}px`,
                    }}
                  >
                    <circle
                      cx={CX}
                      cy={CY}
                      r={INNER_R - 19}
                      fill={isComplete ? "var(--brand-slate)" : "var(--brand-white)"}
                      stroke={isComplete ? "var(--brand-slate-medium)" : "var(--brand-slate-light)"}
                      strokeWidth={isComplete ? 4 : 2}
                      filter="url(#sliceShadow)"
                      className="transition-colors duration-500"
                    />

                    {/* Default center text */}
                    <motion.g style={{ opacity: processLabelOpacity }}>
                      <text
                        x={CX}
                        y={CY - 8}
                        textAnchor="middle"
                        fill="var(--brand-slate)"
                        className="text-xl font-serif font-medium"
                      >
                        Design & Build
                      </text>
                      <text
                        x={CX}
                        y={CY + 18}
                        textAnchor="middle"
                        fill="var(--brand-slate-medium)"
                        className="text-sm font-sans font-semibold uppercase tracking-widest"
                      >
                        Process
                      </text>
                    </motion.g>

                    {/* Completed center text */}
                    <motion.g style={{ opacity: completeLabelOpacity }}>
                      <circle cx={CX} cy={CY - 34} r={15} fill="var(--brand-slate-medium)" />
                      <path
                        d={`M ${CX - 6} ${CY - 34} l 4 4 l 8 -8`}
                        fill="none"
                        stroke="var(--brand-white)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <text
                        x={CX}
                        y={CY + 2}
                        textAnchor="middle"
                        fill="var(--brand-white)"
                        className="text-xl font-serif font-medium"
                      >
                        Project
                      </text>
                      <text
                        x={CX}
                        y={CY + 26}
                        textAnchor="middle"
                        fill="var(--brand-slate-light)"
                        className="text-lg font-serif italic"
                      >
                        Complete
                      </text>
                    </motion.g>
                  </motion.g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet: Clean Vertical Scroll Timeline */}
      <div className="lg:hidden py-20 px-4 sm:px-6">
        <div className="container mx-auto">
          <div className="mb-10">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand-slate-medium/20 bg-brand-slate-medium/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-slate">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Step-by-Step Execution</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-light text-brand-slate leading-tight">
              Our Design & Build <span className="italic text-brand-slate">Workflow</span>
            </h2>
          </div>

          <div className="space-y-6">
            {stages.map((stage, idx) => {
              const IconComp = iconMap[stage.steps?.[0]?.icon || "sparkles"] || Sparkles
              const isGold = idx % 2 === 0
              return (
                <motion.div
                  key={stage.stageNumber}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="rounded-3xl border border-brand-slate/10 bg-white p-6 shadow-sm"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold text-white ${
                        isGold ? "bg-brand-slate" : "bg-brand-slate"
                      }`}
                    >
                      {stage.stageNumber}
                    </span>
                    <motion.div
                      animate={{ y: [-2, 2, -2] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: idx * 0.3 }}
                      className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-slate"
                    >
                      <IconComp className="h-4 w-4" />
                      <span>{stage.subtitle}</span>
                    </motion.div>
                  </div>
                  <h3 className="text-xl font-serif font-medium text-brand-slate mb-2">
                    {stage.title}
                  </h3>
                  <p className="text-sm text-brand-slate leading-relaxed">
                    {stage.description}
                  </p>
                </motion.div>
              )
            })}

            {/* Project Complete card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center rounded-3xl bg-brand-slate p-8 text-center text-white shadow-lg"
            >
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-brand-slate text-white">
                <Check className="h-6 w-6" />
              </div>
              <p className="text-2xl font-serif font-medium">
                Project <span className="italic text-brand-slate-light">Complete</span>
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
