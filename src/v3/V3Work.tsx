import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowDown,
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
import { CURRENT_YEAR, v3Data } from './v3Data'
import { EASE_OUT, SPRING_SNAPPY, dropInProps, waveDelay } from './v3Motion'

type StageMode = 'preview' | 'demo' | 'flow'

export default function V3Work() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [stageMode, setStageMode] = useState<StageMode>('preview')
  const [activeFlowStep, setActiveFlowStep] = useState(0)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const projects = v3Data.projects
  const active = projects[activeIndex]

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false)
        setLightboxOpen(false)
      }
    }
    document.addEventListener('mousedown', onOutside)
    document.addEventListener('keydown', onEsc)
    return () => {
      document.removeEventListener('mousedown', onOutside)
      document.removeEventListener('keydown', onEsc)
    }
  }, [])

  const selectProject = (idx: number) => {
    setActiveIndex(idx)
    setActiveFlowStep(0)
    setDropdownOpen(false)
  }

  const stepProject = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + projects.length) % projects.length)
    setActiveFlowStep(0)
  }

  return (
    <section id="v3-work" className="relative z-10 scroll-mt-20 py-24 sm:py-32 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Top-to-Bottom Header + Origin-Aware Dropdown Selector */}
        <motion.div
          {...dropInProps(0, 16, 0.44)}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-8"
        >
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
            {/* Project Dropdown (zero endless scrolling) */}
            <div ref={dropdownRef} className="relative flex-1 sm:min-w-[310px]">
              <button
                type="button"
                onClick={() => setDropdownOpen((v) => !v)}
                aria-haspopup="listbox"
                aria-expanded={dropdownOpen}
                className="w-full flex items-center justify-between gap-4 px-4 py-3 rounded-2xl bg-white border border-[#dfddd6] hover:border-[#b5b2a8] shadow-sm active:scale-[0.99] transition-[transform,border-color] duration-150 text-left"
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
                    className="v3-popover absolute left-0 right-0 mt-2 p-2 z-40 max-h-[340px] overflow-y-auto"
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
        </motion.div>

        {/* Flying Pill Strip (shared layoutId spring animation) */}
        <motion.div
          {...dropInProps(1, 12, 0.38)}
          className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-6 no-scrollbar"
        >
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
                    layoutId="v3-work-pill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-full bg-[#111113] shadow-sm"
                  />
                ) : null}
                <span className={`relative z-10 inline-flex items-center gap-1.5 ${isSelected ? 'text-white' : ''}`}>
                  <span className="font-mono text-[10px] opacity-70">{proj.num}</span>
                  <span>{proj.title}</span>
                </span>
              </button>
            )
          })}
        </motion.div>

        {/* Top-to-Bottom Cascading Single-Project Stage */}
        <motion.div
          {...dropInProps(2, 18, 0.46)}
          className="v3-card p-5 sm:p-8 lg:p-9 overflow-hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={active.slug}
              initial={{ opacity: 0, y: -20, scale: 0.988, filter: 'blur(3px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: 14, scale: 0.99, filter: 'blur(2px)' }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
            >
              {/* Left: Crisp Light Window Frame (Exact 16:9 Fit + Interactive Panel + System Flow) */}
              <div className="lg:col-span-7 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  {/* Morphing 3-Mode Segmented Switch */}
                  <div
                    className="inline-flex p-1 rounded-full bg-[#f3f2ee] border border-[#e5e4de]"
                    role="tablist"
                    aria-label="Project view mode"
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
                          onClick={() => setStageMode(id)}
                          className="relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-[#52525b] hover:text-[#111113] transition-colors active:scale-95"
                        >
                          {isOn ? (
                            <motion.span
                              layoutId="v3-stage-seg"
                              transition={SPRING_SNAPPY}
                              className="absolute inset-0 rounded-full bg-white shadow-sm border border-[#e3e1da]"
                            />
                          ) : null}
                          <span className={`relative z-10 inline-flex items-center gap-1.5 ${isOn ? 'text-[#111113]' : ''}`}>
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
                      onClick={() => setLightboxOpen(true)}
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

                {/* Crisp Studio Browser Window Chrome */}
                <div className="rounded-2xl overflow-hidden border border-[#e3e1da] bg-white shadow-[0_12px_30px_-16px_rgba(17,17,19,0.12)]">
                  {/* Top Window Header */}
                  <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 bg-[#f7f6f2] border-b border-[#e8e6e0]">
                    <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#dfddd6]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#dfddd6]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#dfddd6]" />
                    </div>
                    <div className="flex-1 min-w-0 flex justify-center">
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-white border border-[#e6e4de] px-2.5 py-0.5 font-mono text-[10px] text-[#52525b] truncate max-w-full">
                        <span
                          className="h-1.5 w-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: active.accent }}
                        />
                        <span className="truncate">{active.windowLabel}</span>
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-[#a1a1aa] shrink-0 hidden sm:inline">
                      16:9
                    </span>
                  </div>

                  {/* Exact 16:9 Aspect Ratio Viewport (fits 1344x756 perfectly; comfortable height for mobile sandboxes) */}
                  <div
                    className={`relative w-full bg-[#faf9f6] overflow-hidden ${
                      stageMode === 'preview' ? 'aspect-video' : 'min-h-[340px] sm:min-h-0 sm:aspect-video'
                    }`}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {stageMode === 'preview' ? (
                        <motion.button
                          key={`img-${active.slug}`}
                          type="button"
                          onClick={() => setLightboxOpen(true)}
                          initial={{ opacity: 0, y: -12, scale: 0.99 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.99 }}
                          transition={{ duration: 0.22, ease: EASE_OUT }}
                          className="block h-full w-full group"
                          aria-label={`Expand ${active.title} 16:9 light preview`}
                        >
                          <img
                            src={active.image}
                            width={1344}
                            height={756}
                            alt={`${active.title} light-theme studio showcase`}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                          />
                        </motion.button>
                      ) : stageMode === 'demo' ? (
                        <motion.div
                          key={`demo-${active.slug}`}
                          initial={{ opacity: 0, y: -12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.22, ease: EASE_OUT }}
                          className="h-full w-full overflow-y-auto"
                        >
                          <V3InteractiveDemo kind={active.previewKind} />
                        </motion.div>
                      ) : (
                        <motion.div
                          key={`flow-${active.slug}`}
                          initial={{ opacity: 0, y: -12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.22, ease: EASE_OUT }}
                          className="h-full w-full bg-white p-4 sm:p-5 overflow-y-auto flex flex-col justify-center"
                        >
                          <div className="space-y-2">
                            {active.architecture.map((node, idx) => {
                              const isActiveNode = activeFlowStep === idx
                              return (
                                <motion.div
                                  key={node.num}
                                  initial={{ opacity: 0, y: -10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ duration: 0.24, delay: waveDelay(idx), ease: EASE_OUT }}
                                >
                                  <button
                                    type="button"
                                    onClick={() => setActiveFlowStep(idx)}
                                    className={`w-full text-left rounded-xl border px-3.5 py-2.5 transition-[background-color,border-color] duration-150 ${
                                      isActiveNode
                                        ? 'bg-[#faf9f6] border-[#111113] shadow-xs'
                                        : 'bg-white border-[#e8e6e0] hover:border-[#cfcdc4]'
                                    }`}
                                  >
                                    <div className="flex items-center justify-between gap-2">
                                      <span className="inline-flex items-center gap-2 font-display font-semibold text-xs sm:text-sm text-[#111113]">
                                        <span
                                          className="font-mono text-[10px] px-1.5 py-0.5 rounded-md font-bold"
                                          style={{
                                            backgroundColor: `${active.accent}16`,
                                            color: active.accent,
                                          }}
                                        >
                                          {node.num}
                                        </span>
                                        {node.layer}
                                      </span>
                                      {idx < active.architecture.length - 1 ? (
                                        <ArrowDown className="w-3 h-3 text-[#a1a1aa]" />
                                      ) : (
                                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                                      )}
                                    </div>
                                    <p className="text-[11px] sm:text-xs text-[#52525b] mt-1 pl-7">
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
              <div className="lg:col-span-5 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-[#71717a]">{active.num}</span>
                  <span className="rounded-full bg-[#f3f2ee] border border-[#e4e2dc] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#27272a]">
                    {active.status}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                    {active.category}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111113]">
                    {active.title}
                  </h3>
                  <p className="text-sm font-medium mt-1" style={{ color: active.accent }}>
                    {active.tagline}
                  </p>
                </div>

                <p className="text-sm sm:text-[15px] text-[#52525b] leading-relaxed">
                  {active.desc}
                </p>

                <ul className="space-y-2 border-t border-[#ecebe6] pt-4">
                  {active.highlights.map((h) => (
                    <li key={h} className="text-xs sm:text-[13px] text-[#27272a] flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {active.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-[#f5f4f0] border border-[#e6e4de] px-2.5 py-1 font-mono text-[11px] text-[#3f3f46]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  {active.liveUrl ? (
                    <a
                      href={active.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="v3-btn v3-btn-primary !py-2.5 !px-4"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live App</span>
                    </a>
                  ) : null}
                  <a
                    href={active.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="v3-btn v3-btn-ghost !py-2.5 !px-4"
                  >
                    <FolderGit2 className="w-3.5 h-3.5" />
                    <span>Source</span>
                    <ArrowUpRight className="w-3 h-3 text-[#71717a]" />
                  </a>
                  {stageMode !== 'demo' ? (
                    <button
                      type="button"
                      onClick={() => setStageMode('demo')}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563eb] hover:text-[#1d4ed8] px-2 py-1.5"
                    >
                      <Terminal className="w-3.5 h-3.5" />
                      <span>Interactive Panel</span>
                    </button>
                  ) : null}
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Centered Modal Lightbox (Modals keep transform-origin: center per emil-design-eng) */}
      <AnimatePresence>
        {lightboxOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxOpen(false)}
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
                <div className="font-display font-semibold text-sm text-[#111113]">
                  {active.num} · {active.title} — {active.tagline}
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  className="w-8 h-8 rounded-full border border-[#dfddd6] bg-white flex items-center justify-center text-[#111113] hover:bg-[#f4f3ef] active:scale-95 transition-[transform,background-color]"
                  aria-label="Close expanded preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="aspect-video w-full bg-[#faf9f6]">
                <img
                  src={active.image}
                  width={1344}
                  height={756}
                  alt={`${active.title} high-resolution light preview`}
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
