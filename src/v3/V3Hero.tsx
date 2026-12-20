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
import { EASE_OUT, SPRING_LAYOUT } from './v3Motion'

interface BentoCardItem {
  id: string
  kicker: string
  title: string
  metric: string
  sub: string
  icon: 'terminal' | 'activity' | 'award' | 'cpu'
  tone: string
  span?: string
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
    span: 'sm:col-span-2',
  },
  {
    id: 'pinger',
    kicker: 'Automation',
    title: 'Supabase-Pinger',
    metric: '60d Guard',
    sub: 'Zero-dep keep-alive workflows',
    icon: 'activity',
    tone: '#2563eb',
  },
  {
    id: 'amd',
    kicker: 'Credential',
    title: 'AMD Hackathon',
    metric: 'ACT II',
    sub: 'LabLab · NativelyAI Certified',
    icon: 'award',
    tone: '#d97706',
  },
  {
    id: 'kryinlabs',
    kicker: 'Organization',
    title: 'KryinLabs Systems',
    metric: '35+ Repos',
    sub: 'AI Workspaces · SaaS · Physical AI',
    icon: 'cpu',
    tone: '#7c3aed',
    span: 'sm:col-span-2',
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

  // Scroll-linked subtle parallax shift (compositor-only y transform)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const rawShiftLeft = useTransform(scrollYProgress, [0, 1], [0, -32])
  const rawShiftRight = useTransform(scrollYProgress, [0, 1], [0, -56])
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
      className="relative z-10 min-h-[94vh] flex items-center pt-28 pb-20 px-5 sm:px-8"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left: Choreographed Editorial Intro */}
        <motion.div style={{ y: shiftLeft }} className="lg:col-span-7 space-y-7">
          <motion.div
            initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.42, ease: EASE_OUT }}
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

          <motion.h1
            initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT }}
            className="font-display font-bold text-[clamp(3.2rem,7.8vw,6.2rem)] leading-[0.94] tracking-[-0.04em] text-[#111113]"
          >
            Arth<span className="text-[#2563eb]">.</span>
            <span className="block text-[#71717a] font-semibold text-[clamp(1.6rem,3.4vw,2.75rem)] tracking-[-0.03em] mt-3 leading-[1.15]">
              Full-Stack &amp; AI Systems Engineer
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.46, delay: 0.12, ease: EASE_OUT }}
            className="text-base sm:text-lg text-[#52525b] leading-relaxed max-w-xl"
          >
            Creator of <strong className="text-[#111113] font-semibold">KryinLabs</strong>. I design and build
            practical AI workspaces, zero-downtime cloud utilities, self-hosted platforms, and tactile web software.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.18, ease: EASE_OUT }}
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

        {/* Right: Interactive Flying / Shifting Bento Deck */}
        <motion.div style={{ y: shiftRight }} className="lg:col-span-5">
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="v3-eyebrow">
              <span className="v3-eyebrow-dot" />
              Live Snapshot
            </span>
            <button
              type="button"
              onClick={shuffleDeck}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e3e1da] bg-white px-3 py-1 text-[11px] font-medium text-[#52525b] hover:text-[#111113] hover:border-[#c8c5bc] active:scale-95 transition-[transform,color,border-color] duration-150"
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
                initial={{ opacity: 0, scale: 0.95, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  layout: SPRING_LAYOUT,
                  opacity: { duration: 0.4, delay: 0.14 + index * 0.05, ease: EASE_OUT },
                  scale: { duration: 0.4, delay: 0.14 + index * 0.05, ease: EASE_OUT },
                  y: { duration: 0.4, delay: 0.14 + index * 0.05, ease: EASE_OUT },
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => promoteCard(card.id)}
                className={`v3-card v3-card-interactive text-left p-5 flex flex-col justify-between min-h-[132px] ${
                  index === 0 ? 'sm:col-span-2 ring-1 ring-[#111113]/10' : ''
                }`}
              >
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

                <div className="mt-4">
                  <div className="font-display font-bold text-base text-[#111113]">
                    {card.title}
                  </div>
                  <div className="text-xs text-[#71717a] mt-0.5">{card.sub}</div>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
