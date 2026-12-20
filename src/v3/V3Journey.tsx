import { v3Data } from './v3Data'

export default function V3Journey() {
  return (
    <section id="v3-journey" className="relative z-10 py-32 px-6 md:px-12 bg-[#030303]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left: Clean Editorial Timeline */}
          <div className="lg:col-span-7 v3-reveal">
            <span className="v3-kicker mb-5">Story</span>
            <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-white mb-14">
              How It Evolved
            </h2>

            <div className="border-l border-white/15 pl-8 space-y-12">
              {v3Data.timeline.map((item, idx) => (
                <div key={item.year} className="relative">
                  <span
                    className="absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full"
                    style={{
                      background: idx === v3Data.timeline.length - 1 ? '#8B5CF6' : '#ffffff',
                    }}
                  />
                  <div className="font-mono text-xs uppercase tracking-[0.22em] text-white/40 mb-2">
                    {item.year} — {item.phase}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-white/55 text-base leading-relaxed font-light max-w-xl">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Currently Building + Credential + Philosophy */}
          <div className="lg:col-span-5 space-y-8 v3-reveal">
            <div className="v3-panel p-7">
              <div className="font-mono text-xs uppercase tracking-[0.24em] text-white/40 mb-6">
                Currently Building
              </div>

              <div className="divide-y divide-white/10">
                {v3Data.currentlyBuilding.map((item) => (
                  <div key={item.name} className="py-4 first:pt-0 last:pb-0 flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.dot }} />
                        <span className="font-display font-semibold text-white">{item.name}</span>
                      </div>
                      <p className="text-xs text-white/50 mt-1 leading-relaxed">{item.detail}</p>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-white/55 shrink-0">
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="v3-panel p-7">
              <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/40 mb-2">
                Verified Credential
              </div>
              <h3 className="font-display text-xl font-bold text-white">
                {v3Data.credential.title}
              </h3>
              <p className="text-sm text-white/55 mt-1">
                {v3Data.credential.issuer} · {v3Data.credential.dates}
              </p>
              <div className="mt-4 pt-3 border-t border-white/10 font-mono text-[11px] text-white/40">
                ID: <span className="text-white/75">{v3Data.credential.id}</span>
              </div>
            </div>

            <blockquote className="border-l-2 border-[#6D28D9] pl-6 py-2">
              <p className="font-display text-xl sm:text-2xl font-medium leading-snug text-white/90">
                &ldquo;{v3Data.philosophy.quote}&rdquo;
              </p>
              <footer className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-white/40">
                — {v3Data.philosophy.author}
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}
