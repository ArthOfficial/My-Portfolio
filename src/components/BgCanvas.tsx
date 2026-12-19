import { useEffect, useRef } from 'react'

interface Particle {
  x: number; y: number
  vx: number; vy: number
  size: number; baseOpacity: number; hue: number
}

export default function BgCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx    = canvas.getContext('2d')!
    let width = 0, height = 0
    let particles: Particle[] = []

    const resize = () => {
      width  = canvas.width  = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', resize)
    resize()

    function mkParticle(): Particle {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        size: Math.random() * 2 + 0.5,
        baseOpacity: Math.random() * 0.5 + 0.25,
        hue: Math.random() > 0.5 ? 262 : 190,
      }
    }

    particles = Array.from({ length: 80 }, mkParticle)

    let rafId: number

    function animate() {
      ctx.clearRect(0, 0, width, height)
      particles.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0 || p.x > width)  p.vx *= -1
        if (p.y < 0 || p.y > height) p.vy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `hsla(${p.hue},80%,70%,${p.baseOpacity})`
        ctx.shadowBlur = 8
        ctx.shadowColor = `hsla(${p.hue},80%,70%,0.8)`
        ctx.fill()
        ctx.shadowBlur = 0

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const d = Math.hypot(q.x - p.x, q.y - p.y)
          if (d < 130) {
            ctx.beginPath()
            ctx.strokeStyle = `rgba(139,92,246,${0.22 - d / 600})`
            ctx.lineWidth = 0.7
            ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y)
            ctx.stroke()
          }
        }
      })
      rafId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      id="bg-canvas"
      className="fixed top-0 left-0 w-full h-full -z-10 opacity-40"
    />
  )
}
