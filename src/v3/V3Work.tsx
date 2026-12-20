import { useState } from 'react'

import V3ProjectVisual from './V3ProjectVisual'
import { CURRENT_YEAR, v3Data, type V3ProjectCategory } from './v3Data'

const CATEGORIES: V3ProjectCategory[] = ['All', 'Full-Stack', 'DevTools', 'AI & Agents', 'Gaming']

export default function V3Work() {
  const [selected, setSelected] = useState<V3ProjectCategory>('All')

  const filtered =
    selected === 'All'
      ? v3Data.projects
      : v3Data.projects.filter((project) => project.category === selected)

  return (
    <section id="v3-work" className="relative z-10 py-28 sm:py-36 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 v3-reveal">
          <div>
            <span className="v3-kicker mb-5">02 · Selected Shipped Work</span>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white">
              Built &amp; Shipped
              <span className="text-slate-600 font-normal"> ({filtered.length})</span>
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-slate-500">
              [ 2023 — {CURRENT_YEAR} ]
            </span>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected === cat}
                  onClick={() => setSelected(cat)}
                  className={`v3-chip ${selected === cat ? 'active' : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-10">
          {filtered.map((project, idx) => {
            const reverse = idx % 2 === 1
            return (
              <article
                key={project.slug}
                className="v3-card p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
              >
                {/* Project Info */}
                <div className={`lg:col-span-6 space-y-5 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs text-slate-500">{project.num}</span>
                    <span className="h-[1px] w-7 bg-white/15" />
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em]"
                      style={{
                        borderColor: `${project.accent}55`,
                        backgroundColor: `${project.accent}18`,
                        color: project.accent,
                      }}
                    >
                      {project.status}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                      {project.category}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                      {project.title}
                    </h3>
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-slate-400 mt-1.5">
                      {project.tagline}
                    </p>
                  </div>

                  <p className="text-slate-300/85 text-sm sm:text-base leading-relaxed font-light">
                    {project.desc}
                  </p>

                  {/* Highlights */}
                  <ul className="flex flex-wrap gap-2">
                    {project.highlights.map((h) => (
                      <li
                        key={h}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        ✓ {h}
                      </li>
                    ))}
                  </ul>

                  {/* Stack */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500 border border-white/10 rounded-full px-2.5 py-0.5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Direct Action Links */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="v3-btn v3-btn-primary !py-2.5 !px-5 !text-[11px]"
                      >
                        Live App ↗
                      </a>
                    ) : null}
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="v3-btn v3-btn-ghost !py-2.5 !px-5 !text-[11px]"
                    >
                      View Code ↗
                    </a>
                  </div>
                </div>

                {/* Bespoke UI Preview Frame */}
                <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div
                    className="h-[290px] sm:h-[310px] rounded-2xl border border-white/10 overflow-hidden shadow-2xl"
                    style={{
                      boxShadow: `0 24px 60px -24px ${project.accent}33`,
                    }}
                  >
                    <V3ProjectVisual kind={project.previewKind} accent={project.accent} />
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-14 flex justify-center v3-reveal">
          <a
            href="https://github.com/ArthOfficial?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="v3-btn v3-btn-ghost !px-7 !py-3.5"
          >
            Browse All 35+ Repositories on GitHub ↗
          </a>
        </div>
      </div>
    </section>
  )
}
