import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderGit2,
  Image as ImageIcon,
  Maximize2,
  Terminal,
  X,
} from 'lucide-react'

import V3InteractiveDemo from './V3InteractiveDemo'
import { CURRENT_YEAR, v3Data } from './v3Data'
import { EASE_OUT, SPRING_SNAPPY } from './v3Motion'

export default function V3Work() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [stageMode, setStageMode] = useState<'preview' | 'demo'>('preview')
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
    if (idx === activeIndex) {
      setDropdownOpen(false)
      return
    }
    setDirection(idx > activeIndex ? 1 : -1)
    setActiveIndex(idx)
    setDropdownOpen(false)
  }

  const stepProject = (delta: number) => {
    setDirection(delta)
    setActiveIndex((prev) => (prev + delta + projects.length) % projects.length)
  }

  return (
    <section id="v3-work" className="relative z-10 py-24 sm:py-32 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header + Origin-Aware Dropdown Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-8">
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
            <div ref={dropdownRef} className="relative flex-1 sm:min-w-[300px]">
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
                  <div className="font-display font-semibold text-sm text-[#111113] truncate mt-0.5">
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
                    initial={{ opacity: 0, scale: 0.96, y: -4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: -4 }}
                    transition={{ duration: 0.18, ease: EASE_OUT }}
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
                            <div className="font-display font-semibold text-sm truncate">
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
        </div>

        {/* Flying Pill Strip (shared layoutId spring animation) */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-6 no-scrollbar">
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
        </div>

        {/* Flying Single-Project Showcase Stage */}
        <div className="v3-card p-5 sm:p-8 lg:p-9 overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={active.slug}
              initial={{ opacity: 0, x: direction * 28, scale: 0.985, filter: 'blur(3px)' }}
              animate={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, x: direction * -28, scale: 0.985, filter: 'blur(3px)' }}
              transition={{ duration: 0.28, ease: EASE_OUT }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
            >
              {/* Left: Real 16:9 Project Image OR Interactive Live Demo */}
              <div className="lg:col-span-7 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  {/* Morphing Segmented Switch */}
                  <div
                    className="inline-flex p-1 rounded-full bg-[#f3f2ee] border border-[#e5e4de]"
                    role="tablist"
                    aria-label="Project view mode"
                  >
                    {(
                      [
                        { id: 'preview', label: 'Project Image', Icon: ImageIcon },
                        { id: 'demo', label: 'Interactive Demo', Icon: Terminal },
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
                          className="relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-[#52525b] hover:text-[#111113] transition-colors active:scale-95"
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
                      <span>Expand</span>
                    </button>
                  ) : (
                    <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-2.5 py-0.5">
                      Interactive Sandbox
                    </span>
                  )}
                </div>

                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#e5e4de] bg-[#f4f3ef] shadow-inner">
                  <AnimatePresence mode="wait" initial={false}>
                    {stageMode === 'preview' ? (
                      <motion.button
                        key={`img-${active.slug}`}
                        type="button"
                        onClick={() => setLightboxOpen(true)}
                        initial={{ opacity: 0, scale: 0.97, filter: 'blur(2px)' }}
                        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, scale: 0.97, filter: 'blur(2px)' }}
                        transition={{ duration: 0.22, ease: EASE_OUT }}
                        className="block h-full w-full group"
                        aria-label={`Expand ${active.title} banner`}
                      >
                        <img
                          src={active.image}
                          alt={`${active.title} showcase banner`}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </motion.button>
                    ) : (
                      <motion.div
                        key={`demo-${active.slug}`}
                        initial={{ opacity: 0, scale: 0.97, filter: 'blur(2px)' }}
                        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, scale: 0.97, filter: 'blur(2px)' }}
                        transition={{ duration: 0.22, ease: EASE_OUT }}
                        className="h-full w-full"
                      >
                        <V3InteractiveDemo kind={active.previewKind} />
                      </motion.div>
                    )}
                  </AnimatePresence>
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
                  <p className="text-sm font-medium text-[#2563eb] mt-1">{active.tagline}</p>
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
                  {stageMode === 'preview' ? (
                    <button
                      type="button"
                      onClick={() => setStageMode('demo')}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563eb] hover:text-[#1d4ed8] px-2 py-1.5"
                    >
                      <Terminal className="w-3.5 h-3.5" />
                      <span>Try Live Demo</span>
                    </button>
                  ) : null}
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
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
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.24, ease: EASE_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full rounded-2xl overflow-hidden bg-white shadow-2xl border border-white/20"
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close preview"
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/75 text-white flex items-center justify-center hover:bg-black active:scale-95 transition-transform"
              >
                <X className="w-4 h-4" />
              </button>
              <img
                src={active.image}
                alt={`${active.title} full showcase`}
                className="w-full h-auto block"
              />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  )
}
