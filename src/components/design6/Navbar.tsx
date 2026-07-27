import { useEffect } from 'react'

import { portfolioData } from '../../data/portfolio'

export default function Navbar() {

  useEffect(() => {
    const nav = document.querySelector('nav')!
    const onScroll = () => {
      if (window.scrollY > 60) nav.classList.add('nav-glass')
      else                      nav.classList.remove('nav-glass')
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-8 py-8 flex justify-between items-center mix-blend-difference">
      <div className="flex items-center gap-4">
        <a href="#" className="font-display font-bold text-2xl tracking-tighter hover-magnet" data-magnet="20">
          {portfolioData.brand.logo}
          <span className="text-accent">.</span>
        </a>
      </div>

      <div className="hidden md:flex gap-12">
        {portfolioData.navLinks.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            className="font-mono text-xs uppercase tracking-widest text-white/70 hover:text-white transition-colors relative group"
          >
            {label}
            <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-accent transition-all duration-300 group-hover:w-full" />
          </a>
        ))}
      </div>

      <a
        href="#contact"
        className="hidden md:block px-6 py-2 border border-white/20 rounded-full font-mono text-xs uppercase hover:bg-white hover:text-black transition-all duration-300 hover-magnet"
      >
        Let's Talk
      </a>
    </nav>
  )
}
