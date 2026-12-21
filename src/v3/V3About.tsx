import { motion } from 'motion/react'
import { ArrowUpRight, Building2, GraduationCap } from 'lucide-react'

import { DropHoverText, DropRevealMask, InteractiveSurfaceCard } from './V3MotionText'
import { v3Data } from './v3Data'
import { dropInProps } from './v3Motion'

export default function V3About() {
  return (
    <section id="v3-about" className="relative z-10 scroll-mt-20 py-24 sm:py-32 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div {...dropInProps(0, 12, 0.36)} className="mb-10">
          <span className="v3-eyebrow">
            <span className="v3-eyebrow-dot" />
            About Me
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-8">
            <h2 className="font-display text-3xl sm:text-5xl font-bold leading-[1.08] tracking-[-0.03em] text-[#111113]">
              <DropRevealMask delayIndex={0}>
                <span className="v3-hover-phrase">{v3Data.about.headline[0]}</span>{' '}
                <span className="v3-hover-phrase text-[#71717a]">{v3Data.about.headline[1]}</span>
              </DropRevealMask>
              <DropRevealMask delayIndex={1}>
                <span className="v3-hover-phrase">{v3Data.about.headline[2]}</span>{' '}
                <span className="v3-hover-phrase text-[#2563eb]">{v3Data.about.headline[3]}</span>
              </DropRevealMask>
            </h2>

            <motion.div
              {...dropInProps(2, 16, 0.44)}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-[#52525b] text-[15px] leading-relaxed"
            >
              {v3Data.about.paragraphs.map((p) => (
                <p key={p} className="hover:text-[#27272a] transition-colors duration-200">
                  {p}
                </p>
              ))}
            </motion.div>

            <motion.div {...dropInProps(3, 14, 0.4)} className="flex flex-wrap items-center gap-3 pt-1">
              <span className="v3-interactive-chip v3-roll-trigger inline-flex items-center gap-2 rounded-full bg-white border border-[#e5e4de] px-3.5 py-1.5 text-xs font-medium text-[#27272a] shadow-sm">
                <GraduationCap className="w-3.5 h-3.5 text-[#2563eb]" />
                <DropHoverText text={v3Data.brand.college} />
              </span>
              <a
                href={v3Data.brand.orgUrl}
                target="_blank"
                rel="noreferrer"
                className="v3-interactive-chip v3-roll-trigger group inline-flex items-center gap-2 rounded-full bg-white border border-[#e5e4de] px-3.5 py-1.5 text-xs font-medium text-[#27272a] shadow-sm"
              >
                <Building2 className="w-3.5 h-3.5 text-emerald-600" />
                <DropHoverText text={`Founder · ${v3Data.brand.org}`} accentClassName="text-[#2563eb]" />
                <ArrowUpRight className="w-3 h-3 text-[#71717a] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563eb]" />
              </a>
            </motion.div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3.5">
            {v3Data.about.stats.map(({ value, label }, idx) => (
              <motion.div key={label} {...dropInProps(idx + 1, 20, 0.44)}>
                <InteractiveSurfaceCard className="v3-card v3-card-interactive p-5 sm:p-6">
                  <div className="flex flex-row sm:flex-col lg:flex-row items-center sm:items-start lg:items-center justify-between gap-2">
                    <span className="font-display text-3xl sm:text-4xl font-bold tracking-tight tabular-nums text-[#111113]">
                      <DropHoverText text={value} accentClassName="text-[#2563eb]" />
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717a] group-hover:text-[#111113] transition-colors">
                      {label}
                    </span>
                  </div>
                </InteractiveSurfaceCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
