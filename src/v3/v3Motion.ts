// Shared /v3 spring physics and top-to-bottom choreography motion tokens
export const EASE_OUT = [0.23, 1, 0.32, 1] as const
export const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const

export const SPRING_SNAPPY = {
  type: 'spring' as const,
  duration: 0.4,
  bounce: 0.14,
}

export const SPRING_LAYOUT = {
  type: 'spring' as const,
  duration: 0.5,
  bounce: 0.15,
}

export const SPRING_GENTLE = {
  type: 'spring' as const,
  stiffness: 180,
  damping: 26,
  mass: 0.8,
}

// Non-uniform shrinking stagger delays (organic top-to-bottom wave, never metronomic)
export const TOP_DOWN_DELAYS = [0, 0.055, 0.095, 0.125, 0.15, 0.17] as const

export function waveDelay(index: number, offset = 0): number {
  const clamped = Math.min(index, TOP_DOWN_DELAYS.length - 1)
  return offset + TOP_DOWN_DELAYS[clamped]
}

// Standard top-to-bottom descending entrance preset (GPU-composited transform + opacity)
export const DROP_IN_VIEWPORT = { once: true, amount: 0.16 } as const

export function dropInProps(index = 0, distance = 18, duration = 0.44) {
  return {
    initial: { opacity: 0, y: -distance, scale: 0.985 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport: DROP_IN_VIEWPORT,
    transition: {
      duration,
      delay: waveDelay(index),
      ease: EASE_OUT,
    },
  }
}
