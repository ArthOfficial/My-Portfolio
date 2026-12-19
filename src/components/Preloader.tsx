import { useEffect, useRef } from 'react'

export default function Preloader() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rootRef  = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const pl  = rootRef.current!
    const cv  = canvasRef.current!
    const cx  = cv.getContext('2d')!
    let W = 0, H = 0, stopped = false

    const resize = () => {
      W = cv.width  = cv.offsetWidth
      H = cv.height = cv.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    let ang = 0
    const pts = Array.from({ length: 90 }, () => ({
      x: Math.random() * 3000, y: Math.random() * 2000,
      vx: (Math.random() - .5) * .55, vy: (Math.random() - .5) * .55,
      r: Math.random() * 1.6 + .3, op: Math.random() * .45 + .08,
    }))

    function proj(x: number, y: number, z: number, ox: number, oy: number) {
      const f = 420, s = f / (f + z)
      return { x: ox + x * s, y: oy + y * s }
    }

    function frame() {
      cx.clearRect(0, 0, W, H)
      const ox = W / 2, oy = H / 2

      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0
        cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        cx.fillStyle = `rgba(139,92,246,${p.op})`; cx.fill()
      })

      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[j].x - pts[i].x, dy = pts[j].y - pts[i].y
          const d = Math.hypot(dx, dy)
          if (d < 120) {
            cx.beginPath()
            cx.strokeStyle = `rgba(109,40,217,${.12 - d / 1000})`
            cx.lineWidth = .5
            cx.moveTo(pts[i].x, pts[i].y); cx.lineTo(pts[j].x, pts[j].y); cx.stroke()
          }
        }
      }

      ang += .007
      const s  = Math.min(W, H) * .17
      const c1 = Math.cos(ang), s1 = Math.sin(ang)
      const c2 = Math.cos(ang * .65), s2 = Math.sin(ang * .65)

      function rot(x: number, y: number, z: number) {
        const nx = x * c1 - z * s1, nz = x * s1 + z * c1
        const ny = y * c2 - nz * s2, nz2 = y * s2 + nz * c2
        return { x: nx, y: ny, z: nz2 }
      }

      const verts = [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]]
        .map(v => { const r = rot(v[0]*s, v[1]*s, v[2]*s); return proj(r.x, r.y, r.z + 380, ox, oy) })

      ;[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(([a,b]) => {
        const g = cx.createLinearGradient(verts[a].x, verts[a].y, verts[b].x, verts[b].y)
        g.addColorStop(0, 'rgba(109,40,217,.85)'); g.addColorStop(1, 'rgba(6,182,212,.85)')
        cx.beginPath(); cx.moveTo(verts[a].x, verts[a].y); cx.lineTo(verts[b].x, verts[b].y)
        cx.strokeStyle = g; cx.lineWidth = 1.3; cx.stroke()
      })

      const t = Date.now() / 1000
      ;[[.045,85,'rgba(109,40,217,.9)'],[.028,125,'rgba(6,182,212,.8)'],[.018,160,'rgba(255,255,255,.35)']].forEach(([sp,r,col],i) => {
        const a = (t as number) * (sp as number) * 60 + i * 2.1
        const dx = Math.cos(a) * (r as number), dy = Math.sin(a * .7) * (r as number) * .38
        cx.beginPath(); cx.arc(ox + dx, oy + dy, 4 - i * .6, 0, Math.PI * 2)
        cx.fillStyle = col as string; cx.shadowBlur = 22; cx.shadowColor = col as string; cx.fill(); cx.shadowBlur = 0
      })

      const grd = cx.createRadialGradient(ox, oy, 0, ox, oy, 90)
      grd.addColorStop(0, 'rgba(109,40,217,.14)'); grd.addColorStop(1, 'rgba(0,0,0,0)')
      cx.beginPath(); cx.arc(ox, oy, 90, 0, Math.PI * 2); cx.fillStyle = grd; cx.fill()

      if (!stopped) requestAnimationFrame(frame)
    }
    frame()

    // Animate UI in
    const letters = pl.querySelectorAll<HTMLElement>('.pl-logo .letter')
    setTimeout(() => {
      letters.forEach((l, i) => setTimeout(() => l.classList.add('show'), i * 80))
      pl.querySelector('.pl-tag')?.classList.add('show')
      pl.querySelector('.pl-progress-wrap')?.classList.add('show')
      pl.querySelector('.pl-pct')?.classList.add('show')
      setTimeout(() => pl.querySelector('.pl-progress')?.classList.add('go'), 120)
      let n = 0
      const pctEl = pl.querySelector<HTMLElement>('.pl-pct')!
      const iv = setInterval(() => {
        n += Math.floor(Math.random() * 4) + 1
        if (n >= 100) { n = 100; clearInterval(iv) }
        if (pctEl) pctEl.textContent = n + '%'
      }, 60)
    }, 200)

    // Hide after 3.5s
    const t1 = setTimeout(() => {
      stopped = true
      pl.classList.add('done')
      setTimeout(() => { pl.style.display = 'none' }, 1700)
    }, 3500)

    return () => {
      stopped = true
      clearTimeout(t1)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div id="preloader" ref={rootRef}>
      <canvas id="pl-canvas" ref={canvasRef} />
      <div className="pl-ui">
        <div className="pl-logo">
          {['A','R','T','H'].map((l, i) => (
            <span key={l} className="letter" style={{ transitionDelay: `${i * 0.08}s` }}>{l}</span>
          ))}
          <span className="letter dot" style={{ transitionDelay: '0.32s' }}>.</span>
        </div>
        <div className="pl-tag">Creative Web Developer &amp; Digital Architect</div>
        <div className="pl-progress-wrap">
          <div className="pl-progress" />
        </div>
        <div className="pl-pct">0%</div>
      </div>
    </div>
  )
}
