import { v3Data } from './v3Data'

export default function V3About() {
  return (
    <section id="v3-about" className="relative z-10 py-32 md:py-44 px-6 md:px-12 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        <div className="v3-reveal mb-16">
          <span className="v3-kicker">About Me</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-8 v3-reveal">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-7xl font-semibold leading-[1.08] tracking-tight mb-12">
              <span className="block text-white">{v3Data.about.headline[0]}</span>
              <span className="block text-white/45">{v3Data.about.headline[1]}</span>
              <span className="block text-white">{v3Data.about.headline[2]}</span>
              <span className="block text-[#8B5CF6]">{v3Data.about.headline[3]}</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 font-light text-base sm:text-lg text-white/65 leading-relaxed">
              {v3Data.about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="india-bar w-28 mt-12" />
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs uppercase tracking-[0.25em] text-white/35">
              <span>{v3Data.brand.college}</span>
              <span>·</span>
              <a
                href={v3Data.brand.orgUrl}
                target="_blank"
                rel="noreferrer"
                className="text-white/65 hover:text-white transition-colors"
              >
                {v3Data.brand.org} ↗
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-end gap-10 v3-reveal">
            {v3Data.about.stats.map(({ value, label }) => (
              <div key={label} className="group border-b border-white/10 pb-7">
                <div className="font-display text-5xl sm:text-6xl font-bold mb-2 text-white group-hover:text-[#8B5CF6] transition-colors duration-300">
                  {value}
                </div>
                <div className="font-mono text-xs uppercase tracking-widest text-white/45">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
