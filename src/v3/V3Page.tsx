import { useEffect, useRef } from 'react'

import V3About from './V3About'
import V3Capabilities from './V3Capabilities'
import V3Contact from './V3Contact'
import V3Hero from './V3Hero'
import V3Journey from './V3Journey'
import V3Navbar from './V3Navbar'
import V3Work from './V3Work'
import './v3.css'

type V3PageProps = {
  onNavigateHome: () => void
}

export default function V3Page({ onNavigateHome }: V3PageProps) {
  const progressRef = useRef<HTMLDivElement>(null)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prevTitle = document.title
    document.title = 'Arth — Full-Stack & AI Systems Engineer (v3)'
    document.body.classList.add('v3-route-active')

    // Scroll progress bar (compositor-only transform: scaleX)
    const onScroll = () => {
      const el = progressRef.current
      if (!el) return
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0
      el.style.transform = `scaleX(${ratio})`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    // Fast IntersectionObserver reveals
    const nodes = Array.from(document.querySelectorAll('.v3-reveal'))
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
    )
    nodes.forEach((node) => observer.observe(node))

    // Subtle pointer spotlight for .v3-card elements
    const root = rootRef.current
    const onPointerMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest<HTMLElement>('.v3-card')
      if (!card) return
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`)
      card.style.setProperty('--my', `${e.clientY - rect.top}px`)
    }
    root?.addEventListener('pointermove', onPointerMove, { passive: true })

    return () => {
      document.title = prevTitle
      document.body.classList.remove('v3-route-active')
      window.removeEventListener('scroll', onScroll)
      root?.removeEventListener('pointermove', onPointerMove)
      observer.disconnect()
    }
  }, [])

  return (
    <div ref={rootRef} className="v3-root">
      <div
        ref={progressRef}
        className="v3-progress"
        style={{ width: '100%', transform: 'scaleX(0)' }}
        aria-hidden="true"
      />
      <div className="v3-grid-backdrop" aria-hidden="true" />

      <V3Navbar onNavigateHome={onNavigateHome} />

      <main className="relative z-10">
        <V3Hero />
        <div className="v3-divider" />
        <V3About />
        <div className="v3-divider" />
        <V3Work />
        <div className="v3-divider" />
        <V3Capabilities />
        <div className="v3-divider" />
        <V3Journey />
        <div className="v3-divider" />
        <V3Contact onNavigateHome={onNavigateHome} />
      </main>
    </div>
  )
}
