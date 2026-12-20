import { useEffect } from 'react'
import { MotionConfig, motion, useScroll, useSpring } from 'motion/react'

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
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 })

  useEffect(() => {
    const prevTitle = document.title
    document.title = 'Arth — Full-Stack & AI Systems Engineer (v3)'
    document.body.classList.add('v3-route-active')
    return () => {
      document.title = prevTitle
      document.body.classList.remove('v3-route-active')
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="v3-root">
        <motion.div style={{ scaleX }} className="v3-progress" aria-hidden="true" />
        <div className="v3-paper-grid" aria-hidden="true" />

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
    </MotionConfig>
  )
}
