import { useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'motion/react'
import {
  AppWindow,
  Bot,
  Cpu,
  Database,
  Layers,
  Server,
} from 'lucide-react'

import { DropHoverText, DropRevealMask, InteractiveSurfaceCard } from './V3MotionText'
import { v3Data } from './v3Data'
import { EASE_OUT, SPRING_LAYOUT, SPRING_SNAPPY, dropInProps, waveDelay } from './v3Motion'

type CapFilter = 'All' | 'Frontend' | 'Backend' | 'AI' | 'Systems'

const CAP_ITEMS: Array<{
  num: string
  title: string
  desc: string
  group: Exclude<CapFilter, 'All'>
  tags: string[]
  Icon: typeof Layers
}> = [
  {
    num: '01',
    title: 'Frontend Engineering',
    desc: 'React 19, Next.js, and TypeScript applications engineered with crisp typography, spring physics, and zero clutter.',
    group: 'Frontend',
    tags: ['React 19', 'Next.js', 'TypeScript', 'Tailwind'],
    Icon: Layers,
  },
  {
    num: '02',
    title: 'Backend & RLS Security',
    desc: 'FastAPI, Node.js, PostgreSQL & Supabase Row-Level Security, multi-tenant RBAC, and quota-safe APIs.',
    group: 'Backend',
    tags: ['FastAPI', 'Node.js', 'PostgreSQL', 'Supabase'],
    Icon: Database,
  },
  {
    num: '03',
    title: 'Agentic AI & Workflows',
    desc: 'Multi-step LangGraph, Gemini, and Gemma pipelines with evaluation loops, structured tool calling, and auto-fallbacks.',
    group: 'AI',
    tags: ['LangGraph', 'Gemini', 'Gemma', 'Python'],
    Icon: Bot,
  },
  {
    num: '04',
    title: 'Control Panels & Cloud Ops',
    desc: 'Outbound node agents, live console streaming, GitHub Actions automation, and self-hosted Docker Compose stacks.',
    group: 'Systems',
    tags: ['Docker', 'GitHub Actions', 'Termux', 'Vercel'],
    Icon: Server,
  },
  {
    num: '05',
    title: 'Embedded & Physical AI',
    desc: 'ESP32 robotics with TFmini-S LiDAR obstacle avoidance, sensor telemetry loops, and browser circuit simulators.',
    group: 'Systems',
    tags: ['ESP32', 'LiDAR', 'C++', 'WebAssembly'],
    Icon: Cpu,
  },
  {
    num: '06',
    title: 'PWAs & Browser DevTools',
    desc: 'Offline-first progressive web apps, zero-dependency consoles, and WebAssembly runtimes built to boot fast and work anywhere.',
    group: 'Frontend',
    tags: ['PWA', 'Service Workers', 'Browser APIs', 'DevTools'],
    Icon: AppWindow,
  },
]

const FILTERS: CapFilter[] = ['All', 'Frontend', 'Backend', 'AI', 'Systems']

export default function V3Capabilities() {
  const [filter, setFilter] = useState<CapFilter>('All')
  const gridRef = useRef<HTMLDivElement>(null)
  const isGridInView = useInView(gridRef, { once: true, amount: 0.12 })

  const visible =
    filter === 'All' ? CAP_ITEMS : CAP_ITEMS.filter((item) => item.group === filter)

  const row1 = [...v3Data.marquee.row1, ...v3Data.marquee.row1]
  const row2 = [...v3Data.marquee.row2, ...v3Data.marquee.row2]

  return (
    <section id="v3-capabilities" className="relative z-10 scroll-mt-20 py-24 sm:py-32 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <motion.span {...dropInProps(0, 12, 0.36)} className="v3-eyebrow mb-3">
              <span className="v3-eyebrow-dot" />
              Capabilities &amp; Craft
            </motion.span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111113]">
              <DropRevealMask delayIndex={1}>What I Engineer</DropRevealMask>
            </h2>
          </div>

          {/* Flying Filter Pills */}
          <motion.div
            {...dropInProps(1, 12, 0.38)}
            className="inline-flex flex-wrap gap-1 p-1 rounded-full bg-[#f3f2ee] border border-[#e5e4de]"
            role="tablist"
          >
            {FILTERS.map((f) => {
              const isSelected = filter === f
              return (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setFilter(f)}
                  className="v3-roll-trigger relative px-3.5 py-1.5 rounded-full text-xs font-medium text-[#52525b] hover:text-[#111113] transition-colors active:scale-95"
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="v3-cap-pill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-full bg-white border border-[#e2e0d8] shadow-sm"
                    />
                  ) : null}
                  <span className={`relative z-10 ${isSelected ? 'text-[#111113]' : ''}`}>
                    <DropHoverText text={f} />
                  </span>
                </button>
              )
            })}
          </motion.div>
        </div>

        {/* Top-to-Bottom Descending & Flying Reflow Grid */}
        <motion.div
          ref={gridRef}
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-16"
        >
          <AnimatePresence mode="popLayout">
            {visible.map(({ num, title, desc, tags, Icon }, idx) => (
              <motion.div
                key={num}
                layout
                initial={{ opacity: 0, y: -26, scale: 0.96, filter: 'blur(2px)' }}
                animate={
                  isGridInView
                    ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
                    : { opacity: 0, y: -26, scale: 0.96, filter: 'blur(2px)' }
                }
                exit={{ opacity: 0, y: 12, scale: 0.96, filter: 'blur(2px)' }}
                transition={{
                  layout: SPRING_LAYOUT,
                  opacity: { duration: 0.3, delay: waveDelay(idx), ease: EASE_OUT },
                  y: { duration: 0.4, delay: waveDelay(idx), ease: EASE_OUT },
                  scale: { duration: 0.32, delay: waveDelay(idx), ease: EASE_OUT },
                  filter: { duration: 0.28, delay: waveDelay(idx), ease: EASE_OUT },
                }}
              >
                <InteractiveSurfaceCard className="v3-card v3-card-interactive p-6 min-h-[228px] h-full">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="v3-icon-badge w-10 h-10 rounded-xl bg-[#f5f4f0] border border-[#e6e4de] flex items-center justify-center text-[#111113]">
                        <Icon className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
                      </span>
                      <span className="font-mono text-xs text-[#a1a1aa] group-hover:text-[#2563eb] transition-colors">
                        <DropHoverText text={num} accentClassName="text-[#2563eb]" />
                      </span>
                    </div>

                    <h3 className="font-sans text-[17px] font-semibold tracking-[-0.02em] text-[#111113] mb-2 transition-transform duration-200 group-hover:translate-x-0.5">
                      <DropHoverText text={title} accentClassName="text-[#2563eb]" />
                    </h3>
                    <p className="text-sm text-[#52525b] leading-relaxed group-hover:text-[#3f3f46] transition-colors">
                      {desc}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-[#f0efe9]">
                    {tags.map((t) => (
                      <span
                        key={t}
                        className="v3-interactive-chip rounded-md bg-[#faf9f6] border border-[#e8e6e0] px-2 py-0.5 font-mono text-[10px] text-[#52525b]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </InteractiveSurfaceCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Paper Marquee */}
      <div className="v3-marquee-wrap overflow-hidden border-y border-[#e6e4de] bg-white/75 py-5 space-y-3 select-none">
        <div className="v3-marquee-l">
          {row1.map((item, idx) => (
            <span
              key={`r1-${idx}`}
              className="v3-marquee-item mx-5 inline-flex items-center font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#a1a1aa]"
            >
              <DropHoverText text={item} accentClassName="text-[#111113]" />
              <span className="v3-marquee-dot text-[#2563eb]/45 mx-3">·</span>
            </span>
          ))}
        </div>
        <div className="v3-marquee-r">
          {row2.map((item, idx) => (
            <span
              key={`r2-${idx}`}
              className="v3-marquee-item mx-5 inline-flex items-center font-display text-xl sm:text-3xl font-semibold tracking-tight text-[#c4c2ba]"
            >
              <DropHoverText text={item} accentClassName="text-[#2563eb]" />
              <span className="text-[#d4d1c9] mx-3">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
