// Shared Emil Kowalski design-engineering motion tokens
export const EASE_OUT = [0.23, 1, 0.32, 1] as const
export const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const

export const SPRING_SNAPPY = {
  type: 'spring' as const,
  duration: 0.42,
  bounce: 0.14,
}

export const SPRING_LAYOUT = {
  type: 'spring' as const,
  duration: 0.52,
  bounce: 0.16,
}

export const SPRING_GENTLE = {
  type: 'spring' as const,
  stiffness: 180,
  damping: 26,
  mass: 0.8,
}
