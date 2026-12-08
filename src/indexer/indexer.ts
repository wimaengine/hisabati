import { Vector2, Vector3 } from '../vectors'

/**
 * Remaps a value from one range to another.
 */
export function remap(v: number, x1: number, y1: number, x2: number, y2: number): number {
  return x2 + v * (y2 - x2) / (y1 - x1)
}

/**
 * Converts 2D coordinates to a linear index for a given width.
 */
export function mapVectorToIndex2(map: Vector2, width: number): number {
  return map.x + map.y * width
}

/**
 * Converts 3D coordinates to a linear index for a given width and height.
 */
export function mapVectorToIndex3(map: Vector3, width: number, height: number): number {
  return map.x + map.y * width + map.z * width * height
}

/**
 * Converts a linear index to 2D coordinates for a given width.
 */
export function mapIndexToVector2(index: number, width: number): Vector2 {
  return new Vector2(index % width, Math.floor(index / width))
}

/**
 * Converts a linear index to 3D coordinates for a given width and height.
 */
export function mapIndexToVector3(index: number, width: number, height: number): Vector3 {
  const depthMax = width * height
  const rem = index % depthMax
  const z = Math.floor(index / depthMax)
  const y = Math.floor(rem / width)
  const x = rem % width

  return new Vector3(x, y, z)
}
