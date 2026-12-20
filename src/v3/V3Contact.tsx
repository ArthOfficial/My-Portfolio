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
      // ignore
    }
  }

  return (
    <section id="v3-contact" className="relative z-10 pt-32 pb-12 px-6 md:px-12 bg-[#030303]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 v3-reveal">
          <h2 className="font-outfit font-black text-[clamp(4rem,14vw,12rem)] leading-[0.82] tracking-tighter text-white hover:scale-[1.02] transition-transform duration-500">
            LET&apos;S
            <br />
            BUILD
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16 v3-reveal">
          {v3Data.contact.map((item) => (
            <div
              key={item.id}
              className="v3-panel p-7 flex flex-col justify-between min-h-[180px]"
            >
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/40 mb-4">
                  {item.label}
                </div>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="font-display text-lg font-bold text-white hover:text-[#8B5CF6] transition-colors break-all block"
                  >
                    {item.display}
                  </a>
                ) : (
                  <span className="font-display text-lg font-bold text-white break-all block">
                    {item.display}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleCopy(item.id, item.copyText)}
                className="mt-6 self-start font-mono text-[11px] uppercase tracking-wider border border-white/20 rounded-md px-3 py-1.5 text-white/80 hover:bg-white hover:text-black transition-colors active:scale-95"
              >
                {copiedId === item.id ? 'Copied!' : item.cta}
              </button>
            </div>
          ))}
        </div>

        <div className="flex justify-center mb-16 v3-reveal">
          <div className="inline-flex items-center gap-3.5 px-7 py-3.5 rounded-full border border-white/10 bg-white/[0.02]">
            <span className="h-2 w-2 rounded-full bg-[#22c55e] shadow-[0_0_10px_#22c55e]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/55">
              {v3Data.brand.availability}
            </span>
          </div>
        </div>

        <footer className="border-t border-white/10 pt-10 flex flex-col sm:flex-row items-center justify-between gap-6 font-mono text-xs text-white/30 uppercase tracking-widest">
          <div className="flex items-center gap-3">
            <span className="font-display font-bold text-xl text-white tracking-tighter">
              ARTH<span className="text-[#6D28D9]">.</span>
            </span>
            <span>© {CURRENT_YEAR} Arth / Narco</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onNavigateHome}
              className="text-white/60 hover:text-white transition-colors"
            >
              View Current Homepage (/)
            </button>
            <a
              href="https://github.com/ArthOfficial"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://github.com/Kryin-Labs"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              KryinLabs
            </a>
          </div>
        </footer>
      </div>
    </section>
  )
}
