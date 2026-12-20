import { useEffect, useRef } from 'react'

import { v3Data } from './v3Data'

export default function V3Hero() {
  const asciiRef = useRef<HTMLCanvasElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const canvas = asciiRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const chars = '01ABCDEFGHIJKLMNOPQRSTUVWXYZ<>{}|*#@?'
    let cols = 28
    let rows = 10
    let cellW = 0
    let cellH = 0
    let grid: string[] = []
    let pointerX = -9999
    let pointerY = -9999
    let rafId = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cols = w < 640 ? 16 : 28
      rows = w < 640 ? 9 : 10
      cellW = w / cols
      cellH = h / rows
      grid = Array.from({ length: cols * rows }, (_, i) => chars[(i * 11 + (i % 7)) % chars.length])
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointerX = e.clientX - rect.left
      pointerY = e.clientY - rect.top
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    const render = (ts: number) => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      ctx.clearRect(0, 0, w, h)
      const t = ts * 0.001

      ctx.font = 'bold 13px "Space Grotesk", monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * cellW + cellW / 2
          const yBase = r * cellH + cellH / 2
          const wave = Math.sin(t * 1.05 + c * 0.45 + r * 0.85)
          const y = yBase + Math.sin(t * 0.65 + c * 0.3) * 7
          const dist = Math.hypot(x - pointerX, y - pointerY)
          const boost = dist < 160 ? (1 - dist / 160) * 0.35 : 0
          const opacity = Math.min(0.65, ((wave + 1) / 2) * 0.32 + 0.04 + boost)
          const hue = 225 + Math.sin(t * 0.35 + c * 0.2) * 35

          ctx.fillStyle = `hsla(${hue}, 70%, 74%, ${opacity})`
          ctx.fillText(grid[r * cols + c], x, y)
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render)
      }
    }

    rafId = window.requestAnimationFrame(render)
    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const el = titleRef.current
      if (!el) return
      const y = window.scrollY
      if (y < 900) {
        el.style.transform = `translateY(${y * 0.08}px) scale(${Math.max(0.88, 1 - y * 0.00025)})`
        el.style.opacity = String(Math.max(0.15, 1 - y * 0.0014))
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      id="v3-top"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6"
    >
      <canvas
        ref={asciiRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
      />

      {/* Restrained ambient backdrop matching the original homepage */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-25">
        <div className="w-[54vw] h-[54vw] bg-[#6D28D9]/25 rounded-full blur-[160px]" />
        <div className="absolute w-[34vw] h-[34vw] bg-[#06b6d4]/10 rounded-full blur-[130px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center pt-16">
        <p className="font-mono text-[#8B5CF6] text-xs sm:text-sm tracking-[0.42em] uppercase mb-6">
          {v3Data.hero.eyebrow}
        </p>

        <h1
          ref={titleRef}
          className="relative font-outfit font-black text-[clamp(4.8rem,15vw,13rem)] leading-[0.82] tracking-tighter text-white select-none"
        >
          <span className="block">{v3Data.hero.title}</span>
          <span
            aria-hidden="true"
            className="block text-stroke text-[clamp(4.9rem,15.2vw,13.2rem)] opacity-35 absolute top-0 left-0 w-full pointer-events-none"
          >
            {v3Data.hero.title}
          </span>
        </h1>

        <div className="mt-10 flex flex-col items-center gap-4">
          <div className="h-[1px] w-24 bg-white/25" />
          <p className="font-mono text-lg sm:text-2xl text-white/85 tracking-tight">
            {v3Data.hero.role}
          </p>
          <p className="text-sm sm:text-base text-white/50 max-w-xl font-light leading-relaxed">
            {v3Data.hero.lead}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
            <a href="#v3-work" className="v3-btn v3-btn-primary">
              Selected Works ↓
            </a>
            <a href="#v3-contact" className="v3-btn v3-btn-ghost">
              Get in Touch
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] font-mono text-white/35 uppercase tracking-widest mt-6">
            {v3Data.hero.tags.map((tag, i) => (
              <span key={tag} className="inline-flex items-center gap-4">
                <span>{tag}</span>
                {i < v3Data.hero.tags.length - 1 ? <span className="text-white/15">/</span> : null}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
