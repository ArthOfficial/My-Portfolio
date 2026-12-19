import { useEffect } from 'react'

/**
 * Attaches magnet hover & card tilt mouse effects to the DOM.
 * Call once at app level (e.g. in App.tsx via useEffect, or in a layout component).
 */
export function useMagnetCursor(seed?: string) {
  useEffect(() => {
    // ── Magnet buttons ───────────────────────────────
    const magnetEls = document.querySelectorAll<HTMLElement>('.hover-magnet')
    const onMagnetMove = (el: HTMLElement) => (e: MouseEvent) => {
      document.body.classList.add('hover-magnet')
      const rect = el.getBoundingClientRect()
      const moveX = (e.clientX - (rect.left + rect.width  / 2)) * 0.3
      const moveY = (e.clientY - (rect.top  + rect.height / 2)) * 0.3
      el.style.transform = `translate(${moveX}px, ${moveY}px)`
    }
    const onMagnetLeave = (el: HTMLElement) => () => {
      document.body.classList.remove('hover-magnet')
      el.style.transform = 'translate(0px, 0px)'
    }

    const magnetHandlers: Array<[HTMLElement, (e: MouseEvent) => void, () => void]> = []
    magnetEls.forEach((el) => {
      const move  = onMagnetMove(el)
      const leave = onMagnetLeave(el)
      el.addEventListener('mousemove',  move  as EventListener)
      el.addEventListener('mouseleave', leave)
      magnetHandlers.push([el, move as (e: MouseEvent) => void, leave])
    })

    // ── Tilt cards ───────────────────────────────────
    const tiltEls = document.querySelectorAll<HTMLElement>('.hover-tilt')
    const onTiltMove = (el: HTMLElement) => (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const rotX = (((e.clientY - rect.top)  / rect.height) - 0.5) * -20
      const rotY = (((e.clientX - rect.left) / rect.width)  - 0.5) *  20
      el.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02,1.02,1.02)`
    }
    const onTiltLeave = (el: HTMLElement) => () => {
      el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1,1,1)'
    }

    const tiltHandlers: Array<[HTMLElement, (e: MouseEvent) => void, () => void]> = []
    tiltEls.forEach((el) => {
      const move  = onTiltMove(el)
      const leave = onTiltLeave(el)
      el.addEventListener('mousemove',  move  as EventListener)
      el.addEventListener('mouseleave', leave)
      tiltHandlers.push([el, move as (e: MouseEvent) => void, leave])
    })

    return () => {
      magnetHandlers.forEach(([el, move, leave]) => {
        el.removeEventListener('mousemove',  move  as EventListener)
        el.removeEventListener('mouseleave', leave)
      })
      tiltHandlers.forEach(([el, move, leave]) => {
        el.removeEventListener('mousemove',  move  as EventListener)
        el.removeEventListener('mouseleave', leave)
      })
    }
  }, [seed])
}
