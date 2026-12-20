import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { Award, Compass, Quote, Rocket } from 'lucide-react'

import { v3Data } from './v3Data'
import { EASE_OUT } from './v3Motion'

export default function V3Journey() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 160, damping: 28 })

  return (
    <section id="v3-journey" className="relative z-10 py-24 sm:py-32 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Scroll-Driven Timeline Rail */}
        <div className="lg:col-span-7">
          <span className="v3-eyebrow mb-3">
            <span className="v3-eyebrow-dot" />
            Engineering Journey
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111113] mb-12">
            How It Evolved
          </h2>

          <div ref={timelineRef} className="relative pl-8 space-y-8">
            {/* Static track + scroll-driven animated ink rail */}
            <div className="absolute left-[5px] top-2 bottom-2 w-[2px] bg-[#e6e4de] rounded-full" />
            <motion.div
              style={{ scaleY, transformOrigin: 'top center' }}
              className="absolute left-[5px] top-2 bottom-2 w-[2px] bg-[#111113] rounded-full"
            />

            {v3Data.timeline.map((item, idx) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.44, delay: idx * 0.05, ease: EASE_OUT }}
                className="relative v3-card p-6"
              >
                <span
                  className="absolute -left-[34px] top-7 h-3 w-3 rounded-full border-2 border-[#faf9f6]"
                  style={{
                    backgroundColor: idx === v3Data.timeline.length - 1 ? '#2563eb' : '#111113',
                  }}
                />
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#71717a] mb-1.5">
                  {item.year} · <span className="text-[#2563eb] font-medium">{item.phase}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#111113] mb-2">{item.title}</h3>
                <p className="text-sm text-[#52525b] leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: Currently Building + Credential + Philosophy */}
        <div className="lg:col-span-5 space-y-5 lg:pt-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.46, ease: EASE_OUT }}
            className="v3-card p-6"
          >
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
                <div key={item.name} className="py-3.5 first:pt-0 last:pb-0 flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.dot }} />
                      <span className="font-display font-semibold text-sm text-[#111113]">{item.name}</span>
                    </div>
                    <p className="text-xs text-[#71717a] mt-1 leading-relaxed">{item.detail}</p>
                  </div>
                  <span className="rounded-full bg-[#f5f4f0] border border-[#e6e4de] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase text-[#3f3f46] shrink-0">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.46, delay: 0.06, ease: EASE_OUT }}
            className="v3-card p-6"
          >
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-700 mb-2">
              <Award className="w-4 h-4 text-amber-600" />
              Verified Credential
            </div>
            <h3 className="font-display text-lg font-bold text-[#111113]">
              {v3Data.credential.title}
            </h3>
            <p className="text-xs text-[#52525b] mt-1">
              {v3Data.credential.issuer} · {v3Data.credential.dates}
            </p>
            <div className="mt-3 pt-3 border-t border-[#f0efe9] font-mono text-[11px] text-[#71717a]">
              ID: <span className="text-[#111113] font-medium">{v3Data.credential.id}</span>
            </div>
          </motion.div>

          <motion.blockquote
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.46, delay: 0.12, ease: EASE_OUT }}
            className="v3-card p-6 bg-[#111113] !border-[#111113] text-white"
          >
            <Quote className="w-5 h-5 text-zinc-500 mb-3" />
            <p className="font-display text-lg sm:text-xl font-medium leading-snug text-white">
              {v3Data.philosophy.quote}
            </p>
            <footer className="mt-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
              <Compass className="w-3.5 h-3.5" />
              {v3Data.philosophy.author}
            </footer>
          </motion.blockquote>
        </div>
      </div>
    </section>
  )
}
