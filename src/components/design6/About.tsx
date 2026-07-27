import { portfolioData } from '../../data/portfolio'

export default function About() {
  return (
    <section id="about" className="relative py-40 md:py-56 px-6 md:px-16 bg-dark z-10 overflow-hidden">
      <div className="absolute -top-48 -left-48 w-[700px] h-[700px] bg-accent/5 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accentCyan/[0.04] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="fx-up mb-20">
          <span className="sec-label">About Me</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-8">
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold leading-[1.1] mb-12">
              <div className="fx-clip">
                <span className="fx-inner block">{portfolioData.about.headline[0]}</span>
              </div>
              <div className="fx-clip" style={{ transitionDelay: '0.15s' }}>
                <span className="fx-inner block text-white/50">{portfolioData.about.headline[1]}</span>
              </div>
              <div className="fx-clip" style={{ transitionDelay: '0.3s' }}>
                <span className="fx-inner block">{portfolioData.about.headline[2]}</span>
              </div>
              <div className="fx-clip" style={{ transitionDelay: '0.45s' }}>
                <span className="fx-inner block text-accentLight">{portfolioData.about.headline[3]}</span>
              </div>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 font-light text-lg text-white/70 leading-relaxed fx-stagger">
              {portfolioData.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="india-bar w-28 mt-14 fx-up" style={{ transitionDelay: '0.3s' }} />
            <p className="font-mono text-xs text-white/25 uppercase tracking-[0.3em] mt-3 fx-up" style={{ transitionDelay: '0.4s' }}>
              Made with{' '}
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="#6D28D9"
                style={{ display: 'inline-block', verticalAlign: 'middle', margin: '0 3px' }}
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>{' '}
              in India
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-start gap-10 lg:pt-2">
            {portfolioData.about.stats.map(({ value, label }, index) => (
              <div
                key={label}
                className="group border-b border-white/10 pb-8 fx-zoom"
                style={{ transitionDelay: `${0.1 + index * 0.12}s` }}
              >
                <div className="font-display text-6xl font-bold mb-2 group-hover:text-accent transition-colors duration-500 glow">
                  {value}
                </div>
                <div className="font-mono text-xs uppercase tracking-widest text-white/50">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
