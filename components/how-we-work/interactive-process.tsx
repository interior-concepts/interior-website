"use client"

import { useRef, useState } from "react"
import {
  motion,
  useScroll,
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

const CX = 380
const CY = 380
const INNER_R = 114
const OUTER_R = 278
const BADGE_R = 286
const CONTENT_R = 202
const ARROW_R = 328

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
  scrollYProgress: MotionValue<number>
  isActive: boolean
  onSelect: () => void
}

function PizzaSlice({
  stage,
  index,
  total,
  scrollYProgress,
  isActive,
  onSelect,
}: PizzaSliceProps) {
  const sliceSpan = 360 / total
  const centerAngle = index * sliceSpan
  const halfWedge = sliceSpan / 2 - 5 // clean gap between wedges
  const startAngle = centerAngle - halfWedge
  const endAngle = centerAngle + halfWedge

  // Scroll window for each slice to fly in and connect
  const stepStart = 0.04 + index * 0.15
  const stepEnd = stepStart + 0.14

  const opacity = useTransform(scrollYProgress, [stepStart, stepEnd], [0, 1])
  const radOffset = useTransform(scrollYProgress, [stepStart, stepEnd], [46, 0])
  const radAngle = ((centerAngle - 90) * Math.PI) / 180
  const x = useTransform(radOffset, (d) => Math.cos(radAngle) * d)
  const y = useTransform(radOffset, (d) => Math.sin(radAngle) * d)
  const scale = useTransform(scrollYProgress, [stepStart, stepEnd], [0.86, 1])

  // Arrow between this slice and the next
  const arrowStart = centerAngle + halfWedge + 2
  const arrowEnd = centerAngle + sliceSpan - halfWedge - 2
  const arrowOpacity = useTransform(
    scrollYProgress,
    [stepEnd - 0.02, stepEnd + 0.08],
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
        onClick={onSelect}
        className="cursor-pointer group"
      >
        {/* Pizza slice wedge */}
        <path
          d={createSlicePath(startAngle, endAngle, INNER_R, OUTER_R)}
          fill={isActive ? "#ffffff" : "#fbfaf7"}
          stroke={isActive ? "#a57c00" : "#e5e0d5"}
          strokeWidth={isActive ? 2.5 : 1.5}
          strokeLinejoin="round"
          filter="url(#sliceShadow)"
          className="transition-colors duration-300"
        />

        {/* Inner ring accent arc */}
        <path
          d={createSlicePath(startAngle + 1, endAngle - 1, INNER_R - 10, INNER_R + 14)}
          fill={isGold ? "#a57c00" : "#0d3d3d"}
        />

        {/* Upright content inside slice */}
        <foreignObject
          x={contentPos.x - 64}
          y={contentPos.y - 52}
          width={128}
          height={104}
          className="pointer-events-none"
        >
          <div className="flex h-full w-full flex-col items-center justify-center text-center px-1">
            <div
              className={`mb-1.5 flex h-8 w-8 items-center justify-center rounded-lg ${
                isGold
                  ? "bg-[#a57c00]/12 text-[#a57c00]"
                  : "bg-[#0d3d3d]/10 text-[#0d3d3d]"
              }`}
            >
              <IconComp className="h-4 w-4" />
            </div>
            <p className="text-xs font-serif font-medium leading-tight text-[#0d3d3d]">
              {stage.subtitle}
            </p>
            <p className="mt-0.5 text-[10px] font-sans leading-tight text-[#4a4a4a] line-clamp-2">
              {stage.title}
            </p>
          </div>
        </foreignObject>

        {/* Outer numbered badge */}
        <g filter="url(#badgeShadow)">
          <circle
            cx={badgePos.x}
            cy={badgePos.y}
            r={23}
            fill="#ffffff"
          />
          <circle
            cx={badgePos.x}
            cy={badgePos.y}
            r={19}
            fill={isGold ? "#a57c00" : "#0d3d3d"}
          />
          <text
            x={badgePos.x}
            y={badgePos.y + 1}
            textAnchor="middle"
            dominantBaseline="central"
            fill="#ffffff"
            className="text-xs font-sans font-bold tracking-wider"
          >
            {stage.stageNumber}
          </text>
        </g>
      </motion.g>

      {/* Curved directional arrow around perimeter */}
      <motion.path
        d={createArcPath(arrowStart, arrowEnd, ARROW_R)}
        fill="none"
        stroke="#0d3d3d"
        strokeOpacity="0.35"
        strokeWidth="1.5"
        strokeLinecap="round"
        markerEnd="url(#arrowHead)"
        style={{ opacity: arrowOpacity }}
      />
    </>
  )
}

