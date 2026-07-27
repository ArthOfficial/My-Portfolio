import { useEffect, useRef } from 'react'

export default function ScrollBar() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return
      const max = document.documentElement.scrollHeight - window.innerHeight
      ref.current.style.width = `${(window.scrollY / max) * 100}%`
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return <div id="scroll-bar" ref={ref} />
}
