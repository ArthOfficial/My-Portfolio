import { v3Data } from './v3Data'

export default function V3Journey() {
  return (
    <section id="v3-journey" className="relative z-10 py-28 sm:py-36 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Left: Engineering Timeline */}
          <div className="lg:col-span-7 v3-reveal">
            <span className="v3-kicker mb-5">04 · Journey</span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white mb-12">
              How I Got Here
            </h2>

            <div className="space-y-6">
              {v3Data.timeline.map((item) => (
                <div key={item.year} className="v3-card p-6 sm:p-7 flex gap-5">
                  <div className="flex flex-col items-center pt-1">
                    <span
                      className="h-3 w-3 rounded-full shrink-0"
                      style={{ backgroundColor: item.accent, boxShadow: `0 0 14px ${item.accent}` }}
                    />
                    <span className="w-[1px] flex-1 bg-white/10 mt-3" />
                  </div>
                  <div className="space-y-2 pb-1">
                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em]">
                      <span className="text-white font-semibold">{item.year}</span>
                      <span className="text-white/20">·</span>
                      <span style={{ color: item.accent }}>{item.phase}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="text-slate-400 text-sm sm:text-base leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Currently Building + Credential + Philosophy */}
          <div className="lg:col-span-5 space-y-6 v3-reveal">
            {/* Currently Building */}
            <div className="v3-card p-6 sm:p-7">
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-300">
                  Currently Building
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
                  Live Focus
                </span>
              </div>

              <div className="space-y-4">
                {v3Data.currentlyBuilding.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-xl border border-white/10 bg-white/[0.025] p-4 flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span
                          className="h-2 w-2 rounded-full shrink-0"
                          style={{ backgroundColor: item.color, boxShadow: item.pulse ? `0 0 10px ${item.color}` : 'none' }}
                        />
                        <span className="font-display font-semibold text-white text-sm sm:text-base">
                          {item.name}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">{item.detail}</p>
                    </div>
                    <span
                      className="shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider"
                      style={{
                        borderColor: `${item.color}44`,
                        backgroundColor: `${item.color}14`,
                        color: item.color,
                      }}
                    >
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Hackathon Credential */}
            <div className="v3-card p-6 sm:p-7 border-emerald-400/20">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-amber-300 mb-2">
                Verified Credential
              </div>
              <h3 className="font-display text-xl font-bold text-white">
                {v3Data.credential.title}
              </h3>
              <p className="text-sm text-slate-400 mt-1">
                {v3Data.credential.issuer} · {v3Data.credential.dates}
              </p>
              <div className="mt-4 pt-3 border-t border-white/10 font-mono text-[11px] text-slate-500">
                ID: <span className="text-slate-300">{v3Data.credential.id}</span>
              </div>
            </div>

            {/* Philosophy Quote */}
            <blockquote className="v3-card p-6 sm:p-7 bg-gradient-to-br from-emerald-500/[0.07] to-transparent">
              <p className="font-display text-xl sm:text-2xl font-medium leading-snug text-white">
                &ldquo;{v3Data.philosophy.quote}&rdquo;
              </p>
              <footer className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
                — {v3Data.philosophy.author}
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}
