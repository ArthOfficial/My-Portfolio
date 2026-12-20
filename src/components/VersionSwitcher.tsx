import { useEffect, useRef, useState } from 'react'

import type { PortfolioVersion } from '../data/portfolio'
import { VERSION_OPTIONS } from '../data/portfolio'

type VersionSwitcherProps = {
  currentVersion: PortfolioVersion
  onChange: (version: PortfolioVersion) => void
  onOpenV3?: () => void
  theme?: PortfolioVersion
}

export default function VersionSwitcher({
  currentVersion,
  onChange,
  onOpenV3,
  theme = 'default',
}: VersionSwitcherProps) {
  const [open, setOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const currentLabel =
    VERSION_OPTIONS.find((option) => option.id === currentVersion)?.shortLabel ?? 'v1.0'

  return (
    <div
      className="relative version-switcher"
      data-theme={theme}
      ref={dropdownRef}
    >
      <button
        onClick={() => setOpen((value) => !value)}
        className="version-btn group"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="version-dot" />
        <span className="version-kicker">Version</span>
        <span className="font-mono text-[10px] uppercase tracking-widest">{currentLabel}</span>
        <svg
          className={`h-3 w-3 transition-all duration-300 ${open ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <div className={`version-dropdown ${open ? 'version-dropdown-open' : ''}`}>
        {onOpenV3 ? (
          <button
            onClick={() => {
              onOpenV3()
              setOpen(false)
            }}
            className="version-option"
            role="option"
            aria-selected={false}
            style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', marginBottom: 4, paddingBottom: 8 }}
          >
            <span className="version-option-dot" style={{ background: '#10b981', boxShadow: '0 0 8px #10b981' }} />
            <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color: '#6ee7b7' }}>
              New /v3
            </span>
            <span className="ml-auto font-mono text-[8px] uppercase tracking-widest" style={{ color: '#34d399' }}>
              preview ↗
            </span>
          </button>
        ) : null}
        {VERSION_OPTIONS.map((option) => (
          <button
            key={option.id}
            onClick={() => {
              onChange(option.id)
              setOpen(false)
            }}
            className={`version-option ${option.id === currentVersion ? 'version-option-active' : ''}`}
            role="option"
            aria-selected={option.id === currentVersion}
          >
            <span
              className={`version-option-dot ${option.id === currentVersion ? 'version-option-dot-active' : ''}`}
            />
            <span className="font-mono text-[10px] uppercase tracking-widest">
              {option.label}
            </span>
            {option.id === currentVersion ? (
              <span className="ml-auto font-mono text-[8px] uppercase tracking-widest">
                current
              </span>
            ) : null}
          </button>
        ))}
      </div>
    </div>
  )
}
