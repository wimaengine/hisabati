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

/** Combines quadratic acceleration and deceleration around the midpoint. */
export function quadraticInOut(x: number): number {
  const x2 = x * 2

  if (x2 < 1) return 0.5 * x2 * x2

  return -0.5 * ((x2 - 1) * (x2 - 3) - 1)
}

/** Accelerates from the start with a cubic curve. */
export function cubicIn(x: number): number {
  return x * x * x
}

/** Decelerates into the end with a cubic curve. */
export function cubicOut(x: number): number {
  const x2 = x - 1

  return x2 * x2 * x2 + 1
}

/** Combines cubic acceleration and deceleration around the midpoint. */
export function cubicInOut(x: number): number {
  const x2 = x * 2

  if (x2 < 1) return 0.5 * x2 * x2 * x2

  const x3 = x2 - 2

  return 0.5 * (x3 * x3 * x3 + 2)
}

/** Accelerates from the start with a quartic curve. */
export function quarticIn(x: number): number {
  return x * x * x * x
}

/** Decelerates into the end with a quartic curve. */
export function quarticOut(x: number): number {
  const x2 = x - 1

  return 1 - x2 * x2 * x2 * x2
}

/** Combines quartic acceleration and deceleration around the midpoint. */
export function quarticInOut(x: number): number {
  const x2 = x * 2

  if (x2 < 1) return 0.5 * x2 * x2 * x2 * x2

  const x3 = x2 - 2

  return -0.5 * (x3 * x3 * x3 * x3 - 2)
}

/** Accelerates from the start with a quintic curve. */
export function quinticIn(x: number): number {
  return x * x * x * x * x
}

/** Decelerates into the end with a quintic curve. */
export function quinticOut(x: number): number {
  const x2 = x - 1

  return x2 * x2 * x2 * x2 * x2 + 1
}

/** Combines quintic acceleration and deceleration around the midpoint. */
export function quinticInOut(x: number): number {
  const x2 = x * 2

  if (x2 < 1) return 0.5 * x2 * x2 * x2 * x2 * x2

  const x3 = x2 - 2

  return 0.5 * (x3 * x3 * x3 * x3 * x3 + 2)
}

/** Accelerates from the start with a half-sine curve. */
export function sinusoidalIn(x: number): number {
  return 1 - Math.sin(((1 - x) * Math.PI) / 2)
}

/** Decelerates into the end with a half-sine curve. */
export function sinusoidalOut(x: number): number {
  return Math.sin((x * Math.PI) / 2)
}

/** Combines sinusoidal acceleration and deceleration around the midpoint. */
export function sinusoidalInOut(x: number): number {
  return 0.5 * (1 - Math.sin(Math.PI * (0.5 - x)))
}

/** Accelerates from the start with an exponential curve. */
export function exponentialIn(x: number): number {
  return x === 0 ? 0 : Math.pow(1024, x - 1)
}

/** Decelerates into the end with an exponential curve. */
export function exponentialOut(x: number): number {
  return x === 1 ? 1 : 1 - Math.pow(2, -10 * x)
}

/** Combines exponential acceleration and deceleration. */
export function exponentialInOut(x: number): number {
  if (x === 0) return 0
  if (x === 1) return 1

  const x2 = x * 2

  if (x2 < 1) return 0.5 * Math.pow(1024, x2 - 1)

  return 0.5 * (-Math.pow(2, -10 * (x2 - 1)) + 2)
}

/** Accelerates from the start along a circular curve. */
export function circularIn(x: number): number {
  return 1 - Math.sqrt(1 - x * x)
}

/** Decelerates into the end along a circular curve. */
export function circularOut(x: number): number {
  const x2 = x - 1

  return Math.sqrt(1 - x2 * x2)
}

/** Combines circular acceleration and deceleration around the midpoint. */
export function circularInOut(x: number): number {
  const x2 = x * 2

  if (x2 < 1) return -0.5 * (Math.sqrt(1 - x2 * x2) - 1)

  const x3 = x2 - 2

  return 0.5 * (Math.sqrt(1 - x3 * x3) + 1)
}

/** Accelerates with an elastic curve that can overshoot below zero. */
export function elasticIn(x: number): number {
  if (x === 0 || x === 1) return x

  return -Math.pow(2, 10 * (x - 1)) * Math.sin((x - 1.1) * 5 * Math.PI)
}

/** Decelerates with an elastic curve that can overshoot above one. */
export function elasticOut(x: number): number {
  if (x === 0 || x === 1) return x

  return Math.pow(2, -10 * x) * Math.sin((x - 0.1) * 5 * Math.PI) + 1
}

/** Combines elastic acceleration and deceleration, possibly overshooting. */
export function elasticInOut(x: number): number {
  if (x === 0 || x === 1) return x

  const x2 = x * 2

  if (x2 < 1) {
    return -0.5 * Math.pow(2, 10 * (x2 - 1)) * Math.sin((x2 - 1.1) * 5 * Math.PI)
  }

  return 0.5 * Math.pow(2, -10 * (x2 - 1)) * Math.sin((x2 - 1.1) * 5 * Math.PI) + 1
}

/** Accelerates with a backtrack that overshoots below zero. */
export function backIn(x: number): number {
  const s = 1.70158

  return x === 1 ? 1 : x * x * ((s + 1) * x - s)
}

/** Decelerates with a backtrack that overshoots beyond one. */
export function backOut(x: number): number {
  const s = 1.70158
  const x2 = x - 1

  return x === 0 ? 0 : x2 * x2 * ((s + 1) * x2 + s) + 1
}

/** Combines backtrack acceleration and deceleration. */
export function backInOut(x: number): number {
  const s = 1.70158 * 1.525
  const x2 = x * 2

  if (x2 < 1) return 0.5 * (x2 * x2 * ((s + 1) * x2 - s))

  const x3 = x2 - 2

  return 0.5 * (x3 * x3 * ((s + 1) * x3 + s) + 2)
}

/** Decelerates into the end through a piecewise parabolic bounce curve. */
export function bounceOut(x: number): number {
  if (x < 1 / 2.75) {
    return 7.5625 * x * x
  } else if (x < 2 / 2.75) {
    const x2 = x - 1.5 / 2.75

    return 7.5625 * x2 * x2 + 0.75
  } else if (x < 2.5 / 2.75) {
    const x2 = x - 2.25 / 2.75

    return 7.5625 * x2 * x2 + 0.9375
  }

  const x2 = x - 2.65 / 2.75

  return 7.5625 * x2 * x2 + 0.984375
}

/** Mirrors bounceOut to bounce into the start before progressing. */
export function bounceIn(x: number): number {
  return 1 - bounceOut(1 - x)
}

/** Combines bounce-in and bounce-out behavior around the midpoint. */
export function bounceInOut(x: number): number {
  if (x < 0.5) return bounceIn(x * 2) * 0.5

  return bounceOut(x * 2 - 1) * 0.5 + 0.5
}
