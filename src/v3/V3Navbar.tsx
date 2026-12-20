import { useEffect, useState } from 'react'

import { v3Data } from './v3Data'

type V3NavbarProps = {
  onNavigateHome: () => void
}

function formatIstClock() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date())
  } catch {
    return 'IST'
  }
}

export default function V3Navbar({ onNavigateHome }: V3NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [istTime, setIstTime] = useState(formatIstClock)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const timer = window.setInterval(() => setIstTime(formatIstClock()), 30_000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <header className={`v3-nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3.5">
          <a
            href="#v3-top"
            className="inline-flex items-center gap-2.5 group focus:outline-none"
            aria-label="Arth Portfolio v3"
          >
            {/* Geometric A brand mark */}
            <span className="w-8 h-8 rounded-lg bg-[#0d141d] border border-white/15 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
              <svg width="16" height="16" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <polygon points="15,5 18,5 11,26 7,26" fill="#F8FAFC" />
                <polygon points="18.5,8.5 25,26 21,26 16.2,13.5" fill="#CBD5E1" />
                <polygon points="16,20.5 18.4,23.5 16,26.5 13.6,23.5" fill="#10B981" />
              </svg>
            </span>
            <span className="font-display font-bold text-xl tracking-tight text-white">
              ARTH<span className="text-emerald-400">.</span>
            </span>
          </a>

          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-300">
            v3 Preview
          </span>
        </div>

        {/* Center Nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {v3Data.navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="font-mono text-xs uppercase tracking-[0.16em] text-slate-400 hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-emerald-400 hover:after:w-full after:transition-all after:duration-200"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <span className="hidden lg:inline-flex items-center gap-2 font-mono text-[11px] text-slate-400 pr-2 border-r border-white/10">
            <span className="relative flex h-2 w-2">
              <span className="v3-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            IN · {istTime}
          </span>

          <button
            type="button"
            onClick={onNavigateHome}
            className="v3-btn v3-btn-ghost !py-2 !px-3.5 !text-[10px]"
            title="Switch back to current homepage (/)"
          >
            ← Current (/)
          </button>

          <a
            href="#v3-contact"
            className="hidden sm:inline-flex v3-btn v3-btn-primary !py-2 !px-4 !text-[10px]"
          >
            Let&apos;s Talk
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden w-9 h-9 rounded-lg border border-white/15 bg-white/5 flex items-center justify-center text-white"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen ? (
        <div className="md:hidden border-t border-white/10 bg-[#05070a]/95 backdrop-blur-xl px-6 py-5 flex flex-col gap-4">
          {v3Data.navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="font-mono text-xs uppercase tracking-[0.2em] text-slate-300 hover:text-emerald-300 py-1"
            >
              {label}
            </a>
          ))}
        </div>
      ) : null}
    </header>
  )
}
