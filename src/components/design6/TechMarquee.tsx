import { portfolioData } from '../../data/portfolio'

export default function TechMarquee() {
  return (
    <section className="py-24 bg-void border-y border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-accent/5 blur-3xl" />

      <div className="flex whitespace-nowrap mb-8 animate-marquee hover:[animation-play-state:paused]">
        {[portfolioData.marquee.row1, portfolioData.marquee.row1].map((set, setIndex) => (
          <div key={setIndex} className="flex gap-16 items-center px-8">
            {set.map((tech) => (
              <span key={`${tech}-${setIndex}`} className="text-4xl md:text-8xl font-display font-bold text-white/10 hover:text-white hover:text-stroke transition-all duration-300">
                {tech}
              </span>
            ))}
          </div>
        ))}
      </div>

      <div className="flex whitespace-nowrap animate-marquee-reverse hover:[animation-play-state:paused]">
        {[portfolioData.marquee.row2, portfolioData.marquee.row2].map((set, setIndex) => (
          <div key={setIndex} className="flex gap-16 items-center px-8">
            {set.map((tech) => (
              <span key={`${tech}-${setIndex}`} className="text-4xl md:text-8xl font-display font-bold text-white/10 hover:text-accentCyan hover:text-stroke transition-all duration-300">
                {tech}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
