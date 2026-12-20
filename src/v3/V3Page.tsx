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

  useEffect(() => {
    const prevTitle = document.title
    document.title = 'Arth — Full-Stack & AI Systems Developer (v3)'
    document.body.classList.add('v3-route-active')

    const onScroll = () => {
      const el = progressRef.current
      if (!el) return
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0
      el.style.transform = `scaleX(${ratio})`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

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

    return () => {
      document.title = prevTitle
      document.body.classList.remove('v3-route-active')
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  return (
    <div className="v3-root">
      <div
        ref={progressRef}
        className="v3-progress"
        style={{ width: '100%', transform: 'scaleX(0)' }}
        aria-hidden="true"
      />
      <div className="noise-overlay" aria-hidden="true" />

      <V3Navbar onNavigateHome={onNavigateHome} />

      <main className="relative z-10">
        <V3Hero />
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
