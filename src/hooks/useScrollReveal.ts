import { useEffect } from 'react'

/**
 * Attaches an IntersectionObserver to all elements matching the
 * fx-* and reveal-* selectors and adds the `.on` / `.active` class
 * once they enter the viewport.
 */
export function useScrollReveal(seed?: string) {
  useEffect(() => {
    const fxObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('on')
            // animate skill bars
            e.target
              .querySelectorAll<HTMLElement>('.skill-fill[data-w]')
              .forEach((b) => {
                b.style.width = b.dataset.w ?? '0'
              })
          }
        })
      },
      { threshold: 0.12 },
    )

    const legacyObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('active')
        })
      },
      { threshold: 0.1 },
    )

    document
      .querySelectorAll('.fx-up,.fx-left,.fx-right,.fx-zoom,.fx-pop,.fx-clip,.fx-stagger')
      .forEach((el) => fxObs.observe(el))

    document
      .querySelectorAll('.reveal-up,.line-reveal,.reveal-scale')
      .forEach((el) => legacyObs.observe(el))

    return () => {
      fxObs.disconnect()
      legacyObs.disconnect()
    }
  }, [seed])
}
