import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  MotionValue,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderGit2,
  GitBranch,
  Image as ImageIcon,
  Maximize2,
  Terminal,
  X,
} from 'lucide-react'

import V3InteractiveDemo from './V3InteractiveDemo'
import { DropHoverText, DropRevealMask } from './V3MotionText'
import { CURRENT_YEAR, type V3Project, v3Data } from './v3Data'
import { EASE_OUT, SPRING_SNAPPY, waveDelay } from './v3Motion'

type StageMode = 'preview' | 'demo' | 'flow'

interface ProjectCardContentProps {
  project: V3Project
  stageMode: StageMode
  onStageModeChange: (mode: StageMode) => void
  activeFlowStep: number
  onFlowStepChange: (step: number) => void
  onExpandLightbox: (project: V3Project) => void
  segLayoutId: string
  compact?: boolean
}

function ProjectCardContent({
  project,
  stageMode,
  onStageModeChange,
  activeFlowStep,
  onFlowStepChange,
  onExpandLightbox,
  segLayoutId,
  compact = false,
}: ProjectCardContentProps) {
  return (
    <div
      className={`grid grid-cols-1 lg:grid-cols-12 items-center ${
        compact ? 'gap-6 xl:gap-8' : 'gap-8 lg:gap-10'
      }`}
    >
      {/* Left: Crisp Light Studio Browser Window */}
      <div className="lg:col-span-7 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* 3-Mode Segmented Switch */}
          <div
            className="inline-flex p-1 rounded-full bg-[#f3f2ee] border border-[#e5e4de]"
            role="tablist"
            aria-label={`${project.title} view mode`}
          >
            {(
              [
                { id: 'preview', label: 'Light Preview', Icon: ImageIcon },
                { id: 'demo', label: 'Interactive Panel', Icon: Terminal },
                { id: 'flow', label: 'System Flow', Icon: GitBranch },
              ] as const
            ).map(({ id, label, Icon }) => {
              const isOn = stageMode === id
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isOn}
                  onClick={() => onStageModeChange(id)}
                  className="relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-[#52525b] hover:text-[#111113] transition-colors active:scale-95"
                >
                  {isOn ? (
                    <motion.span
                      layoutId={segLayoutId}
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-full bg-white shadow-sm border border-[#e3e1da]"
                    />
                  ) : null}
                  <span
                    className={`relative z-10 inline-flex items-center gap-1.5 ${
                      isOn ? 'text-[#111113]' : ''
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                  </span>
                </button>
              )
            })}
          </div>

          {stageMode === 'preview' ? (
            <button
              type="button"
              onClick={() => onExpandLightbox(project)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52525b] hover:text-[#111113] transition-colors"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Expand 16:9</span>
            </button>
          ) : stageMode === 'demo' ? (
            <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-2.5 py-0.5">
              Live Interactive
            </span>
          ) : (
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#2563eb] bg-blue-50 border border-blue-200 rounded-full px-2.5 py-0.5">
              Top-Down Architecture
            </span>
          )}
        </div>

        {/* Crisp Studio Browser Chrome */}
        <div className="rounded-2xl overflow-hidden border border-[#e3e1da] bg-white shadow-[0_12px_30px_-16px_rgba(17,17,19,0.12)]">
          <div className="flex items-center justify-between gap-3 px-3.5 py-2 bg-[#f7f6f2] border-b border-[#e8e6e0]">
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#dfddd6]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#dfddd6]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#dfddd6]" />
            </div>
            <div className="flex-1 min-w-0 flex justify-center">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-white border border-[#e6e4de] px-2.5 py-0.5 font-mono text-[10px] text-[#52525b] truncate max-w-full">
                <span
                  className="h-1.5 w-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: project.accent }}
                />
                <span className="truncate">{project.windowLabel}</span>
              </span>
            </div>
            <span className="font-mono text-[10px] text-[#a1a1aa] shrink-0 hidden sm:inline">
              16:9
            </span>
          </div>

          <div
            className={`relative w-full bg-[#faf9f6] overflow-hidden ${
              stageMode === 'preview'
                ? 'aspect-video'
                : 'min-h-[320px] sm:min-h-0 sm:aspect-video'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {stageMode === 'preview' ? (
                <motion.button
                  key={`img-${project.slug}`}
                  type="button"
                  onClick={() => onExpandLightbox(project)}
                  initial={{ opacity: 0, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="block h-full w-full group"
                  aria-label={`Expand ${project.title} 16:9 light preview`}
                >
                  <img
                    src={project.image}
                    width={1344}
                    height={756}
                    alt={`${project.title} light-theme studio showcase`}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                  />
                </motion.button>
              ) : stageMode === 'demo' ? (
                <motion.div
                  key={`demo-${project.slug}`}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="h-full w-full overflow-y-auto"
                >
                  <V3InteractiveDemo kind={project.previewKind} />
                </motion.div>
              ) : (
                <motion.div
                  key={`flow-${project.slug}`}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="h-full w-full bg-white p-3.5 sm:p-4 overflow-y-auto flex flex-col justify-center"
                >
                  <div className="space-y-1.5">
                    {project.architecture.map((node, idx) => {
                      const isActiveNode = activeFlowStep === idx
                      return (
                        <motion.div
                          key={node.num}
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.22, delay: waveDelay(idx), ease: EASE_OUT }}
                        >
                          <button
                            type="button"
                            onClick={() => onFlowStepChange(idx)}
                            className={`w-full text-left rounded-xl border px-3 py-2 transition-[background-color,border-color] duration-150 ${
                              isActiveNode
                                ? 'bg-[#faf9f6] border-[#111113] shadow-xs'
                                : 'bg-white border-[#e8e6e0] hover:border-[#cfcdc4]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-2 font-sans font-semibold text-xs text-[#111113]">
                                <span
                                  className="font-mono text-[10px] px-1.5 py-0.5 rounded-md font-bold"
                                  style={{
                                    backgroundColor: `${project.accent}16`,
                                    color: project.accent,
                                  }}
                                >
                                  {node.num}
                                </span>
                                {node.layer}
                              </span>
                              {idx < project.architecture.length - 1 ? (
                                <ArrowDown className="w-3 h-3 text-[#a1a1aa]" />
                              ) : (
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                              )}
                            </div>
                            <p className="text-[11px] text-[#52525b] mt-0.5 pl-7 leading-snug">
                              {node.detail}
                            </p>
                          </button>
                        </motion.div>
                      )
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Right: Editorial Details & Links */}
      <div className="lg:col-span-5 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-[#71717a]">{project.num}</span>
          <span className="rounded-full bg-[#f3f2ee] border border-[#e4e2dc] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#27272a]">
            {project.status}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
            {project.category}
          </span>
        </div>

        <div>
          <h3 className="font-display text-2xl sm:text-3xl xl:text-4xl font-bold tracking-tight text-[#111113]">
            {project.title}
          </h3>
          <p className="text-sm font-medium mt-1" style={{ color: project.accent }}>
            {project.tagline}
          </p>
        </div>

        <p className="text-[13.5px] sm:text-sm text-[#52525b] leading-relaxed">
          {project.desc}
        </p>

        <ul className="space-y-1.5 border-t border-[#ecebe6] pt-3.5">
          {project.highlights.map((h) => (
            <li key={h} className="text-xs sm:text-[13px] text-[#27272a] flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="v3-interactive-chip rounded-lg bg-[#f5f4f0] border border-[#e6e4de] px-2.5 py-1 font-mono text-[11px] text-[#3f3f46]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="v3-btn v3-btn-primary v3-roll-trigger group !py-2 !px-4"
            >
              <ExternalLink className="w-3.5 h-3.5 transition-transform duration-200 group-hover:scale-110" />
              <DropHoverText text="Live App" />
            </a>
          ) : null}
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="v3-btn v3-btn-ghost v3-roll-trigger group !py-2 !px-4"
          >
            <FolderGit2 className="w-3.5 h-3.5" />
            <DropHoverText text="Source" accentClassName="text-[#2563eb]" />
            <ArrowUpRight className="w-3 h-3 text-[#71717a] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563eb]" />
          </a>
          {stageMode !== 'demo' ? (
            <button
              type="button"
              onClick={() => onStageModeChange('demo')}
              className="v3-roll-trigger group inline-flex items-center gap-1 text-xs font-semibold text-[#2563eb] hover:text-[#1d4ed8] px-2 py-1.5"
            >
              <Terminal className="w-3.5 h-3.5 transition-transform duration-200 group-hover:scale-110" />
              <DropHoverText text="Interactive Panel" accentClassName="text-[#1d4ed8]" />
            </button>
          ) : null}
        </div>
      </div>
    </div>
  )
}

interface HorizontalSlideProps {
  project: V3Project
  index: number
  total: number
  isActive: boolean
  cardWidth: number
  smoothProgress: MotionValue<number>
  stageMode: StageMode
  onStageModeChange: (mode: StageMode) => void
  activeFlowStep: number
  onFlowStepChange: (step: number) => void
  onExpandLightbox: (project: V3Project) => void
  onSelectCard: (index: number) => void
}

function HorizontalProjectSlide({
  project,
  index,
  total,
  isActive,
  cardWidth,
  smoothProgress,
  stageMode,
  onStageModeChange,
  activeFlowStep,
  onFlowStepChange,
  onExpandLightbox,
  onSelectCard,
}: HorizontalSlideProps) {
  const step = 1 / Math.max(total - 1, 1)
  const center = index * step

  // Smooth fade-in, focus scale, and gentle vertical lift as each card enters & exits center
  const opacity = useTransform(
    smoothProgress,
    [center - step, center - step * 0.48, center, center + step * 0.48, center + step],
    [0.24, 0.72, 1, 0.72, 0.24]
  )
  const scale = useTransform(
    smoothProgress,
    [center - step, center, center + step],
    [0.92, 1, 0.92]
  )
  const y = useTransform(
    smoothProgress,
    [center - step, center, center + step],
    [14, 0, 14]
  )

  return (
    <motion.article
      style={{ width: cardWidth, opacity, scale, y }}
      onClick={() => {
        if (!isActive) onSelectCard(index)
      }}
      className={`shrink-0 v3-card p-5 xl:p-7 transition-[border-color,box-shadow] duration-200 ${
        isActive
          ? 'border-[#d4d1c9] shadow-[0_2px_8px_rgba(17,17,19,0.04),0_22px_50px_-20px_rgba(17,17,19,0.14)]'
          : 'cursor-pointer border-[#e9e7e1]'
      }`}
    >
      <div className={isActive ? '' : 'pointer-events-none select-none'}>
        <ProjectCardContent
          project={project}
          stageMode={stageMode}
          onStageModeChange={onStageModeChange}
          activeFlowStep={activeFlowStep}
          onFlowStepChange={onFlowStepChange}
          onExpandLightbox={onExpandLightbox}
          segLayoutId={`v3-stage-seg-${project.slug}`}
          compact
        />
      </div>
    </motion.article>
  )
}

export default function V3Work() {
  const projects = v3Data.projects
  const prefersReducedMotion = useReducedMotion()

  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [stageModes, setStageModes] = useState<Record<string, StageMode>>({})
  const [flowSteps, setFlowSteps] = useState<Record<string, number>>({})
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [lightboxProject, setLightboxProject] = useState<V3Project | null>(null)
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  )
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined'
      ? document.documentElement.clientWidth || window.innerWidth
      : 1200
  )

  const runwayRef = useRef<HTMLDivElement>(null)
  const desktopDropdownRef = useRef<HTMLDivElement>(null)
  const mobileDropdownRef = useRef<HTMLDivElement>(null)

  const useHorizontalRunway = isDesktop && !prefersReducedMotion

  // Responsive viewport measurement for mathematically exact horizontal slide centering
  useEffect(() => {
    const updateMetrics = () => {
      const w = document.documentElement.clientWidth || window.innerWidth
      setViewportWidth(w)
      setIsDesktop(w >= 1024)
    }
    updateMetrics()
    window.addEventListener('resize', updateMetrics, { passive: true })
    return () => window.removeEventListener('resize', updateMetrics)
  }, [])

  // Sticky horizontal scroll-through progress (0 at Card 01 -> 1 at Card 06, then releases back to vertical scroll)
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.35,
  })

  const cardWidth = Math.max(760, Math.min(1152, viewportWidth - 72))
  const slideGap = 36
  const sidePad = Math.max(24, (viewportWidth - cardWidth) / 2)
  const maxTranslate = (projects.length - 1) * (cardWidth + slideGap)

  const trackX = useTransform(smoothProgress, [0, 1], [0, -maxTranslate])

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!useHorizontalRunway) return
    const nextIdx = Math.max(0, Math.min(projects.length - 1, Math.round(latest * (projects.length - 1))))
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx))
  })

  // Outside click + Escape handler
  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      const target = e.target as Node
      const insideDesktop = desktopDropdownRef.current?.contains(target)
      const insideMobile = mobileDropdownRef.current?.contains(target)
      if (!insideDesktop && !insideMobile) {
        setDropdownOpen(false)
      }
    }
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false)
        setLightboxProject(null)
      }
    }
    document.addEventListener('mousedown', onOutside)
    document.addEventListener('keydown', onEsc)
    return () => {
      document.removeEventListener('mousedown', onOutside)
      document.removeEventListener('keydown', onEsc)
    }
  }, [])

  const active = projects[activeIndex]

  const getStageMode = (slug: string): StageMode => stageModes[slug] ?? 'preview'
  const setStageModeFor = (slug: string, mode: StageMode) => {
    setStageModes((prev) => ({ ...prev, [slug]: mode }))
  }

  const getFlowStep = (slug: string): number => flowSteps[slug] ?? 0
  const setFlowStepFor = (slug: string, step: number) => {
    setFlowSteps((prev) => ({ ...prev, [slug]: step }))
  }

  const selectProject = (idx: number) => {
    const clamped = Math.max(0, Math.min(projects.length - 1, idx))
    setDropdownOpen(false)

    if (useHorizontalRunway && runwayRef.current) {
      const rect = runwayRef.current.getBoundingClientRect()
      const runwayTop = window.scrollY + rect.top
      const maxScrollTravel = Math.max(1, runwayRef.current.offsetHeight - window.innerHeight)
      const targetY = runwayTop + (clamped / Math.max(projects.length - 1, 1)) * maxScrollTravel
      window.scrollTo({ top: targetY, behavior: 'smooth' })
      setActiveIndex(clamped)
      return
    }

    setDirection(clamped >= activeIndex ? 1 : -1)
    setActiveIndex(clamped)
  }

  const stepProject = (delta: number) => {
    const next = (activeIndex + delta + projects.length) % projects.length
    selectProject(next)
  }

  const renderDropdown = (refObj: React.RefObject<HTMLDivElement>) => (
    <div ref={refObj} className="relative flex-1 sm:min-w-[300px]">
      <button
        type="button"
        onClick={() => setDropdownOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={dropdownOpen}
        className="w-full flex items-center justify-between gap-4 px-4 py-2.5 rounded-2xl bg-white border border-[#dfddd6] hover:border-[#b5b2a8] shadow-xs active:scale-[0.99] transition-[transform,border-color] duration-150 text-left"
      >
        <div className="min-w-0">
          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717a]">
            Project {active.num} of 0{projects.length}
          </div>
          <div className="font-sans font-semibold text-sm tracking-[-0.015em] text-[#111113] truncate mt-0.5">
            {active.title} — {active.category}
          </div>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-[#52525b] shrink-0 transition-transform duration-200 ${
            dropdownOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {dropdownOpen ? (
          <motion.div
            role="listbox"
            aria-label="Choose a project"
            initial={{ opacity: 0, scale: 0.96, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -6 }}
            transition={{ duration: 0.17, ease: EASE_OUT }}
            className="v3-popover absolute left-0 right-0 mt-2 p-2 z-50 max-h-[340px] overflow-y-auto"
          >
            {projects.map((proj, idx) => {
              const isSelected = idx === activeIndex
              return (
                <button
                  key={proj.slug}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => selectProject(idx)}
                  className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors duration-150 ${
                    isSelected
                      ? 'bg-[#111113] text-white'
                      : 'text-[#27272a] hover:bg-[#f4f3ef]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="font-sans font-semibold text-sm tracking-[-0.015em] truncate">
                      <span className="font-mono text-xs opacity-60 mr-2">{proj.num}</span>
                      {proj.title}
                    </div>
                    <div
                      className={`font-mono text-[10px] uppercase tracking-wider truncate mt-0.5 ${
                        isSelected ? 'text-zinc-300' : 'text-[#71717a]'
                      }`}
                    >
                      {proj.category} · {proj.status}
                    </div>
                  </div>
                  {isSelected ? <Check className="w-4 h-4 shrink-0" /> : null}
                </button>
              )
            })}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )

  return (
    <section id="v3-work" className="relative z-10 scroll-mt-16">
      {/* ==================== DESKTOP: STICKY HORIZONTAL SCROLL-THROUGH RUNWAY ==================== */}
      <div
        ref={runwayRef}
        className={useHorizontalRunway ? 'relative' : 'hidden'}
        style={useHorizontalRunway ? { height: `${projects.length * 82}vh` } : undefined}
      >
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-x-clip pt-16 pb-5">
          {/* Header + Dropdown + Flying Pill Strip */}
          <div className="max-w-6xl mx-auto w-full px-5 sm:px-8 shrink-0">
            <div className="flex items-end justify-between gap-6 mb-4">
              <div>
                <span className="v3-eyebrow mb-2">
                  <span className="v3-eyebrow-dot" />
                  Selected Works · 2023 — {CURRENT_YEAR}
                </span>
                <div className="flex items-baseline gap-4">
                  <h2 className="font-display text-3xl xl:text-4xl font-bold tracking-[-0.03em] text-[#111113]">
                    <DropRevealMask delayIndex={0}>Shipped Systems</DropRevealMask>
                  </h2>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#71717a]">
                    {activeIndex < projects.length - 1 ? (
                      <>
                        <span>Scroll to glide right</span>
                        <ArrowRight className="w-3 h-3 text-[#2563eb]" />
                      </>
                    ) : (
                      <>
                        <span>Final project · keep scrolling</span>
                        <ArrowDown className="w-3 h-3 text-emerald-600" />
                      </>
                    )}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {renderDropdown(desktopDropdownRef)}
                <button
                  type="button"
                  onClick={() => stepProject(-1)}
                  aria-label="Previous project"
                  className="v3-btn v3-btn-ghost !rounded-xl !px-3 !py-3"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepProject(1)}
                  aria-label="Next project"
                  className="v3-btn v3-btn-ghost !rounded-xl !px-3 !py-3"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Flying Pill Strip + Continuous Horizontal Progress Track */}
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
                {projects.map((proj, idx) => {
                  const isSelected = idx === activeIndex
                  return (
                    <button
                      key={proj.slug}
                      type="button"
                      onClick={() => selectProject(idx)}
                      className="relative shrink-0 px-3 py-1.5 rounded-full text-xs font-medium text-[#52525b] hover:text-[#111113] transition-colors active:scale-95"
                    >
                      {isSelected ? (
                        <motion.span
                          layoutId="v3-work-pill-desktop"
                          transition={SPRING_SNAPPY}
                          className="absolute inset-0 rounded-full bg-[#111113] shadow-sm"
                        />
                      ) : null}
                      <span
                        className={`relative z-10 inline-flex items-center gap-1.5 ${
                          isSelected ? 'text-white' : ''
                        }`}
                      >
                        <span className="font-mono text-[10px] opacity-70">{proj.num}</span>
                        <span>{proj.title}</span>
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="w-28 h-1 rounded-full bg-[#e6e4de] overflow-hidden">
                  <motion.div
                    style={{ scaleX: smoothProgress, transformOrigin: 'left center' }}
                    className="h-full w-full bg-[#111113] rounded-full"
                  />
                </div>
                <span className="font-mono text-[11px] tabular-nums text-[#52525b] font-medium">
                  {active.num} / 0{projects.length}
                </span>
              </div>
            </div>
          </div>

          {/* Horizontal Gliding Track of All 6 Projects */}
          <div className="w-full overflow-x-clip py-2">
            <motion.div
              style={{
                x: trackX,
                paddingLeft: sidePad,
                paddingRight: sidePad,
                gap: slideGap,
              }}
              className="flex items-center will-change-transform"
            >
              {projects.map((proj, idx) => (
                <HorizontalProjectSlide
                  key={proj.slug}
                  project={proj}
                  index={idx}
                  total={projects.length}
                  isActive={idx === activeIndex}
                  cardWidth={cardWidth}
                  smoothProgress={smoothProgress}
                  stageMode={getStageMode(proj.slug)}
                  onStageModeChange={(mode) => setStageModeFor(proj.slug, mode)}
                  activeFlowStep={getFlowStep(proj.slug)}
                  onFlowStepChange={(step) => setFlowStepFor(proj.slug, step)}
                  onExpandLightbox={setLightboxProject}
                  onSelectCard={selectProject}
                />
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* ==================== MOBILE / REDUCED-MOTION: CLEAN DROPDOWN & SLIDE STAGE ==================== */}
      {!useHorizontalRunway ? (
        <div className="py-24 sm:py-28 px-5 sm:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7">
              <div>
                <span className="v3-eyebrow mb-3">
                  <span className="v3-eyebrow-dot" />
                  Selected Works · 2023 — {CURRENT_YEAR}
                </span>
                <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111113]">
                  Shipped Systems
                </h2>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
                {renderDropdown(mobileDropdownRef)}
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => stepProject(-1)}
                    aria-label="Previous project"
                    className="v3-btn v3-btn-ghost !rounded-xl !px-3.5 !py-3"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepProject(1)}
                    aria-label="Next project"
                    className="v3-btn v3-btn-ghost !rounded-xl !px-3.5 !py-3"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-5 no-scrollbar">
              {projects.map((proj, idx) => {
                const isSelected = idx === activeIndex
                return (
                  <button
                    key={proj.slug}
                    type="button"
                    onClick={() => selectProject(idx)}
                    className="relative shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium text-[#52525b] hover:text-[#111113] transition-colors active:scale-95"
                  >
                    {isSelected ? (
                      <motion.span
                        layoutId="v3-work-pill-mobile"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded-full bg-[#111113] shadow-sm"
                      />
                    ) : null}
                    <span
                      className={`relative z-10 inline-flex items-center gap-1.5 ${
                        isSelected ? 'text-white' : ''
                      }`}
                    >
                      <span className="font-mono text-[10px] opacity-70">{proj.num}</span>
                      <span>{proj.title}</span>
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="v3-card p-5 sm:p-8 overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.article
                  key={active.slug}
                  initial={{ opacity: 0, x: direction * 26, scale: 0.988 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: direction * -26, scale: 0.988 }}
                  transition={{ duration: 0.24, ease: EASE_OUT }}
                >
                  <ProjectCardContent
                    project={active}
                    stageMode={getStageMode(active.slug)}
                    onStageModeChange={(mode) => setStageModeFor(active.slug, mode)}
                    activeFlowStep={getFlowStep(active.slug)}
                    onFlowStepChange={(step) => setFlowStepFor(active.slug, step)}
                    onExpandLightbox={setLightboxProject}
                    segLayoutId="v3-stage-seg-mobile"
                  />
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </div>
      ) : null}

      {/* Centered Modal Lightbox (Modals keep transform-origin: center per emil-design-eng) */}
      <AnimatePresence>
        {lightboxProject ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxProject(null)}
            className="fixed inset-0 z-50 bg-[#111113]/55 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full rounded-2xl overflow-hidden bg-white border border-[#e3e1da] shadow-2xl"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#ecebe6] bg-[#faf9f6]">
                <div className="font-sans font-semibold text-sm text-[#111113]">
                  {lightboxProject.num} · {lightboxProject.title} — {lightboxProject.tagline}
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxProject(null)}
                  className="w-8 h-8 rounded-full border border-[#dfddd6] bg-white flex items-center justify-center text-[#111113] hover:bg-[#f4f3ef] active:scale-95 transition-[transform,background-color]"
                  aria-label="Close expanded preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="aspect-video w-full bg-[#faf9f6]">
                <img
                  src={lightboxProject.image}
                  width={1344}
                  height={756}
                  alt={`${lightboxProject.title} high-resolution light preview`}
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  )
}
