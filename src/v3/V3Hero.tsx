import { useEffect, useRef } from 'react'

import { v3Data } from './v3Data'

export default function V3Hero() {
  const asciiRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = asciiRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const chars = '01ARTHKRYIN<>{}/|+*#:=.'
    let cols = 30
    let rows = 12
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
      cols = w < 640 ? 16 : 30
      rows = w < 640 ? 10 : 12
      cellW = w / cols
      cellH = h / rows
      grid = Array.from({ length: cols * rows }, (_, i) => chars[(i * 7 + (i % 5)) % chars.length])
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointerX = e.clientX - rect.left
      pointerY = e.clientY - rect.top
    }

    const onPointerLeave = () => {
      pointerX = -9999
      pointerY = -9999
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerleave', onPointerLeave)

    const render = (ts: number) => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      ctx.clearRect(0, 0, w, h)
      const t = ts * 0.001

      ctx.font = '600 12px "Space Grotesk", monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * cellW + cellW * 0.5
          const yBase = r * cellH + cellH * 0.5
          const wave = Math.sin(t * 0.95 + c * 0.42 + r * 0.78)
          const y = yBase + Math.sin(t * 0.65 + c * 0.3) * 6
          const dx = x - pointerX
          const dy = y - pointerY
          const dist = Math.hypot(dx, dy)
          const boost = dist < 170 ? (1 - dist / 170) * 0.42 : 0
          const alpha = Math.min(0.68, ((wave + 1) * 0.5) * 0.24 + 0.04 + boost)
          const isEmerald = (c + r) % 3 === 0

          ctx.fillStyle = isEmerald
            ? `rgba(16, 185, 129, ${alpha})`
            : `rgba(56, 189, 248, ${alpha * 0.85})`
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
      window.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [])

  return (
    <section
      id="v3-top"
      className="relative min-h-[96vh] flex flex-col justify-center pt-28 pb-16 px-5 sm:px-8 overflow-hidden"
    >
      <canvas
        ref={asciiRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-65"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Top Status Pill */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="v3-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            {v3Data.brand.availability}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">
            {v3Data.hero.eyebrow}
          </span>
        </div>

        {/* Dramatic Display Headline (retains iconic ARTH scale, sharper hierarchy) */}
        <div className="relative">
          <h1 className="font-outfit font-black text-[clamp(4.2rem,14.5vw,12.8rem)] leading-[0.84] tracking-[-0.045em] text-white select-none">
            {v3Data.hero.title}
            <span className="text-emerald-400">.</span>
          </h1>
        </div>

        {/* Role + Lead Copy + CTAs */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-slate-100">
              {v3Data.hero.subtitle}
            </p>
            <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl">
              {v3Data.hero.lead}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-3">
            <a href="#v3-work" className="v3-btn v3-btn-primary">
              Explore Work
              <span aria-hidden="true">↓</span>
            </a>
            <a href="#v3-contact" className="v3-btn v3-btn-ghost">
              Get in Touch
            </a>
            <a
              href="https://github.com/ArthOfficial"
              target="_blank"
              rel="noreferrer"
              className="v3-btn v3-btn-ghost !px-4"
              aria-label="GitHub Profile"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        {/* Bottom Metadata Strip */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {v3Data.hero.tags.map((tag, idx) => (
              <span key={tag} className="inline-flex items-center gap-5">
                <span className="text-slate-300">{tag}</span>
                {idx < v3Data.hero.tags.length - 1 ? <span className="text-white/20">/</span> : null}
              </span>
            ))}
          </div>
          <span className="text-slate-400">Scroll to explore</span>
        </div>
      </div>
    </section>
  )
}
