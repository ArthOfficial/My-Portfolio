import { useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import {
  Activity,
  ArrowDown,
  ArrowUpRight,
  Award,
  Cpu,
  FolderGit2,
  MapPin,
  Shuffle,
  Terminal,
} from 'lucide-react'

import { v3Data } from './v3Data'
import { EASE_OUT, SPRING_LAYOUT, waveDelay } from './v3Motion'

interface BentoCardItem {
  id: string
  kicker: string
  title: string
  metric: string
  sub: string
  icon: 'terminal' | 'activity' | 'award' | 'cpu'
  tone: string
  bars: number[]
}

const INITIAL_BENTO: BentoCardItem[] = [
  {
    id: 'kryincraft',
    kicker: 'Production Node',
    title: 'KryinCraftPanel',
    metric: '20.0 TPS',
    sub: 'Paper 26.3 · Outbound Agent · -96% API calls',
    icon: 'terminal',
    tone: '#059669',
    bars: [68, 76, 84, 92, 98, 100],
  },
  {
    id: 'pinger',
    kicker: 'Automation',
    title: 'Supabase-Pinger',
    metric: '60d Guard',
    sub: 'Zero-dep keep-alive workflows',
    icon: 'activity',
    tone: '#0d9488',
    bars: [85, 92, 88, 96, 94, 100],
  },
  {
    id: 'amd',
    kicker: 'Credential',
    title: 'AMD Hackathon',
    metric: 'ACT II',
    sub: 'LabLab · NativelyAI Certified',
    icon: 'award',
    tone: '#d97706',
    bars: [60, 74, 82, 90, 96, 100],
  },
  {
    id: 'kryinlabs',
    kicker: 'Organization',
    title: 'KryinLabs Systems',
    metric: '35+ Repos',
    sub: 'AI Workspaces · SaaS · Physical AI',
    icon: 'cpu',
    tone: '#2563eb',
    bars: [55, 68, 75, 86, 94, 100],
  },
]

function BentoIcon({ name, color }: { name: BentoCardItem['icon']; color: string }) {
  const props = { className: 'w-4 h-4', style: { color } }
  switch (name) {
    case 'terminal':
      return <Terminal {...props} />
    case 'activity':
      return <Activity {...props} />
    case 'award':
      return <Award {...props} />
    case 'cpu':
      return <Cpu {...props} />
  }
}

export default function V3Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const [cards, setCards] = useState<BentoCardItem[]>(INITIAL_BENTO)

  // Subtle scroll-linked parallax (compositor-only y transform)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const rawShiftLeft = useTransform(scrollYProgress, [0, 1], [0, -28])
  const rawShiftRight = useTransform(scrollYProgress, [0, 1], [0, -48])
  const shiftLeft = useSpring(rawShiftLeft, { stiffness: 140, damping: 24 })
  const shiftRight = useSpring(rawShiftRight, { stiffness: 120, damping: 22 })

  const shuffleDeck = () => {
    setCards((prev) => {
      const next = [...prev]
      const first = next.shift()
      if (first) next.push(first)
      return next
    })
  }

  const promoteCard = (id: string) => {
    setCards((prev) => {
      const idx = prev.findIndex((c) => c.id === id)
      if (idx <= 0) return prev
      const copy = [...prev]
      const [picked] = copy.splice(idx, 1)
      return [picked, ...copy]
    })
  }

  return (
    <section
      ref={sectionRef}
      id="v3-top"
      className="relative z-10 min-h-[92vh] flex items-center pt-28 pb-20 px-5 sm:px-8"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left: Top-to-Bottom Choreographed Editorial Intro */}
        <motion.div style={{ y: shiftLeft }} className="lg:col-span-7 space-y-7">
          {/* Decoration fades in cleanly at 0ms */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.34, ease: EASE_OUT }}
            className="inline-flex flex-wrap items-center gap-2.5 rounded-full bg-white border border-[#e5e4de] px-3.5 py-1.5 shadow-sm"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-xs font-medium text-[#27272a]">
              {v3Data.brand.availability}
            </span>
            <span className="text-[#d4d4d8]">·</span>
            <span className="inline-flex items-center gap-1 text-xs text-[#71717a]">
              <MapPin className="w-3 h-3" />
              {v3Data.brand.location}
            </span>
          </motion.div>

          {/* Lead: drops cleanly from top to bottom */}
          <motion.h1
            initial={{ opacity: 0, y: -22, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.52, ease: EASE_OUT }}
            className="font-display font-bold text-[clamp(3.2rem,7.8vw,6.2rem)] leading-[0.94] tracking-[-0.04em] text-[#111113]"
          >
            Arth<span className="text-[#2563eb]">.</span>
            <span className="block text-[#71717a] font-semibold text-[clamp(1.6rem,3.4vw,2.75rem)] tracking-[-0.03em] mt-3 leading-[1.15]">
              Full-Stack &amp; AI Systems Engineer
            </span>
          </motion.h1>

          {/* Support 1: overlaps lead with smaller top-down travel */}
          <motion.p
            initial={{ opacity: 0, y: -14, filter: 'blur(3px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.44, delay: 0.07, ease: EASE_OUT }}
            className="text-base sm:text-lg text-[#52525b] leading-relaxed max-w-xl"
          >
            Creator of <strong className="text-[#111113] font-semibold">KryinLabs</strong>. I design and build
            practical AI workspaces, zero-downtime cloud utilities, self-hosted platforms, and tactile web software.
          </motion.p>

          {/* Support 2: CTAs follow with shrinking gap (120ms) */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.12, ease: EASE_OUT }}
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
              <FolderGit2 className="w-4 h-4" />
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
        </motion.div>

        {/* Right: Top-to-Bottom Cascading & Shifting Bento Deck */}
        <motion.div style={{ y: shiftRight }} className="lg:col-span-5">
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="v3-eyebrow">
              <span className="v3-eyebrow-dot" />
              Live Snapshot
            </span>
            <button
              type="button"
              onClick={shuffleDeck}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e3e1da] bg-white px-3 py-1 text-[11px] font-medium text-[#52525b] hover:text-[#111113] hover:border-[#c8c5bc] active:scale-95 transition-[transform,color,border-color] duration-150 shadow-sm"
            >
              <Shuffle className="w-3 h-3" />
              <span>Shift Layout</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {cards.map((card, index) => (
              <motion.button
                key={card.id}
                type="button"
                layout
                initial={{ opacity: 0, scale: 0.97, y: -18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  layout: SPRING_LAYOUT,
                  opacity: { duration: 0.4, delay: waveDelay(index, 0.1), ease: EASE_OUT },
                  scale: { duration: 0.4, delay: waveDelay(index, 0.1), ease: EASE_OUT },
                  y: { duration: 0.44, delay: waveDelay(index, 0.1), ease: EASE_OUT },
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => promoteCard(card.id)}
                className={`v3-card v3-card-interactive relative overflow-hidden text-left p-5 flex flex-col justify-between min-h-[138px] ${
                  index === 0 ? 'sm:col-span-2 ring-1 ring-[#111113]/10' : ''
                }`}
              >
                {/* Crisp top hairline accent */}
                <span
                  className="absolute top-0 left-0 right-0 h-[2.5px] opacity-80"
                  style={{ backgroundColor: card.tone }}
                />

                <div className="flex items-center justify-between gap-2 w-full">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                    <span className="w-7 h-7 rounded-lg bg-[#f5f4f0] border border-[#e6e4de] flex items-center justify-center">
                      <BentoIcon name={card.icon} color={card.tone} />
                    </span>
                    {card.kicker}
                  </span>
                  <span
                    className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-full"
                    style={{ backgroundColor: `${card.tone}14`, color: card.tone }}
                  >
                    {card.metric}
                  </span>
                </div>

                <div className="mt-4 flex items-end justify-between gap-3">
                  <div>
                    <div className="font-display font-bold text-base text-[#111113]">
                      {card.title}
                    </div>
                    <p className="text-xs text-[#71717a] mt-1 leading-relaxed">{card.sub}</p>
                  </div>

                  {/* Subtle studio telemetry bars */}
                  <div className="flex items-end gap-[3px] h-7 shrink-0 opacity-75" aria-hidden="true">
                    {card.bars.map((pct, i) => (
                      <span
                        key={i}
                        className="w-1 rounded-full"
                        style={{
                          height: `${Math.max(24, pct * 0.28)}px`,
                          backgroundColor: i === card.bars.length - 1 ? card.tone : '#dfddd6',
                        }}
                      />
                    ))}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          <p className="mt-2.5 px-1 text-[11px] text-[#71717a]">
            Click any card to promote it, or press <span className="font-medium text-[#27272a]">Shift Layout</span>.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
