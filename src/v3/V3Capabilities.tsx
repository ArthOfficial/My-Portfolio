import { v3Data } from './v3Data'

export default function V3Capabilities() {
  const row1 = [...v3Data.marquee.row1, ...v3Data.marquee.row1]
  const row2 = [...v3Data.marquee.row2, ...v3Data.marquee.row2]

  return (
    <section id="v3-capabilities" className="relative z-10 py-28 sm:py-36 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="v3-reveal mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="v3-kicker mb-5">03 · Capabilities &amp; Stack</span>
            <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-white">
              What I Engineer
            </h2>
          </div>
          <p className="text-slate-400 max-w-md text-sm sm:text-base font-light">
            From pixel-level motion craft to PostgreSQL row-level security, multi-agent AI loops, and edge hardware.
          </p>
        </div>

        {/* 6-Card Bento Capabilities */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-20 v3-reveal">
          {v3Data.capabilities.map((cap) => (
            <div key={cap.num} className="v3-card p-7 flex flex-col justify-between min-h-[220px]">
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-slate-500">{cap.num}</span>
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: cap.accent, boxShadow: `0 0 12px ${cap.accent}` }}
                />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white mb-2.5">{cap.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed font-light">{cap.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Categorized Production Stack Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-20 v3-reveal">
          {v3Data.stackGroups.map((group) => (
            <div key={group.title} className="v3-card p-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-300 mb-4">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Smooth Dual-Row Tech Marquee */}
      <div className="v3-marquee-wrap overflow-hidden border-y border-white/10 py-6 space-y-4 select-none">
        <div className="v3-marquee-track-l">
          {row1.map((item, idx) => (
            <span
              key={`r1-${idx}`}
              className="mx-6 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white/15 hover:text-emerald-300/70 transition-colors"
            >
              {item} <span className="text-emerald-400/30 mx-3">·</span>
            </span>
          ))}
        </div>
        <div className="v3-marquee-track-r">
          {row2.map((item, idx) => (
            <span
              key={`r2-${idx}`}
              className="mx-6 font-display text-2xl sm:text-4xl font-semibold tracking-tight text-slate-500/35 hover:text-cyan-300/70 transition-colors"
            >
              {item} <span className="text-cyan-400/30 mx-3">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
