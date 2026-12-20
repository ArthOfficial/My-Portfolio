import { useState } from 'react'

import { CURRENT_YEAR, v3Data } from './v3Data'

type V3ContactProps = {
  onNavigateHome: () => void
}

export default function V3Contact({ onNavigateHome }: V3ContactProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedId(id)
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1600)
    } catch {
      // Clipboard blocked in insecure context
    }
  }

  return (
    <section id="v3-contact" className="relative z-10 pt-28 pb-12 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 v3-reveal">
          <span className="v3-kicker mb-6">05 · Contact</span>
          <h2 className="font-outfit font-black text-[clamp(3.6rem,13vw,11rem)] leading-[0.86] tracking-[-0.045em] text-white">
            LET&apos;S
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-cyan-300 to-white">
              BUILD.
            </span>
          </h2>
          <p className="mt-6 text-slate-400 text-base sm:text-lg max-w-xl mx-auto font-light">
            Have an AI workflow, full-stack product, developer tool, or hackathon idea worth shipping? Reach out directly.
          </p>
        </div>

        {/* 4 Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14 v3-reveal">
          {v3Data.contact.map((item) => (
            <div key={item.id} className="v3-card p-6 flex flex-col justify-between min-h-[190px]">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-emerald-300">
                    {item.label}
                  </span>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                      className="font-mono text-xs text-slate-400 hover:text-white transition-colors"
                      aria-label={`Open ${item.label}`}
                    >
                      ↗
                    </a>
                  ) : null}
                </div>

                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="font-display text-lg font-bold text-white hover:text-emerald-300 transition-colors break-all block"
                  >
                    {item.display}
                  </a>
                ) : (
                  <div className="font-display text-lg font-bold text-white break-all">
                    {item.display}
                  </div>
                )}
                <p className="text-xs text-slate-500 mt-1.5">{item.sub}</p>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(item.id, item.copyText)}
                className="mt-5 w-full v3-btn v3-btn-ghost !py-2 !rounded-xl !text-[10px]"
              >
                {copiedId === item.id ? '✓ Copied' : item.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Footer */}
        <footer className="border-t border-white/10 pt-10 flex flex-col sm:flex-row items-center justify-between gap-6 font-mono text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <span className="font-display font-bold text-lg text-white">
              ARTH<span className="text-emerald-400">.</span>
            </span>
            <span>·</span>
            <span>© {CURRENT_YEAR} Arth (Narco) · {v3Data.brand.location}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={onNavigateHome}
              className="text-slate-300 hover:text-emerald-300 transition-colors uppercase tracking-wider text-[11px]"
            >
              Compare with Current Homepage (/)
            </button>
            <a
              href="https://github.com/ArthOfficial"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors uppercase tracking-wider text-[11px]"
            >
              GitHub
            </a>
            <a
              href="https://github.com/Kryin-Labs"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors uppercase tracking-wider text-[11px]"
            >
              KryinLabs
            </a>
          </div>
        </footer>
      </div>
    </section>
  )
}
