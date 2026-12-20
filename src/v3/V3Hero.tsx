import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { ArrowDown, ArrowUpRight, FolderGit2, MapPin } from 'lucide-react'

import { v3Data } from './v3Data'
import { EASE_OUT, waveDelay } from './v3Motion'

const HERO_SPECS = [
  { label: 'Studio', value: 'Founder · KryinLabs' },
  { label: 'Focus', value: 'Full-Stack & Agentic AI' },
  { label: 'Education', value: 'Engineering College Bikaner' },
  { label: 'Shipping', value: '6+ Live Apps · 35+ Repos' },
] as const

export default function V3Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  // Subtle compositor-only scroll parallax as hero yields to About
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const rawShift = useTransform(scrollYProgress, [0, 1], [0, -28])
  const smoothShift = useSpring(rawShift, { stiffness: 150, damping: 26 })

  return (
    <section
      ref={sectionRef}
      id="v3-top"
      className="relative z-10 min-h-[84vh] flex flex-col justify-between pt-32 sm:pt-36 pb-14 px-5 sm:px-8"
    >
      <motion.div style={{ y: smoothShift }} className="max-w-6xl mx-auto w-full my-auto">
        <div className="max-w-4xl space-y-7">
          {/* Quiet availability & location line */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, ease: EASE_OUT }}
            className="inline-flex flex-wrap items-center gap-2.5 text-xs sm:text-[13px] font-medium text-[#52525b]"
          >
            <span className="inline-flex items-center gap-2 text-[#111113]">
              <span className="relative flex h-2 w-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {v3Data.brand.availability}
            </span>
            <span className="text-[#d4d1c9]" aria-hidden="true">
              /
            </span>
            <span className="inline-flex items-center gap-1 text-[#71717a]">
              <MapPin className="w-3.5 h-3.5" />
              {v3Data.brand.location}
            </span>
          </motion.div>

          {/* Commanding Editorial Headline */}
          <motion.h1
            initial={{ opacity: 0, y: -20, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.48, delay: 0.04, ease: EASE_OUT }}
            className="font-display font-bold text-[clamp(3.6rem,8.8vw,6.8rem)] leading-[0.94] tracking-[-0.04em] text-[#111113]"
          >
            Arth<span className="text-[#2563eb]">.</span>
            <span className="block text-[#63636c] font-semibold text-[clamp(1.6rem,3.6vw,2.9rem)] tracking-[-0.03em] mt-3.5 leading-[1.14]">
              Full-Stack &amp; AI Systems Engineer
            </span>
          </motion.h1>

          {/* Focused Plain-Language Intro */}
          <motion.p
            initial={{ opacity: 0, y: -12, filter: 'blur(2px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.42, delay: 0.09, ease: EASE_OUT }}
            className="text-base sm:text-lg text-[#52525b] leading-relaxed max-w-2xl"
          >
            Creator of <strong className="text-[#111113] font-semibold">KryinLabs</strong>. I design and build
            practical AI workspaces, zero-downtime cloud utilities, self-hosted platforms, and tactile web software.
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, delay: 0.14, ease: EASE_OUT }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <a href="#v3-work" className="v3-btn v3-btn-primary">
              <span>Explore Work</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://github.com/ArthOfficial"
              target="_blank"
              rel="noreferrer"
              className="v3-btn v3-btn-ghost"
            >
              <FolderGit2 className="w-4 h-4 text-[#52525b]" />
              <span>@ArthOfficial</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#71717a]" />
            </a>
            <a
              href={v3Data.brand.orgUrl}
              target="_blank"
              rel="noreferrer"
              className="v3-btn v3-btn-ghost"
            >
              <span>KryinLabs</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#71717a]" />
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Clean Architectural Spec Strip (replaces side Live Snapshot clutter) */}
      <div className="max-w-6xl mx-auto w-full mt-16 sm:mt-20 pt-7 border-t border-[#e6e4de] grid grid-cols-2 lg:grid-cols-4 gap-6">
        {HERO_SPECS.map((item, idx) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, delay: waveDelay(idx, 0.16), ease: EASE_OUT }}
            className="space-y-1"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717a]">
              {item.label}
            </div>
            <div className="text-sm font-medium text-[#111113] tracking-[-0.01em]">
              {item.value}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
