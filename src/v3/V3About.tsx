import { v3Data } from './v3Data'

export default function V3About() {
  return (
    <section id="v3-about" className="relative z-10 py-28 sm:py-36 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="v3-reveal mb-12">
          <span className="v3-kicker">01 · About</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-7 space-y-10 v3-reveal">
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.08] tracking-tight">
              <span className="block text-white">{v3Data.about.headline[0]}</span>
              <span className="block text-slate-400">{v3Data.about.headline[1]}</span>
              <span className="block text-white">{v3Data.about.headline[2]}</span>
              <span className="block text-emerald-400">{v3Data.about.headline[3]}</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 text-slate-300/85 text-base leading-relaxed font-light">
              {v3Data.about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-300">
                <span className="inline-block w-2 h-2 rounded-full bg-amber-400" />
                {v3Data.brand.college}
              </span>
              <a
                href={v3Data.brand.orgUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-300 hover:bg-emerald-500/20 transition-colors"
              >
                Founder @ {v3Data.brand.org} ↗
              </a>
            </div>
          </div>

          {/* Right: 2x2 Precision Metrics Bento */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4 v3-reveal">
            {v3Data.about.stats.map(({ value, label, note }) => (
              <div
                key={label}
                className="v3-card p-6 sm:p-7 flex flex-col justify-between min-h-[168px]"
              >
                <div className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
                  {value}
                </div>
                <div className="mt-6">
                  <div className="font-mono text-xs uppercase tracking-[0.16em] text-emerald-300">
                    {label}
                  </div>
                  <div className="font-mono text-[11px] text-slate-500 mt-1">{note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
