import { useEffect, useRef } from 'react'

export default function Cursor() {
  const cursorRef   = useRef<HTMLDivElement>(null)
  const followerRef = useRef<HTMLDivElement>(null)
  const ringRef     = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let mouseX = 0, mouseY = 0
    let cursorX = 0, cursorY = 0
    let followerX = 0, followerY = 0
    let rx = 0, ry = 0, rmx = 0, rmy = 0
    let rafId: number

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX; mouseY = e.clientY
      rmx    = e.clientX; rmy    = e.clientY
    }
    document.addEventListener('mousemove', onMove)

    const animate = () => {
      cursorX   += (mouseX - cursorX)   * 0.2
      cursorY   += (mouseY - cursorY)   * 0.2
      followerX += (mouseX - followerX) * 0.1
      followerY += (mouseY - followerY) * 0.1
      rx        += (rmx - rx) * 0.12
      ry        += (rmy - ry) * 0.12

      if (cursorRef.current) {
        cursorRef.current.style.left = `${cursorX}px`
        cursorRef.current.style.top  = `${cursorY}px`
      }
      if (followerRef.current) {
        followerRef.current.style.left = `${followerX}px`
        followerRef.current.style.top  = `${followerY}px`
      }
      if (ringRef.current) {
        ringRef.current.style.left = `${rx}px`
        ringRef.current.style.top  = `${ry}px`
      }
      rafId = requestAnimationFrame(animate)
    }
    animate()

    // Magnet elements
    const magnets = document.querySelectorAll<HTMLElement>('.hover-magnet')
    magnets.forEach(el => {
      el.addEventListener('mousemove', (e) => {
        document.body.classList.add('hover-magnet')
        const rect    = el.getBoundingClientRect()
        const centerX = rect.left + rect.width  / 2
        const centerY = rect.top  + rect.height / 2
        el.style.transform = `translate(${(e.clientX - centerX) * 0.3}px, ${(e.clientY - centerY) * 0.3}px)`
      })
      el.addEventListener('mouseleave', () => {
        document.body.classList.remove('hover-magnet')
        el.style.transform = 'translate(0px, 0px)'
      })
    })

    // Tilt elements
    const tilts = document.querySelectorAll<HTMLElement>('.hover-tilt')
    tilts.forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect  = el.getBoundingClientRect()
        const rotX  = ((e.clientY - rect.top  - rect.height / 2) / (rect.height / 2)) * -10
        const rotY  = ((e.clientX - rect.left - rect.width  / 2) / (rect.width  / 2)) *  10
        el.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02,1.02,1.02)`
      })
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1,1,1)'
      })
    })

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      <div id="cursor-ring" ref={ringRef} />
      <div id="cursor"          ref={cursorRef} />
      <div id="cursor-follower" ref={followerRef} />
    </>
  )
}
