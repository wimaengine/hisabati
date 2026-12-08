/**
 * Linearly interpolates between two values.
 */
export function lerp(from: number, to: number, t: number): number {
  return from + t * (to - from)
}

/**
 * Returns the interpolation factor for a value between bounds.
 */
export function inverseLerp(from: number, to: number, value: number): number {
  return (value - from) / (to - from)
}

/**
 * Interpolates between four points using a Catmull-Rom curve.
 */
export function catmullRom(before: number, from: number, to: number, after: number, t: number): number {
  const v0 = (to - before) * 0.5
  const v1 = (after - from) * 0.5
  const t2 = t * t
  const t3 = t * t2

  return (2 * from - 2 * to + v0 + v1) * t3 + (-3 * from + 3 * to - 2 * v0 - v1) * t2 + v0 * t + from
}

/**
 * Interpolates between two values using cosine easing.
 */
export function cosine(from: number, to: number, t: number): number {
  const c = (1 - Math.cos(t * 3.1415927)) * 0.5

  return (1 - c) * from + c * to
}

/**
 * Interpolates between two values with one quadratic Bézier control point.
 */
export function quadraticBezier(from: number, to: number, control: number, t: number): number {
  const inverseT = 1 - t

  return inverseT * inverseT * from + 2 * inverseT * t * control + t * t * to
}


/**
 * Interpolates between two values with two cubic Bézier control points.
 */
export function cubicBezier(from: number, to: number, control1: number, control2: number, t: number): number {
  const inverseT = 1 - t
  const inverseT2 = inverseT * inverseT
  const t2 = t * t

  return inverseT2 * inverseT * from + 3 * inverseT2 * t * control1 + 3 * inverseT * t2 * control2 + t2 * t * to
}
