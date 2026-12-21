import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Check,
  Copy,
  FolderGit2,
  Mail,
  MessageSquare,
} from 'lucide-react'

import { DropHoverText, InteractiveSurfaceCard, KineticWordmark } from './V3MotionText'
import { CURRENT_YEAR, v3Data } from './v3Data'
import { EASE_OUT, dropInProps } from './v3Motion'

type V3ContactProps = {
  onNavigateHome: () => void
}

function ContactIcon({ id }: { id: string }) {
  const cls = 'w-4 h-4 transition-transform duration-200 group-hover:scale-110'
  if (id === 'github') return <FolderGit2 className={cls} />
  if (id === 'kryinlabs') return <Building2 className={cls} />
  if (id === 'email') return <Mail className={cls} />
  return <MessageSquare className={cls} />
}

export default function V3Contact({ onNavigateHome }: V3ContactProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedId(id)
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1600)
    } catch {
      // ignore
    }
  }

  return (
    <section id="v3-contact" className="relative z-10 scroll-mt-20 pt-24 pb-12 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <motion.span {...dropInProps(0, 12, 0.36)} className="v3-eyebrow mb-4">
            <span className="v3-eyebrow-dot" />
            Get in Touch
          </motion.span>
          <h2 className="font-display font-bold text-[clamp(3rem,10vw,7.5rem)] leading-[0.9] tracking-[-0.045em] text-[#111113] flex justify-center">
            <KineticWordmark text="Let's build" accentChar="." mode="view" />
          </h2>
          <motion.p {...dropInProps(1, 14, 0.42)} className="mt-5 text-[#52525b] text-base max-w-lg mx-auto">
            Building an AI workflow, full-stack product, developer tool, or hackathon project? Reach out directly.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {v3Data.contact.map((item, idx) => {
            const isCopied = copiedId === item.id
            return (
              <motion.div key={item.id} {...dropInProps(idx, 20, 0.44)}>
                <InteractiveSurfaceCard className="v3-card v3-card-interactive p-6 min-h-[190px] h-full">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="v3-icon-badge w-9 h-9 rounded-xl bg-[#f5f4f0] border border-[#e6e4de] flex items-center justify-center text-[#111113]">
                        <ContactIcon id={item.id} />
                      </span>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith('http') ? '_blank' : undefined}
                          rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                          className="text-[#71717a] group-hover:text-[#2563eb] transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-label={`Open ${item.label}`}
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      ) : null}
                    </div>

                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717a] mb-1">
                      {item.label}
                    </div>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                        className="font-sans text-[15px] font-semibold tracking-[-0.015em] text-[#111113] hover:text-[#2563eb] transition-colors break-all block"
                      >
                        <DropHoverText text={item.display} accentClassName="text-[#2563eb]" />
                      </a>
                    ) : (
                      <span className="font-sans text-[15px] font-semibold tracking-[-0.015em] text-[#111113] break-all block">
                        <DropHoverText text={item.display} accentClassName="text-[#2563eb]" />
                      </span>
                    )}
                  </div>

                  {/* Morphing Copy -> Check Button */}
                  <button
                    type="button"
                    onClick={() => handleCopy(item.id, item.copyText)}
                    className="mt-5 w-full v3-btn v3-btn-ghost !py-2 !rounded-xl !text-xs"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {isCopied ? (
                        <motion.span
                          key="copied"
                          initial={{ opacity: 0, scale: 0.9, filter: 'blur(2px)' }}
                          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                          exit={{ opacity: 0, scale: 0.9, filter: 'blur(2px)' }}
                          transition={{ duration: 0.16, ease: EASE_OUT }}
                          className="inline-flex items-center gap-1.5 text-emerald-700"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied</span>
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ opacity: 0, scale: 0.9, filter: 'blur(2px)' }}
                          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                          exit={{ opacity: 0, scale: 0.9, filter: 'blur(2px)' }}
                          transition={{ duration: 0.16, ease: EASE_OUT }}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Copy className="w-3.5 h-3.5 text-[#71717a]" />
                          <span>{item.cta}</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </InteractiveSurfaceCard>
              </motion.div>
            )
          })}
        </div>

        <footer className="border-t border-[#e6e4de] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#71717a]">
          <div className="flex items-center gap-2.5">
            <span className="font-display font-bold text-base text-[#111113]">
              ARTH<span className="text-[#2563eb]">.</span>
            </span>
            <span>·</span>
            <span>© {CURRENT_YEAR} Arth (Narco) · {v3Data.brand.location}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-medium">
            <button
              type="button"
              onClick={onNavigateHome}
              className="v3-roll-trigger group inline-flex items-center gap-1 text-[#27272a] hover:text-[#2563eb] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
              <DropHoverText text="Dark v1 Homepage (/)" accentClassName="text-[#2563eb]" />
            </button>
            <a
              href="https://github.com/ArthOfficial"
              target="_blank"
              rel="noreferrer"
              className="v3-roll-trigger hover:text-[#111113] transition-colors"
            >
              <DropHoverText text="GitHub" accentClassName="text-[#111113]" />
            </a>
            <a
              href="https://github.com/Kryin-Labs"
              target="_blank"
              rel="noreferrer"
              className="v3-roll-trigger hover:text-[#111113] transition-colors"
            >
              <DropHoverText text="KryinLabs" accentClassName="text-[#111113]" />
            </a>
          </div>
        </footer>
      </div>
    </section>
  )
}
