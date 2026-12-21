import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { ArrowDown, ArrowUpRight, FolderGit2, MapPin } from 'lucide-react'

import { DropHoverText, DropRevealMask, KineticWordmark } from './V3MotionText'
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
          {/* Quiet availability & location line descending from top */}
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: EASE_OUT }}
            className="inline-flex flex-wrap items-center gap-2.5 text-xs sm:text-[13px] font-medium text-[#52525b]"
          >
            <span className="group inline-flex items-center gap-2 rounded-full border border-transparent hover:border-[#e5e4de] hover:bg-white/90 px-2.5 py-1 -ml-2.5 transition-[background-color,border-color] duration-200 text-[#111113]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{v3Data.brand.availability}</span>
            </span>
            <span className="text-[#d4d1c9]" aria-hidden="true">
              /
            </span>
            <span className="inline-flex items-center gap-1 text-[#71717a] hover:text-[#111113] transition-colors">
              <MapPin className="w-3.5 h-3.5" />
              {v3Data.brand.location}
            </span>
          </motion.div>

          {/* Commanding Interactive Editorial Headline dropping from top */}
          <h1 className="font-display font-bold text-[clamp(3.6rem,8.8vw,6.8rem)] leading-[0.94] tracking-[-0.04em] text-[#111113]">
            <KineticWordmark text="Arth" accentChar="." mode="mount" />
            <DropRevealMask
              mode="mount"
              delayIndex={2}
              delayOffset={0.04}
              duration={0.48}
              className="mt-3.5"
            >
              <span className="block text-[#63636c] font-semibold text-[clamp(1.6rem,3.6vw,2.9rem)] tracking-[-0.03em] leading-[1.14]">
                <span className="v3-hover-phrase">Full-Stack</span> &amp;{' '}
                <span className="v3-hover-phrase">AI Systems Engineer</span>
              </span>
            </DropRevealMask>
          </h1>

          {/* Focused Plain-Language Intro with interactive hover keywords */}
          <DropRevealMask mode="mount" delayIndex={3} delayOffset={0.05} duration={0.46}>
            <p className="text-base sm:text-lg text-[#52525b] leading-relaxed max-w-2xl">
              Creator of{' '}
              <a
                href={v3Data.brand.orgUrl}
                target="_blank"
                rel="noreferrer"
                className="v3-hover-phrase text-[#111113] font-semibold"
              >
                KryinLabs
              </a>
              . I design and build practical{' '}
              <span className="v3-hover-phrase text-[#27272a] font-medium">AI workspaces</span>,{' '}
              <span className="v3-hover-phrase text-[#27272a] font-medium">zero-downtime cloud utilities</span>,{' '}
              <span className="v3-hover-phrase text-[#27272a] font-medium">self-hosted platforms</span>, and
              responsive web software.
            </p>
          </DropRevealMask>

          {/* Primary Actions with kinetic top-down hover roll */}
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.16, ease: EASE_OUT }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <a href="#v3-work" className="v3-btn v3-btn-primary v3-roll-trigger group">
              <DropHoverText text="Explore Work" />
              <ArrowDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
            </a>
            <a
              href="https://github.com/ArthOfficial"
              target="_blank"
              rel="noreferrer"
              className="v3-btn v3-btn-ghost v3-roll-trigger group"
            >
              <FolderGit2 className="w-4 h-4 text-[#52525b] group-hover:text-[#111113] transition-colors" />
              <DropHoverText text="@ArthOfficial" accentClassName="text-[#2563eb]" />
              <ArrowUpRight className="w-3.5 h-3.5 text-[#71717a] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563eb]" />
            </a>
            <a
              href={v3Data.brand.orgUrl}
              target="_blank"
              rel="noreferrer"
              className="v3-btn v3-btn-ghost v3-roll-trigger group"
            >
              <DropHoverText text="KryinLabs" accentClassName="text-[#2563eb]" />
              <ArrowUpRight className="w-3.5 h-3.5 text-[#71717a] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563eb]" />
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Interactive Architectural Spec Strip descending from top */}
      <div className="max-w-6xl mx-auto w-full mt-16 sm:mt-20 pt-4 border-t border-[#e6e4de] grid grid-cols-2 lg:grid-cols-4 gap-6">
        {HERO_SPECS.map((item, idx) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: waveDelay(idx, 0.18), ease: EASE_OUT }}
            className="v3-spec-cell v3-roll-trigger group space-y-1 cursor-default"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717a] group-hover:text-[#2563eb] transition-colors">
              {item.label}
            </div>
            <div className="text-sm font-medium text-[#111113] tracking-[-0.01em]">
              <DropHoverText text={item.value} accentClassName="text-[#2563eb]" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
