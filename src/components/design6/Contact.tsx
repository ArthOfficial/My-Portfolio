import { useMemo, useState } from 'react'

import { CURRENT_YEAR, portfolioData } from '../../data/portfolio'

export default function Contact() {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const contacts = useMemo(
    () => [
      {
        id: 'github',
        icon: (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="text-white/60">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
          </svg>
        ),
        label: portfolioData.contact.github.label,
        display: portfolioData.contact.github.display,
        href: portfolioData.contact.github.href,
        copyText: portfolioData.contact.github.copyText,
        btnLabel: 'Copy Link',
        btnHover: 'hover:bg-white hover:text-black',
      },
      {
        id: 'discord',
        icon: (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="#5865F2">
            <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03z" />
          </svg>
        ),
        label: portfolioData.contact.discord.label,
        display: portfolioData.contact.discord.display,
        href: null,
        copyText: portfolioData.contact.discord.copyText,
        btnLabel: 'Copy User',
        btnHover: 'hover:bg-[#5865F2] hover:border-[#5865F2] hover:text-white',
      },
      {
        id: 'email',
        icon: (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
          </svg>
        ),
        label: portfolioData.contact.email.label,
        display: portfolioData.contact.email.display,
        href: portfolioData.contact.email.href,
        copyText: portfolioData.contact.email.copyText,
        btnLabel: 'Copy Email',
        btnHover: 'hover:bg-white hover:text-black',
      },
    ],
    [],
  )

  const handleCopy = async (id: string, value: string) => {
    await navigator.clipboard.writeText(value)
    setCopiedId(id)
    window.setTimeout(() => setCopiedId(null), 1600)
  }

  return (
    <section id="contact" className="relative min-h-screen flex flex-col items-center justify-center bg-void z-20 overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-radial from-accent/10 to-transparent opacity-30" />

      <div className="relative z-10 text-center mb-24 fx-up">
        <h2 className="font-outfit font-black text-[15vw] leading-[0.8] tracking-tighter mix-blend-difference hover:scale-105 transition-transform duration-700 cursor-none">
          LET&apos;S
          <br />
          BUILD
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl px-6 relative z-10 mb-24 fx-stagger">
        {contacts.map(({ id, icon, label, display, href, copyText, btnLabel, btnHover }) => (
          <div
            key={id}
            className="group relative p-8 border border-white/10 rounded-2xl bg-white/5 hover:bg-white/10 transition-all duration-500 overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>

            <div className="mb-6">{icon}</div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-white/50 mb-4">{label}</h3>

            {href ? (
              <a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                className="font-display text-xl sm:text-2xl font-bold block mb-4 truncate"
              >
                {display}
              </a>
            ) : (
              <span className="font-display text-xl sm:text-2xl font-bold block mb-4 truncate">{display}</span>
            )}

            <button
              onClick={() => handleCopy(id, copyText)}
              className={`text-xs font-mono border border-white/20 rounded px-3 py-1 transition-colors ${btnHover}`}
            >
              {copiedId === id ? 'Copied!' : btnLabel}
            </button>
          </div>
        ))}
      </div>

      <div className="w-full max-w-5xl px-6 mb-16 fx-up" style={{ transitionDelay: '0.3s' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, padding: '16px 32px', border: '1px solid rgba(34,197,94,0.2)', borderRadius: 99, background: 'rgba(34,197,94,0.04)' }}>
          <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 10px #22c55e' }} />
          <span style={{ fontFamily: "'Space Grotesk',monospace", fontSize: '0.68rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>
            {portfolioData.contact.availability}
          </span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(34,197,94,0.6)" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>
      </div>

      <footer className="w-full border-t border-white/5 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
            <div>
              <div className="font-display font-bold text-2xl tracking-tighter mb-3">
                {portfolioData.brand.logo}
                <span style={{ color: '#6D28D9' }}>.</span>
              </div>
              <div
                style={{
                  fontFamily: "'Space Grotesk',monospace",
                  fontSize: '0.65rem',
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.25)',
                }}
              >
                {portfolioData.brand.role}
              </div>
              <div className="india-bar w-16 mt-4" />
            </div>

            <div className="grid grid-cols-2 gap-x-20 gap-y-3">
              {[
                { href: '#about', label: 'About' },
                { href: portfolioData.contact.github.href, label: 'GitHub', external: true },
                { href: '#work', label: 'Work' },
                { href: '#contact', label: 'Contact' },
              ].map(({ href, label, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  className="hover:text-white transition-colors"
                  style={{
                    fontFamily: "'Space Grotesk',monospace",
                    fontSize: '0.65rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.3)',
                  }}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center text-white/20 font-mono text-xs uppercase tracking-widest border-t border-white/5 pt-8">
            <p>Copyright {CURRENT_YEAR} Arth / Narco. All rights reserved.</p>
            <p className="mt-4 md:mt-0 flex items-center gap-2">
              Designed and built with{' '}
              <svg width="10" height="10" viewBox="0 0 24 24" fill="#6D28D9">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>{' '}
              in India
            </p>
          </div>
        </div>
      </footer>
    </section>
  )
}
