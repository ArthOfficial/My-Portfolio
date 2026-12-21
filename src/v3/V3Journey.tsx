import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { Award, Compass, Quote, Rocket } from 'lucide-react'

import { DropHoverText, DropRevealMask, InteractiveSurfaceCard } from './V3MotionText'
import { v3Data } from './v3Data'
import { dropInProps } from './v3Motion'

export default function V3Journey() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 160, damping: 28 })

  return (
    <section id="v3-journey" className="relative z-10 scroll-mt-20 py-24 sm:py-32 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Scroll-Driven Top-to-Bottom Timeline Rail */}
        <div className="lg:col-span-7">
          <div className="mb-12">
            <motion.span {...dropInProps(0, 12, 0.36)} className="v3-eyebrow mb-3">
              <span className="v3-eyebrow-dot" />
              Engineering Journey
            </motion.span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111113]">
              <DropRevealMask delayIndex={1}>How It Evolved</DropRevealMask>
            </h2>
          </div>

          <div ref={timelineRef} className="relative pl-8 space-y-6">
            {/* Static track + scroll-driven top-down animated ink rail */}
            <div className="absolute left-[6px] top-2 bottom-2 w-[2px] bg-[#e6e4de] rounded-full" />
            <motion.div
              style={{ scaleY, transformOrigin: 'top center' }}
              className="absolute left-[6px] top-2 bottom-2 w-[2px] bg-[#111113] rounded-full"
            />

            {v3Data.timeline.map((item, idx) => (
              <motion.div
                key={item.year}
                {...dropInProps(idx, 20, 0.44)}
                className="relative group/node"
              >
                <span
                  className="absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-[#faf9f6] transition-transform duration-200 group-hover/node:scale-125"
                  style={{
                    backgroundColor: idx === v3Data.timeline.length - 1 ? '#2563eb' : '#111113',
                  }}
                />
                <InteractiveSurfaceCard className="v3-card v3-card-interactive p-6">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#71717a] mb-1.5">
                      {item.year} ·{' '}
                      <span className="text-[#2563eb] font-medium">
                        <DropHoverText text={item.phase} />
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#111113] mb-2 transition-transform duration-200 group-hover:translate-x-0.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#52525b] leading-relaxed group-hover:text-[#3f3f46] transition-colors">
                      {item.desc}
                    </p>
                  </div>
                </InteractiveSurfaceCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: Top-to-Bottom Currently Building + Credential + Light Studio Philosophy */}
        <div className="lg:col-span-5 space-y-5 lg:pt-16">
          <motion.div {...dropInProps(0, 18, 0.44)}>
            <InteractiveSurfaceCard className="v3-card v3-card-interactive p-6">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#111113]">
                    <Rocket className="w-3.5 h-3.5 text-[#2563eb]" />
                    Currently Building
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                    Active
                  </span>
                </div>

                <div className="divide-y divide-[#f0efe9]">
                  {v3Data.currentlyBuilding.map((item) => (
                    <div
                      key={item.name}
                      className="group/row py-3.5 first:pt-0 last:pb-0 -mx-2 px-2 rounded-xl hover:bg-[#faf9f6] transition-colors duration-150 flex items-start justify-between gap-3"
                    >
                      <div className="transition-transform duration-200 group-hover/row:translate-x-0.5">
                        <div className="flex items-center gap-2">
                          <span
                            className="h-2 w-2 rounded-full transition-transform duration-200 group-hover/row:scale-125"
                            style={{ backgroundColor: item.dot }}
                          />
                          <span className="font-sans font-semibold text-sm tracking-[-0.015em] text-[#111113] group-hover/row:text-[#2563eb] transition-colors">
                            {item.name}
                          </span>
                        </div>
                        <p className="text-xs text-[#71717a] mt-1 leading-relaxed">{item.detail}</p>
                      </div>
                      <span className="v3-interactive-chip rounded-full bg-[#f5f4f0] border border-[#e6e4de] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase text-[#3f3f46] shrink-0">
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </InteractiveSurfaceCard>
          </motion.div>

          <motion.div {...dropInProps(1, 18, 0.44)}>
            <InteractiveSurfaceCard
              className="v3-card v3-card-interactive p-6"
              accentColor="rgba(217, 119, 6, 0.08)"
            >
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-700 mb-2">
                  <Award className="w-4 h-4 text-amber-600 transition-transform duration-200 group-hover:scale-110" />
                  Verified Credential
                </div>
                <h3 className="font-display text-lg font-bold text-[#111113]">
                  <DropHoverText text={v3Data.credential.title} accentClassName="text-amber-700" />
                </h3>
                <p className="text-xs text-[#52525b] mt-1">
                  {v3Data.credential.issuer} · {v3Data.credential.dates}
                </p>
                <div className="mt-3 pt-3 border-t border-[#f0efe9] font-mono text-[11px] text-[#71717a]">
                  ID: <span className="text-[#111113] font-medium">{v3Data.credential.id}</span>
                </div>
              </div>
            </InteractiveSurfaceCard>
          </motion.div>

          {/* Warm-stone light architectural philosophy card */}
          <motion.div {...dropInProps(2, 18, 0.44)}>
            <InteractiveSurfaceCard className="v3-card v3-card-interactive !bg-[#f4f3ee] !border-[#dfddd6] p-6">
              <blockquote>
                <span className="absolute left-0 top-0 bottom-0 w-1 bg-[#2563eb]" aria-hidden="true" />
                <Quote className="w-5 h-5 text-[#2563eb]/50 mb-3 transition-transform duration-200 group-hover:scale-110" />
                <p className="font-display text-lg sm:text-xl font-semibold leading-snug text-[#111113]">
                  {v3Data.philosophy.quote}
                </p>
                <footer className="mt-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#52525b]">
                  <Compass className="w-3.5 h-3.5 text-[#2563eb] transition-transform duration-300 group-hover:rotate-45" />
                  <DropHoverText text={v3Data.philosophy.author} accentClassName="text-[#111113]" />
                </footer>
              </blockquote>
            </InteractiveSurfaceCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
