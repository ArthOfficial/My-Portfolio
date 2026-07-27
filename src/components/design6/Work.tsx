import { CURRENT_YEAR, portfolioData } from '../../data/portfolio'

export default function Work() {
  return (
    <section id="work" className="relative py-44 bg-dark">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-32 fx-up">
          <h2 className="font-display text-6xl md:text-9xl font-bold uppercase tracking-tighter">
            Selected
            <br />
            <span className="text-stroke text-white/10">Works</span>
          </h2>
          <div className="font-mono text-sm uppercase tracking-widest text-white/50 mb-4">
            [ 2023 - {CURRENT_YEAR} ]
          </div>
        </div>

        <div className="flex flex-col gap-32">
          {portfolioData.workProjects.map(({ num, badge, badgeTone, title, desc, stack, accent }, index) => {
            const reverse = index % 2 === 1

            return (
              <article
                key={num}
                className="group relative grid grid-cols-1 md:grid-cols-2 gap-12 items-center fx-up"
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
                <div className={`${reverse ? 'order-2 md:text-right md:items-end md:flex md:flex-col' : 'order-2'} space-y-8`}>
                  <div className={`flex items-center gap-4 ${reverse ? 'md:flex-row-reverse' : ''}`}>
                    <span className="font-mono text-white/50">{num}</span>
                    <div className="h-[1px] w-12 bg-white/20" />
                    <span
                      className="flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs uppercase tracking-widest"
                      style={{
                        borderColor: `${badgeTone}66`,
                        color: badgeTone,
                        background: `${badgeTone}14`,
                      }}
                    >
                      {index === 0 ? (
                        <svg width="6" height="6" viewBox="0 0 6 6">
                          <circle cx="3" cy="3" r="3" fill={badgeTone}>
                            <animate attributeName="opacity" values="1;0.3;1" dur="1.5s" repeatCount="indefinite" />
                          </circle>
                        </svg>
                      ) : null}
                      {badge}
                    </span>
                  </div>

                  <h3 className="font-display text-4xl md:text-6xl font-bold">{title}</h3>
                  <p className="text-white/60 text-lg font-light max-w-md">{desc}</p>

                  <div className={`flex flex-wrap gap-3 font-mono text-xs text-white/40 uppercase ${reverse ? 'md:justify-end' : ''}`}>
                    {stack.map((item, stackIndex) => (
                      <span key={item}>
                        {item}
                        {stackIndex < stack.length - 1 ? ' /' : ''}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={`${reverse ? 'order-1' : 'order-1 md:order-2'} perspective-1000`}>
                  <div className="relative h-[260px] sm:h-[340px] md:h-[400px] w-full rounded-2xl overflow-hidden preserve-3d hover-tilt transition-all duration-700 border border-glassBorder bg-glass">
                    <div
                      className="absolute inset-0"
                      style={{ background: `linear-gradient(135deg, ${accent}22, rgba(5,5,5,0.96))` }}
                    />

                    <div className="absolute inset-10 rounded-2xl border border-white/10">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div
                          className="h-36 w-36 rounded-full blur-3xl animate-pulse-glow"
                          style={{ background: `${accent}55` }}
                        />
                      </div>

                      <div className="absolute left-8 right-8 top-8 grid grid-cols-3 gap-3">
                        <div className="h-8 rounded-full bg-white/5" />
                        <div className="h-8 rounded-full bg-white/10" />
                        <div className="h-8 rounded-full bg-white/5" />
                      </div>

                      <div className="absolute bottom-8 left-8 right-8 h-2 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full w-2/3 rounded-full" style={{ background: accent }} />
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-32 flex justify-center fx-up">
          <a
            href={portfolioData.contact.github.href}
            target="_blank"
            rel="noreferrer"
            className="group relative px-8 py-4 border border-white/20 rounded-full overflow-hidden hover-magnet"
          >
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <span className="relative font-mono text-sm uppercase tracking-widest group-hover:text-black transition-colors">
              View All on GitHub
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
