import { useEffect, useState } from 'react'

import { v3Data } from './v3Data'

type V3NavbarProps = {
  onNavigateHome: () => void
}

export default function V3Navbar({ onNavigateHome }: V3NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`v3-nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <a href="#v3-top" className="font-display font-bold text-2xl tracking-tighter text-white">
            ARTH<span className="text-[#6D28D9]">.</span>
          </a>
          <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.22em] text-white/35 border border-white/10 rounded-full px-2.5 py-0.5">
            v3
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-10" aria-label="Primary">
          {v3Data.navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="font-mono text-xs uppercase tracking-widest text-white/60 hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#6D28D9] hover:after:w-full after:transition-all after:duration-200"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onNavigateHome}
            className="v3-btn v3-btn-ghost !py-2 !px-3.5 !text-[10px]"
            title="Return to current homepage"
          >
            ← Current
          </button>

          <a
            href="#v3-contact"
            className="hidden sm:inline-flex v3-btn v3-btn-primary !py-2 !px-5 !text-[10px]"
          >
            Let&apos;s Talk
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white text-sm"
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="md:hidden border-t border-white/10 bg-[#030303]/95 backdrop-blur-xl px-6 py-5 flex flex-col gap-4">
          {v3Data.navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="font-mono text-xs uppercase tracking-[0.22em] text-white/70 hover:text-white py-1"
            >
              {label}
            </a>
          ))}
        </div>
      ) : null}
    </header>
  )
}
