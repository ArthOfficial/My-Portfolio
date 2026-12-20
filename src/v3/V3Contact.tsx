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

import { CURRENT_YEAR, v3Data } from './v3Data'
import { EASE_OUT } from './v3Motion'

type V3ContactProps = {
  onNavigateHome: () => void
}

function ContactIcon({ id }: { id: string }) {
  const cls = 'w-4 h-4 text-[#111113]'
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
    <section id="v3-contact" className="relative z-10 pt-24 pb-12 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="text-center mb-14"
        >
          <span className="v3-eyebrow mb-4">
            <span className="v3-eyebrow-dot" />
            Get in Touch
          </span>
          <h2 className="font-display font-bold text-[clamp(3rem,10vw,7.5rem)] leading-[0.9] tracking-[-0.045em] text-[#111113]">
            Let&apos;s build<span className="text-[#2563eb]">.</span>
          </h2>
          <p className="mt-5 text-[#52525b] text-base max-w-lg mx-auto">
            Building an AI workflow, full-stack product, developer tool, or hackathon project? Reach out directly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {v3Data.contact.map((item, idx) => {
            const isCopied = copiedId === item.id
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: idx * 0.05, ease: EASE_OUT }}
                className="v3-card v3-card-interactive p-6 flex flex-col justify-between min-h-[185px]"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-9 h-9 rounded-xl bg-[#f5f4f0] border border-[#e6e4de] flex items-center justify-center">
                      <ContactIcon id={item.id} />
                    </span>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                        className="text-[#71717a] hover:text-[#111113] transition-colors"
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
                      className="font-display text-[15px] font-bold text-[#111113] hover:text-[#2563eb] transition-colors break-all block"
                    >
                      {item.display}
                    </a>
                  ) : (
                    <span className="font-display text-[15px] font-bold text-[#111113] break-all block">
                      {item.display}
                    </span>
                  )}
                </div>

                {/* Morphing Copy -> Check Button (blur + scale transition per emil-design-eng) */}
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
              className="inline-flex items-center gap-1 text-[#27272a] hover:text-[#2563eb] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Dark v1 Homepage (/)</span>
            </button>
            <a
              href="https://github.com/ArthOfficial"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#111113] transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://github.com/Kryin-Labs"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#111113] transition-colors"
            >
              KryinLabs
            </a>
          </div>
        </footer>
      </div>
    </section>
  )
}
