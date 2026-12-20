import { useEffect, useRef, useState } from 'react'

import V3InteractiveDemo from './V3InteractiveDemo'
import { CURRENT_YEAR, v3Data } from './v3Data'

export default function V3Work() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [stageMode, setStageMode] = useState<'preview' | 'demo'>('preview')
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [allListOpen, setAllListOpen] = useState(false)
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
      if (e.key === 'Escape') setDropdownOpen(false)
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
    setDropdownOpen(false)
  }

  const stepProject = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + projects.length) % projects.length)
  }

  return (
    <section id="v3-work" className="relative z-10 py-32 md:py-40 px-6 md:px-12 bg-[#030303]">
      <div className="max-w-7xl mx-auto">
        {/* Top Editorial Heading + Compact Project Dropdown */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-14 v3-reveal">
          <div>
            <span className="v3-kicker mb-6">Selected Works · 2023 — {CURRENT_YEAR}</span>
            <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold uppercase tracking-tighter leading-[0.9] text-white">
              Selected
              <br />
              <span className="text-stroke text-white/10">Works</span>
            </h2>
          </div>

          {/* Project Dropdown Selector + Prev/Next (No endless scrolling!) */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <div ref={dropdownRef} className="relative flex-1 sm:min-w-[310px]">
              <button
                type="button"
                onClick={() => setDropdownOpen((v) => !v)}
                aria-haspopup="listbox"
                aria-expanded={dropdownOpen}
                className="w-full flex items-center justify-between gap-4 px-5 py-3.5 rounded-xl bg-[#0c0c0d] border border-white/15 hover:border-white/30 transition-colors text-left"
              >
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">
                    Select Project ({active.num} / 0{projects.length})
                  </div>
                  <div className="font-display font-semibold text-base text-white truncate mt-0.5">
                    {active.num} · {active.title}
                  </div>
                </div>
                <svg
                  className={`w-4 h-4 text-white/60 shrink-0 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {dropdownOpen ? (
                <div
                  role="listbox"
                  aria-label="Choose a project"
                  className="v3-dropdown-menu absolute left-0 right-0 mt-2 p-2 z-40 max-h-[340px] overflow-y-auto"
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
                        className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg text-left transition-colors ${
                          isSelected ? 'bg-white text-black' : 'text-white/75 hover:bg-white/[0.06] hover:text-white'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="font-display font-semibold text-sm truncate">
                            <span className="font-mono text-xs opacity-60 mr-2">{proj.num}</span>
                            {proj.title}
                          </div>
                          <div className={`font-mono text-[10px] uppercase tracking-wider truncate mt-0.5 ${isSelected ? 'text-black/60' : 'text-white/40'}`}>
                            {proj.category} · {proj.status}
                          </div>
                        </div>
                        {isSelected ? (
                          <span className="font-mono text-[10px] uppercase tracking-widest shrink-0">Active</span>
                        ) : null}
                      </button>
                    )
                  })}
                </div>
              ) : null}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => stepProject(-1)}
                aria-label="Previous project"
                className="v3-btn v3-btn-ghost !rounded-xl !px-4 !py-3.5"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => stepProject(1)}
                aria-label="Next project"
                className="v3-btn v3-btn-ghost !rounded-xl !px-4 !py-3.5"
              >
                →
              </button>
            </div>
          </div>
        </div>

        {/* Single Focused Project Showcase Stage (Real Image + Interactive Demo Toggle) */}
        <article className="v3-panel p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: 16:9 Stage (Visual Preview Image OR Interactive Demo Panel) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="v3-seg" role="tablist" aria-label="Stage view">
                <button
                  type="button"
                  role="tab"
                  aria-selected={stageMode === 'preview'}
                  onClick={() => setStageMode('preview')}
                  className={`v3-seg-btn ${stageMode === 'preview' ? 'active' : ''}`}
                >
                  Project Image
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={stageMode === 'demo'}
                  onClick={() => setStageMode('demo')}
                  className={`v3-seg-btn ${stageMode === 'demo' ? 'active' : ''}`}
                >
                  Interactive Demo
                </button>
              </div>

              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                {stageMode === 'preview' ? '16:9 Showcase Banner' : 'Live Interactive Sandbox'}
              </span>
            </div>

            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-white/10 bg-[#050506]">
              {stageMode === 'preview' ? (
                <img
                  key={active.image}
                  src={active.image}
                  alt={`${active.title} preview banner`}
                  className="h-full w-full object-cover"
                  loading="eager"
                />
              ) : (
                <V3InteractiveDemo key={active.slug} kind={active.previewKind} />
              )}
            </div>
          </div>

          {/* Right: Project Editorial Copy & Links */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
              <span className="text-white/45">{active.num}</span>
              <span className="h-[1px] w-8 bg-white/20" />
              <span className="text-white/70">{active.status}</span>
              <span className="text-white/20">·</span>
              <span className="text-white/45">{active.category}</span>
            </div>

            <div>
              <h3 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
                {active.title}
              </h3>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/45 mt-2">
                {active.tagline}
              </p>
            </div>

            <p className="text-white/65 text-base leading-relaxed font-light">
              {active.desc}
            </p>

            <ul className="space-y-2 border-t border-white/10 pt-5">
              {active.highlights.map((h) => (
                <li key={h} className="font-mono text-xs text-white/75 flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="font-mono text-[11px] uppercase tracking-wider text-white/40 pt-1">
              {active.stack.join(' / ')}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {active.liveUrl ? (
                <a
                  href={active.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="v3-btn v3-btn-primary !py-2.5 !px-5 !text-[11px]"
                >
                  Open Live App ↗
                </a>
              ) : null}
              <a
                href={active.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="v3-btn v3-btn-ghost !py-2.5 !px-5 !text-[11px]"
              >
                GitHub Source ↗
              </a>
              {stageMode === 'preview' ? (
                <button
                  type="button"
                  onClick={() => setStageMode('demo')}
                  className="font-mono text-[11px] uppercase tracking-widest text-[#8B5CF6] hover:text-white transition-colors ml-1"
                >
                  Try Demo →
                </button>
              ) : null}
            </div>
          </div>
        </article>

        {/* Compact Collapsible Index Dropdown (Optional quick jump across all 6 projects) */}
        <div className="mt-6 v3-panel overflow-hidden">
          <button
            type="button"
            onClick={() => setAllListOpen((v) => !v)}
            aria-expanded={allListOpen}
            className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-white/[0.02] transition-colors"
          >
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-white/60">
              All {projects.length} Featured Projects Index
            </span>
            <span className="font-mono text-xs text-white/45">
              {allListOpen ? 'Hide ▲' : 'Expand ▾'}
            </span>
          </button>

          {allListOpen ? (
            <div className="border-t border-white/10 divide-y divide-white/[0.06]">
              {projects.map((proj, idx) => (
                <button
                  key={proj.slug}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx)
                    setAllListOpen(false)
                  }}
                  className={`w-full px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-left transition-colors ${
                    idx === activeIndex ? 'bg-white/[0.06]' : 'hover:bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs text-white/35">{proj.num}</span>
                    <span className="font-display font-semibold text-base text-white">{proj.title}</span>
                    <span className="hidden md:inline text-sm text-white/45 font-light">— {proj.tagline}</span>
                  </div>
                  <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-wider text-white/45">
                    <span>{proj.category}</span>
                    <span className="text-white/75">{idx === activeIndex ? 'Viewing' : 'Open →'}</span>
                  </div>
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
