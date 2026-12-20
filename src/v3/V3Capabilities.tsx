import { v3Data } from './v3Data'

export default function V3Capabilities() {
  const row1 = [...v3Data.marquee.row1, ...v3Data.marquee.row1]
  const row2 = [...v3Data.marquee.row2, ...v3Data.marquee.row2]

  return (
    <section id="v3-capabilities" className="relative z-10 py-32 px-6 md:px-12 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        <div className="v3-reveal mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="v3-kicker mb-5">Capabilities &amp; Stack</span>
            <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-white">
              What I Build
            </h2>
          </div>
          <p className="text-white/50 max-w-md text-sm sm:text-base font-light">
            Full-stack product engineering paired with clean interfaces, secure backends, and practical AI systems.
          </p>
        </div>

        {/* Clean hairline editorial grid (no SaaS glow boxes) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10 mb-20 v3-reveal">
          {v3Data.capabilities.map((cap) => (
            <div
              key={cap.num}
              className="p-8 border-r border-b border-white/10 hover:bg-white/[0.025] transition-colors flex flex-col justify-between min-h-[210px]"
            >
              <span className="font-mono text-xs text-white/30 mb-8 block">{cap.num}</span>
              <div>
                <h3 className="font-display text-xl font-bold text-white mb-2.5">{cap.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed font-light">{cap.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Minimal Stack Rows */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20 v3-reveal">
          {v3Data.stackGroups.map((group) => (
            <div key={group.title} className="border-t border-white/15 pt-5">
              <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-white/40 mb-4">
                {group.title}
              </h3>
              <ul className="space-y-2 font-mono text-sm text-white/80">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Dual-Row Marquee */}
      <div className="v3-marquee-wrap overflow-hidden border-y border-white/10 py-6 space-y-4 select-none">
        <div className="v3-marquee-track-l">
          {row1.map((item, idx) => (
            <span
              key={`r1-${idx}`}
              className="mx-6 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white/15 hover:text-white/75 transition-colors"
            >
              {item} <span className="text-[#6D28D9]/60 mx-3">·</span>
            </span>
          ))}
        </div>
        <div className="v3-marquee-track-r">
          {row2.map((item, idx) => (
            <span
              key={`r2-${idx}`}
              className="mx-6 font-display text-2xl sm:text-4xl font-semibold tracking-tight text-white/10 hover:text-white/60 transition-colors"
            >
              {item} <span className="text-white/15 mx-3">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
