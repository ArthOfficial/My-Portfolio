import { useTheme } from '../context/ThemeContext'

interface ThemeToggleProps {
  className?: string
  showLabel?: boolean
  variant?: 'pill' | 'icon' | 'compact'
}

export default function ThemeToggle({ className = '', showLabel = false, variant = 'pill' }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  if (variant === 'icon') {
    return (
      <button
        onClick={toggleTheme}
        aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        className={`theme-toggle-btn hover-magnet relative p-2.5 rounded-full border border-white/10 dark:border-white/10 light:border-black/15 bg-white/5 dark:bg-white/5 light:bg-black/5 hover:bg-white/15 dark:hover:bg-white/15 light:hover:bg-black/10 transition-all duration-300 flex items-center justify-center text-current ${className}`}
        data-magnet="15"
      >
        <div className="relative w-5 h-5 flex items-center justify-center">
          {/* Sun Icon */}
          <svg
            className={`w-5 h-5 text-amber-500 absolute transition-all duration-500 transform ${
              isDark ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="5" fill="currentColor" fillOpacity="0.2" />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42m12.72-12.72l1.42-1.42"
            />
          </svg>

          {/* Moon Icon */}
          <svg
            className={`w-5 h-5 text-violet-400 absolute transition-all duration-500 transform ${
              isDark ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="currentColor"
              fillOpacity="0.2"
              d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
            />
          </svg>
        </div>
      </button>
    )
  }

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className={`theme-toggle-btn hover-magnet group relative inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border transition-all duration-300 shadow-sm ${
        isDark
          ? 'bg-white/10 border-white/15 text-white hover:bg-white/20 hover:border-violet-500/50'
          : 'bg-black/5 border-black/15 text-slate-800 hover:bg-black/10 hover:border-violet-600/50'
      } ${className}`}
      data-magnet="15"
    >
      <div className="relative w-4 h-4 flex items-center justify-center">
        {/* Sun Icon */}
        <svg
          className={`w-4 h-4 text-amber-500 transition-all duration-500 transform ${
            isDark ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="4" fill="currentColor" fillOpacity="0.25" />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"
          />
        </svg>

        {/* Moon Icon */}
        <svg
          className={`w-4 h-4 text-violet-400 absolute transition-all duration-500 transform ${
            isDark ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="currentColor"
            fillOpacity="0.25"
            d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
          />
        </svg>
      </div>

      <span className="font-mono text-[10px] uppercase tracking-wider font-medium">
        {isDark ? 'Dark' : 'Light'}
      </span>

      {showLabel && (
        <span className="text-[10px] font-mono text-violet-400 group-hover:underline">
          Theme
        </span>
      )}
    </button>
  )
}
