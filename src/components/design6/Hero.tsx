import { useEffect, useRef } from 'react'

import { portfolioData } from '../../data/portfolio'

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const asciiRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = asciiRef.current
    if (!canvas) {
      return
    }

    const context = canvas.getContext('2d')
    if (!context) {
      return
    }

    const fontSize = 13
    const waveCols = 28
    const waveRows = 10
    const waveChars = '01ABCDEFGHIJKLMNOPQRSTUVWXYZ<>{}|*#@?'

    const cellChars = Array.from(
      { length: waveCols * waveRows },
      () => waveChars[Math.floor(Math.random() * waveChars.length)],
    )

    let cellWidth = 0
    let cellHeight = 0

    const init = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      cellWidth = Math.floor(canvas.width / waveCols)
      cellHeight = Math.floor(canvas.height / waveRows)
    }

    init()
    window.addEventListener('resize', init)

    const draw = () => {
      context.clearRect(0, 0, canvas.width, canvas.height)
      const time = Date.now() / 1000

      context.font = `bold ${fontSize}px "Space Grotesk", monospace`
      context.textAlign = 'center'

      for (let row = 0; row < waveRows; row += 1) {
        for (let col = 0; col < waveCols; col += 1) {
          const wave = Math.sin(time * 1.1 + col * 0.45 + row * 0.9)
          const opacity = ((wave + 1) / 2) * 0.51 + 0.04
          const yOffset = Math.sin(time * 0.7 + col * 0.3) * 7
          const hue = 220 + Math.sin(time * 0.4 + col * 0.2) * 40

          context.fillStyle = `hsla(${hue},80%,72%,${opacity})`
          context.shadowBlur = opacity > 0.35 ? 10 : 0
          context.shadowColor = `hsla(${hue},80%,72%,0.9)`
          context.fillText(
            cellChars[row * waveCols + col],
            col * cellWidth + cellWidth / 2,
            row * cellHeight + cellHeight / 2 + yOffset,
          )
          context.shadowBlur = 0
        }
      }
    }

    const interval = window.setInterval(draw, 50)

    return () => {
      window.clearInterval(interval)
      window.removeEventListener('resize', init)
    }
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const element = titleRef.current
      if (!element) {
        return
      }

      const scrolled = window.scrollY
      if (scrolled < 1000) {
        element.style.transform = `rotateX(${scrolled * 0.1}deg) scale(${1 - scrolled * 0.0005})`
        element.style.opacity = String(1 - scrolled * 0.002)
      }
    }

    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden perspective-1000 py-16 md:py-24"
      style={{ isolation: 'isolate' }}
    >
      <canvas
        ref={asciiRef}
        id="ascii-canvas"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
          pointerEvents: 'none',
          opacity: 0.38,
        }}
      />

      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-30 pointer-events-none">
        <div className="w-[60vw] h-[60vw] bg-accent/20 rounded-full blur-[150px] animate-pulse-glow" />
        <div
          className="absolute w-[40vw] h-[40vw] bg-accentCyan/10 rounded-full blur-[120px] animate-pulse-glow"
          style={{ animationDelay: '-2s' }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative text-center max-w-full overflow-hidden" style={{ zIndex: 10 }} id="hero-content">
        <p className="font-mono text-accentLight text-xs sm:text-sm tracking-[0.4em] mb-6 reveal-up">
          {portfolioData.hero.eyebrow.toUpperCase()}
        </p>

        <h1
          ref={titleRef}
          id="hero-title"
          className="font-outfit font-black text-[15vw] leading-[0.8] tracking-tighter mix-blend-overlay preserve-3d hover-tilt select-none"
        >
          <span className="block reveal-up" style={{ transitionDelay: '0.1s' }}>
            {portfolioData.hero.title}
          </span>
          <span
            className="block text-stroke text-[15.2vw] opacity-50 absolute top-0 left-0 w-full reveal-up translate-z-20 pointer-events-none"
            style={{ transitionDelay: '0.2s' }}
          >
            {portfolioData.hero.title}
          </span>
        </h1>

        <div className="mt-12 flex flex-col items-center gap-4 reveal-up" style={{ transitionDelay: '0.4s' }}>
          <div className="h-[1px] w-24 bg-white/30" />
          <div className="font-mono text-xl md:text-2xl text-white/80 glitch-wrapper">
            <span className="glitch-text" data-text={portfolioData.hero.role}>
              {portfolioData.hero.role}
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-white/40 uppercase tracking-widest mt-2">
            {portfolioData.hero.tags.map((tag, index) => (
              <div key={tag} className="flex items-center gap-4">
                <span>{tag}</span>
                {index < portfolioData.hero.tags.length - 1 ? <span>/</span> : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
