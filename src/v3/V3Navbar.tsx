import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowUpRight, Menu, X } from 'lucide-react'

import { v3Data } from './v3Data'
import { EASE_OUT, SPRING_SNAPPY } from './v3Motion'

type V3NavbarProps = {
  onNavigateHome: () => void
}

export default function V3Navbar({ onNavigateHome }: V3NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [hoveredHref, setHoveredHref] = useState<string | null>(null)
  const [activeHref, setActiveHref] = useState<string>('#v3-about')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28)
      const sections = v3Data.navLinks.map((l) => l.href.slice(1))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveHref(`#${sections[i]}`)
          break
        }
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const pillTarget = hoveredHref ?? activeHref

  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36, ease: EASE_OUT }}
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none"
    >
      <div
        className={`pointer-events-auto max-w-6xl mx-auto h-14 px-3 sm:px-4 rounded-full flex items-center justify-between gap-3 transition-[background-color,border-color,box-shadow] duration-200 ${
          scrolled
            ? 'bg-white/88 backdrop-blur-xl border border-[#e5e4de] shadow-[0_8px_30px_-10px_rgba(17,17,19,0.12)]'
            : 'bg-white/70 backdrop-blur-md border border-[#ecebe6]'
        }`}
      >
        {/* Brand */}
        <a href="#v3-top" className="inline-flex items-center gap-2.5 pl-1.5 group">
          <span className="w-8 h-8 rounded-full bg-[#111113] flex items-center justify-center shadow-sm transition-transform duration-150 group-active:scale-95">
            <svg width="15" height="15" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <polygon points="15,5 18.2,5 11,26 7,26" fill="#FFFFFF" />
              <polygon points="18.6,8.5 25,26 21,26 16.2,13.5" fill="#D4D4D8" />
              <circle cx="16" cy="23.5" r="2.2" fill="#3B82F6" />
            </svg>
          </span>
          <span className="font-display font-bold text-base tracking-tight text-[#111113]">
            ARTH<span className="text-[#2563eb]">.</span>
          </span>
          <span className="hidden sm:inline-flex items-center rounded-full bg-[#f3f2ee] border border-[#e4e2dc] px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#52525b]">
            v3
          </span>
        </a>

        {/* Flying Pill Navigation */}
        <nav
          className="hidden md:flex items-center gap-1"
          aria-label="Primary"
          onMouseLeave={() => setHoveredHref(null)}
        >
          {v3Data.navLinks.map(({ href, label }) => {
            const isHighlighted = pillTarget === href
            return (
              <a
                key={href}
                href={href}
                onMouseEnter={() => setHoveredHref(href)}
                onClick={() => setActiveHref(href)}
                className="relative px-3.5 py-1.5 rounded-full text-[13px] font-medium text-[#52525b] hover:text-[#111113] transition-colors duration-150"
              >
                {isHighlighted ? (
                  <motion.span
                    layoutId="v3-nav-pill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-full bg-[#f1f0eb] border border-[#e3e1da]"
                  />
                ) : null}
                <span className={`relative z-10 ${isHighlighted ? 'text-[#111113]' : ''}`}>
                  {label}
                </span>
              </a>
            )
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onNavigateHome}
            className="v3-btn v3-btn-ghost !py-1.5 !px-3 !text-xs"
            title="Switch to Dark v1 Homepage (/)"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Dark v1</span>
          </button>

          <a
            href="#v3-contact"
            className="hidden sm:inline-flex v3-btn v3-btn-primary !py-1.5 !px-4 !text-xs"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden w-9 h-9 rounded-full border border-[#e3e1da] bg-white flex items-center justify-center text-[#111113] active:scale-95 transition-transform"
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Origin-aware Mobile Menu (drops from top-right trigger) */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            style={{ transformOrigin: 'top right' }}
            className="pointer-events-auto md:hidden mt-2 max-w-6xl mx-auto v3-popover p-3 flex flex-col gap-1"
          >
            {v3Data.navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-[#27272a] hover:bg-[#f4f3ef] transition-colors"
              >
                {label}
              </a>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  )
}
