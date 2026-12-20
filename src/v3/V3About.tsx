import { motion } from 'motion/react'
import { ArrowUpRight, Building2, GraduationCap } from 'lucide-react'

import { v3Data } from './v3Data'
import { EASE_OUT } from './v3Motion'

export default function V3About() {
  return (
    <section id="v3-about" className="relative z-10 py-24 sm:py-32 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.44, ease: EASE_OUT }}
          className="mb-10"
        >
          <span className="v3-eyebrow">
            <span className="v3-eyebrow-dot" />
            About Me
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="lg:col-span-7 space-y-8"
          >
            <h2 className="font-display text-3xl sm:text-5xl font-bold leading-[1.08] tracking-[-0.03em] text-[#111113]">
              {v3Data.about.headline[0]}{' '}
              <span className="text-[#71717a]">{v3Data.about.headline[1]}</span>{' '}
              {v3Data.about.headline[2]}{' '}
              <span className="text-[#2563eb]">{v3Data.about.headline[3]}</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-[#52525b] text-[15px] leading-relaxed">
              {v3Data.about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#e5e4de] px-3.5 py-1.5 text-xs font-medium text-[#27272a] shadow-sm">
                <GraduationCap className="w-3.5 h-3.5 text-[#2563eb]" />
                {v3Data.brand.college}
              </span>
              <a
                href={v3Data.brand.orgUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white border border-[#e5e4de] px-3.5 py-1.5 text-xs font-medium text-[#27272a] hover:border-[#a1a1aa] shadow-sm transition-colors"
              >
                <Building2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Founder · {v3Data.brand.org}</span>
                <ArrowUpRight className="w-3 h-3 text-[#71717a]" />
              </a>
            </div>
          </motion.div>

          <div className="lg:col-span-5 grid grid-cols-3 lg:grid-cols-1 gap-3.5">
            {v3Data.about.stats.map(({ value, label }, idx) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.42, delay: idx * 0.06, ease: EASE_OUT }}
                className="v3-card v3-card-interactive p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
              >
                <span className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111113]">
                  {value}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717a]">
                  {label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
