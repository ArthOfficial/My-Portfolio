import { type MouseEvent, type ReactNode } from 'react'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

import { DROP_IN_VIEWPORT, EASE_OUT, SPRING_SNAPPY, waveDelay } from './v3Motion'

type DropRevealMaskProps = {
  children: ReactNode
  delayIndex?: number
  delayOffset?: number
  mode?: 'mount' | 'view'
  className?: string
  duration?: number
}

/**
 * Masked top-to-bottom drop entrance: content slides cleanly down from above
 * its clipped top edge with organic timing, collapsing to a fade under reduced motion.
 */
export function DropRevealMask({
  children,
  delayIndex = 0,
  delayOffset = 0,
  mode = 'view',
  className = '',
  duration = 0.46,
}: DropRevealMaskProps) {
  const prefersReducedMotion = useReducedMotion()
  const delay = waveDelay(delayIndex, delayOffset)

  const hidden = prefersReducedMotion
    ? { opacity: 0 }
    : { opacity: 0, y: '-105%' }

  const shown = prefersReducedMotion
    ? { opacity: 1 }
    : { opacity: 1, y: '0%' }

  return (
    <span className={`block overflow-hidden pt-[0.08em] -mt-[0.08em] pb-[0.16em] -mb-[0.16em] ${className}`}>
      <motion.span
        className="block"
        initial={hidden}
        {...(mode === 'mount'
          ? { animate: shown }
          : { whileInView: shown, viewport: DROP_IN_VIEWPORT })}
        transition={{
          duration: prefersReducedMotion ? 0.2 : duration,
          delay: prefersReducedMotion ? 0 : delay,
          ease: EASE_OUT,
        }}
      >
        {children}
      </motion.span>
    </span>
  )
}

type DropHoverTextProps = {
  text: string
  className?: string
  accentClassName?: string
}

/**
 * Kinetic top-down roll text on hover.
 * Uses pure CSS transform transitions (interruptible mid-flight) triggered either
 * by hovering this element directly or an ancestor `.v3-roll-trigger`.
 */
export function DropHoverText({
  text,
  className = '',
  accentClassName = '',
}: DropHoverTextProps) {
  return (
    <span className={`v3-roll-text ${className}`}>
      <span className="v3-roll-primary">{text}</span>
      <span className={`v3-roll-clone ${accentClassName}`} aria-hidden="true">
        {text}
      </span>
    </span>
  )
}

type KineticWordmarkProps = {
  text: string
  accentChar?: string
  mode?: 'mount' | 'view'
  className?: string
}

/**
 * Display wordmark whose characters drop from the top in a tight wave and
 * respond individually with an interruptible spring nudge on hover.
 */
export function KineticWordmark({
  text,
  accentChar,
  mode = 'mount',
  className = '',
}: KineticWordmarkProps) {
  const prefersReducedMotion = useReducedMotion()
  const chars = Array.from(text)

  return (
    <span className={`inline-flex flex-wrap items-baseline ${className}`} aria-label={accentChar ? `${text}${accentChar}` : text}>
      {chars.map((char, idx) => {
        const isSpace = char === ' '
        if (isSpace) {
          return (
            <span key={`sp-${idx}`} className="inline-block w-[0.26em]" aria-hidden="true">
              &nbsp;
            </span>
          )
        }
        const delay = Math.min(idx * 0.032, 0.24)
        return (
          <span
            key={`${char}-${idx}`}
            className="inline-block overflow-hidden pt-[0.16em] -mt-[0.16em] pb-[0.1em] -mb-[0.1em]"
            aria-hidden="true"
          >
            <motion.span
              className="inline-block will-change-transform transition-colors duration-150 hover:text-[#2563eb]"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: '-110%' }}
              {...(mode === 'mount'
                ? { animate: { opacity: 1, y: '0%' } }
                : { whileInView: { opacity: 1, y: '0%' }, viewport: DROP_IN_VIEWPORT })}
              whileHover={prefersReducedMotion ? undefined : { y: -5, transition: SPRING_SNAPPY }}
              transition={{
                duration: prefersReducedMotion ? 0.2 : 0.44,
                delay: prefersReducedMotion ? 0 : delay,
                ease: EASE_OUT,
              }}
            >
              {char}
            </motion.span>
          </span>
        )
      })}
      {accentChar ? (
        <span className="inline-block overflow-hidden pt-[0.16em] -mt-[0.16em] pb-[0.1em] -mb-[0.1em] px-[0.06em] -mx-[0.06em]" aria-hidden="true">
          <motion.span
            className="inline-block text-[#2563eb] will-change-transform"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: '-110%', scale: 0.85 }}
            {...(mode === 'mount'
              ? { animate: { opacity: 1, y: '0%', scale: 1 } }
              : { whileInView: { opacity: 1, y: '0%', scale: 1 }, viewport: DROP_IN_VIEWPORT })}
            whileHover={
              prefersReducedMotion
                ? undefined
                : { y: -7, scale: 1.18, transition: SPRING_SNAPPY }
            }
            transition={{
              duration: prefersReducedMotion ? 0.2 : 0.44,
              delay: prefersReducedMotion ? 0 : Math.min(chars.length * 0.032, 0.26),
              ease: EASE_OUT,
            }}
          >
            {accentChar}
          </motion.span>
        </span>
      ) : null}
    </span>
  )
}

type InteractiveSurfaceCardProps = {
  children: ReactNode
  className?: string
  accentColor?: string
}

/**
 * Interactive paper surface with a spring-interpolated pointer spotlight
 * and a top accent hairline that sweeps in cleanly on hover.
 */
export function InteractiveSurfaceCard({
  children,
  className = '',
  accentColor = 'rgba(37, 99, 235, 0.065)',
}: InteractiveSurfaceCardProps) {
  const prefersReducedMotion = useReducedMotion()
  const mouseX = useMotionValue(-300)
  const mouseY = useMotionValue(-300)
  const springX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.6 })
  const springY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.6 })

  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${springX}px ${springY}px, ${accentColor}, transparent 74%)`

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`v3-surface-interactive v3-roll-trigger group relative overflow-hidden ${className}`}
    >
      {/* Top accent bar that drops & sweeps cleanly from top on hover */}
      <span className="v3-top-accent-bar" aria-hidden="true" />

      {/* Spring-tracked subtle light sheen (fine pointer hover only via CSS opacity) */}
      {!prefersReducedMotion ? (
        <motion.div
          className="v3-surface-sheen pointer-events-none absolute inset-0 z-0"
          style={{ background: spotlight }}
          aria-hidden="true"
        />
      ) : null}

      <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
    </div>
  )
}