export function InteractiveProcess({ stages }: InteractiveProcessProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeStage, setActiveStage] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  // Center ring rotation during scroll
  const ringRotate = useTransform(scrollYProgress, [0, 0.82], [0, 360])

  // Center completion expansion when all slices connect
  const centerScale = useTransform(scrollYProgress, [0.78, 0.94], [1, 1.24])
  const processLabelOpacity = useTransform(scrollYProgress, [0.76, 0.84], [1, 0])
  const completeLabelOpacity = useTransform(scrollYProgress, [0.82, 0.92], [0, 1])

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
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

  const currentStage = stages[activeStage] || stages[0]

  return (
    <section className="relative bg-[#faf9f6] text-[#0d3d3d]">
      {/* Subtle Background Glows */}
      <div className="pointer-events-none absolute top-20 right-1/4 h-96 w-96 rounded-full bg-[#a57c00]/5 blur-3xl" />
      <div className="pointer-events-none absolute bottom-20 left-1/4 h-96 w-96 rounded-full bg-[#0d3d3d]/5 blur-3xl" />

      {/* Desktop: Scroll-driven Sticky Pizza-Slice Diagram */}
      <div ref={containerRef} className="hidden lg:block relative h-[320vh]">
        <div className="sticky top-0 flex min-h-screen flex-col justify-center py-12">
          <div className="container mx-auto px-6 lg:px-12">
            {/* Section Header (same font & size) */}
            <div className="mb-6 flex items-end justify-between">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#a57c00]/20 bg-[#a57c00]/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#a57c00]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Step-by-Step Execution</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-light text-[#0d3d3d] leading-tight">
                  Our Design & Build <span className="italic text-[#a57c00]">Workflow</span>
                </h2>
              </div>

              <div className="text-right">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#0d3d3d]/60">
                  {isComplete ? (
                    <strong className="text-[#a57c00]">All 5 Stages Connected</strong>
                  ) : (
                    <>
                      Stage{" "}
                      <strong className="text-[#a57c00]">
                        {String(activeStage + 1).padStart(2, "0")}
                      </strong>{" "}
                      / {String(stages.length).padStart(2, "0")}
                    </>
                  )}
                </span>
                <p className="mt-1 text-xs text-[#4a4a4a]">Scroll to connect each stage</p>
              </div>
            </div>

            {/* Radial Diagram + Active Stage Detail */}
            <div className="grid grid-cols-12 items-center gap-8">
              {/* Left/Center: Circular Pizza Diagram */}
              <div className="col-span-7 flex items-center justify-center">
                <div className="relative w-full max-w-[560px] xl:max-w-[600px] aspect-square">
                  <svg
                    viewBox="0 0 760 760"
                    className="h-full w-full overflow-visible"
                    aria-label="5-stage design process diagram"
                  >
                    <defs>
                      <filter id="sliceShadow" x="-20%" y="-20%" width="140%" height="140%">
                        <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#0d3d3d" floodOpacity="0.08" />
                      </filter>
                      <filter id="badgeShadow" x="-30%" y="-30%" width="160%" height="160%">
                        <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#000000" floodOpacity="0.16" />
                      </filter>
                      <marker
                        id="arrowHead"
                        markerWidth="8"
                        markerHeight="8"
                        refX="6"
                        refY="4"
                        orient="auto"
                      >
                        <path d="M 0 1 L 7 4 L 0 7 z" fill="#0d3d3d" fillOpacity="0.45" />
                      </marker>
                    </defs>

                    {/* 5 Pizza-Slice Stages */}
                    {stages.map((stage, idx) => (
                      <PizzaSlice
                        key={stage.stageNumber}
                        stage={stage}
                        index={idx}
                        total={stages.length}
                        scrollYProgress={scrollYProgress}
                        isActive={activeStage === idx && !isComplete}
                        onSelect={() => setActiveStage(idx)}
                      />
                    ))}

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
                        stroke="#a57c00"
                        strokeWidth="6"
                        strokeDasharray="48 24"
                        strokeLinecap="round"
                      />
                      <circle
                        cx={CX}
                        cy={CY}
                        r={INNER_R - 14}
                        fill="none"
                        stroke="#0d3d3d"
                        strokeWidth="3"
                        strokeDasharray="28 32"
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
                        r={INNER_R - 18}
                        fill={isComplete ? "#0d3d3d" : "#ffffff"}
                        stroke={isComplete ? "#a57c00" : "#e5e0d5"}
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
                          fill="#0d3d3d"
                          className="text-lg font-serif font-medium"
                        >
                          Design & Build
                        </text>
                        <text
                          x={CX}
                          y={CY + 16}
                          textAnchor="middle"
                          fill="#a57c00"
                          className="text-sm font-sans font-semibold uppercase tracking-widest"
                        >
                          Process
                        </text>
                      </motion.g>

                      {/* Completed center text */}
                      <motion.g style={{ opacity: completeLabelOpacity }}>
                        <circle cx={CX} cy={CY - 30} r={14} fill="#a57c00" />
                        <path
                          d={`M ${CX - 6} ${CY - 30} l 4 4 l 8 -8`}
                          fill="none"
                          stroke="#ffffff"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <text
                          x={CX}
                          y={CY + 2}
                          textAnchor="middle"
                          fill="#ffffff"
                          className="text-lg font-serif font-medium"
                        >
                          Project
                        </text>
                        <text
                          x={CX}
                          y={CY + 24}
                          textAnchor="middle"
                          fill="#e6c660"
                          className="text-base font-serif italic"
                        >
                          Complete
                        </text>
                      </motion.g>
                    </motion.g>
                  </svg>
                </div>
              </div>

              {/* Right: Active Stage Details (preserves original data & typography) */}
              <div className="col-span-5">
                <div className="rounded-3xl border border-[#0d3d3d]/10 bg-white p-8 shadow-sm">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0d3d3d] text-sm font-bold text-[#e6c660]">
                      {currentStage.stageNumber}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#a57c00]">
                      {currentStage.subtitle}
                    </span>
                  </div>

                  <h3 className="text-2xl font-serif font-medium text-[#0d3d3d] mb-3">
                    {currentStage.title}
                  </h3>
                  <p className="text-sm text-[#4a4a4a] leading-relaxed mb-6">
                    {currentStage.description}
                  </p>

                  <div className="space-y-3 border-t border-gray-100 pt-5">
                    {currentStage.steps.map((step, sIdx) => {
                      const StepIcon = iconMap[step.icon] || CheckCircle
                      return (
                        <div key={sIdx} className="flex items-start gap-3">
                          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#a57c00]/10 text-[#a57c00]">
                            <StepIcon className="h-3.5 w-3.5" />
                          </div>
                          <div>
                            <h4 className="text-xs font-bold uppercase tracking-wide text-[#0d3d3d]">
                              {step.title}
                            </h4>
                            <p className="mt-0.5 text-xs text-gray-500 leading-relaxed line-clamp-2">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet: Clean Vertical Scroll Timeline */}
      <div className="lg:hidden py-20 px-4 sm:px-6">
        <div className="container mx-auto">
          <div className="mb-10">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#a57c00]/20 bg-[#a57c00]/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#a57c00]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Step-by-Step Execution</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-light text-[#0d3d3d] leading-tight">
              Our Design & Build <span className="italic text-[#a57c00]">Workflow</span>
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
                  className="rounded-3xl border border-[#0d3d3d]/10 bg-white p-6 shadow-sm"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold text-white ${
                        isGold ? "bg-[#a57c00]" : "bg-[#0d3d3d]"
                      }`}
                    >
                      {stage.stageNumber}
                    </span>
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#a57c00]">
                      <IconComp className="h-4 w-4" />
                      <span>{stage.subtitle}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-serif font-medium text-[#0d3d3d] mb-2">
                    {stage.title}
                  </h3>
                  <p className="text-sm text-[#4a4a4a] leading-relaxed">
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
              className="flex flex-col items-center justify-center rounded-3xl bg-[#0d3d3d] p-8 text-center text-white shadow-lg"
            >
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#a57c00] text-white">
                <Check className="h-6 w-6" />
              </div>
              <p className="text-2xl font-serif font-medium">
                Project <span className="italic text-[#e6c660]">Complete</span>
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
