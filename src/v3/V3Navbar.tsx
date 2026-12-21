import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Menu, Moon, X } from 'lucide-react'

import { DropHoverText } from './V3MotionText'
import { v3Data } from './v3Data'
import { EASE_OUT, SPRING_SNAPPY } from './v3Motion'

type V3NavbarProps = {
  onNavigateHome: () => void
}

export default function V3Navbar({ onNavigateHome }: V3NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [hoveredHref, setHoveredHref] = useState<string | null>(null)
  const [activeHref, setActiveHref] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 20)

      if (y < 240) {
        setActiveHref(null)
        return
      }

      const sections = v3Data.navLinks.map((l) => l.href.slice(1))
      let found: string | null = null
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.getBoundingClientRect().top <= 180) {
          found = `#${sections[i]}`
          break
        }
      }
      setActiveHref(found)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    const onOutsideClick = (e: MouseEvent) => {
      if (mobileOpen && headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onOutsideClick)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onOutsideClick)
    }
  }, [mobileOpen])

  const pillTarget = hoveredHref ?? activeHref

  return (
    <motion.header
      ref={headerRef}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: EASE_OUT }}
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,box-shadow] duration-200 ${
        scrolled
          ? 'bg-white/88 backdrop-blur-xl border-b border-[#e6e4de] shadow-[0_1px_16px_rgba(17,17,19,0.04)]'
          : 'bg-[#faf9f6]/75 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto h-16 px-5 sm:px-8 flex md:grid md:grid-cols-[1fr_auto_1fr] items-center justify-between gap-4">
        {/* Left: Brand Mark */}
        <div className="flex items-center justify-start">
          <a
            href="#v3-top"
            onClick={() => {
              setActiveHref(null)
              setMobileOpen(false)
            }}
            className="v3-roll-trigger inline-flex items-center gap-2.5 group rounded-lg py-1 pr-2"
          >
            <span className="w-8 h-8 rounded-[10px] bg-[#111113] flex items-center justify-center shadow-xs transition-transform duration-200 group-hover:-translate-y-0.5 group-active:scale-95">
              <svg width="15" height="15" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <polygon points="15,5 18.2,5 11,26 7,26" fill="#FFFFFF" />
                <polygon points="18.6,8.5 25,26 21,26 16.2,13.5" fill="#D4D4D8" />
                <circle cx="16" cy="23.5" r="2.2" fill="#3B82F6" />
              </svg>
            </span>
            <span className="font-display font-bold text-[15px] tracking-[-0.02em] text-[#111113] inline-flex items-baseline">
              <DropHoverText text="ARTH" accentClassName="text-[#2563eb]" />
              <span className="text-[#2563eb]">.</span>
            </span>
          </a>
        </div>

        {/* Center: Clean Flying-Pill Navigation */}
        <nav
          className="hidden md:flex items-center gap-0.5 rounded-full bg-[#f3f2ee]/90 border border-[#e6e4de] p-1"
          aria-label="Primary"
          onMouseLeave={() => setHoveredHref(null)}
        >
          {v3Data.navLinks.map(({ href, label }) => {
            const isHighlighted = pillTarget === href
            const isCurrent = activeHref === href
            return (
              <a
                key={href}
                href={href}
                aria-current={isCurrent ? 'page' : undefined}
                onMouseEnter={() => setHoveredHref(href)}
                onClick={() => setActiveHref(href)}
                className="v3-roll-trigger relative px-3.5 py-1.5 rounded-full text-[13px] font-medium text-[#52525b] hover:text-[#111113] transition-colors duration-150"
              >
                {isHighlighted ? (
                  <motion.span
                    layoutId="v3-nav-pill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-full bg-white border border-[#e3e1da] shadow-[0_1px_3px_rgba(17,17,19,0.06)]"
                  />
                ) : null}
                <span className={`relative z-10 ${isHighlighted ? 'text-[#111113]' : ''}`}>
                  <DropHoverText text={label} accentClassName="text-[#111113]" />
                </span>
              </a>
            )
          })}
        </nav>

        {/* Right: Quiet Theme Switch + Primary Contact CTA */}
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onNavigateHome}
            className="v3-roll-trigger group hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#e3e1da] bg-white px-3 py-1.5 text-xs font-medium text-[#52525b] hover:text-[#111113] hover:border-[#c8c5bc] active:scale-[0.97] transition-[transform,color,border-color] duration-150"
            title="Switch to Dark v1 Homepage (/)"
          >
            <Moon className="w-3.5 h-3.5 text-[#71717a] transition-transform duration-200 group-hover:-rotate-12 group-hover:text-[#111113]" />
            <DropHoverText text="Dark v1" accentClassName="text-[#111113]" />
          </button>

          <a
            href="#v3-contact"
            className="v3-roll-trigger group hidden sm:inline-flex v3-btn v3-btn-primary !py-2 !px-4 !text-xs"
          >
            <DropHoverText text="Get in Touch" />
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden w-9 h-9 rounded-full border border-[#e3e1da] bg-white flex items-center justify-center text-[#111113] active:scale-95 transition-transform"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Clean Full-Width Mobile Navigation Sheet */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            style={{ transformOrigin: 'top center' }}
            className="md:hidden border-t border-[#e6e4de] bg-white/96 backdrop-blur-xl shadow-[0_20px_40px_-20px_rgba(17,17,19,0.14)]"
          >
            <div className="max-w-6xl mx-auto px-5 py-4 flex flex-col gap-1">
              {v3Data.navLinks.map(({ href, label }) => {
                const isActive = activeHref === href
                return (
                  <a
                    key={href}
                    href={href}
                    onClick={() => {
                      setActiveHref(href)
                      setMobileOpen(false)
                    }}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#f4f3ef] text-[#111113]'
                        : 'text-[#52525b] hover:bg-[#f7f6f2] hover:text-[#111113]'
                    }`}
                  >
                    <span>{label}</span>
                    {isActive ? <span className="h-1.5 w-1.5 rounded-full bg-[#2563eb]" /> : null}
                  </a>
                )
              })}

              <div className="mt-3 pt-3 border-t border-[#ecebe6] flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onNavigateHome()
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#dfddd6] bg-[#faf9f6] py-2.5 px-3 text-xs font-medium text-[#27272a] active:scale-[0.97] transition-transform"
                >
                  <Moon className="w-3.5 h-3.5 text-[#71717a]" />
                  <span>Dark v1</span>
                </button>
                <a
                  href="#v3-contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 v3-btn v3-btn-primary !py-2.5 !px-3 !text-xs"
                >
                  <span>Get in Touch</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  )
}
