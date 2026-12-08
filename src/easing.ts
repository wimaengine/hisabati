/**
 * Applies smoothstep easing to a value in [0,1].
 */
export function smoothStep(value: number): number {
  return value * value * (3 - 2 * value)
}

/**
 * Applies smootherstep easing to a value in [0,1].
 */
export function smootherStep(value: number): number {
  return value * value * value * (value * (value * 6 - 15) + 10)
}

/** Accelerates from the start with a quadratic curve. */
export function quadraticIn(x: number): number {
  return x * x
}

/** Decelerates into the end with a quadratic curve. */
export function quadraticOut(x: number): number {
  return x * (2 - x)
}
