import { TAU } from '../../constants'
import { fuzzyEqual, invert } from '../../functions'
import { lerp } from '../../interpolation'

/**
 * This is a 2D vector class.
 *
 * /
 */
export class Vector2 {

  x!: number

  y!: number

  constructor(x: number = 0, y: number = 0) {
    Vector2.set(x, y, this)
  }

  set(x: number, y: number): this {
    Vector2.set(x, y, this)

    return this
  }

  copy(v: Vector2): this {
    Vector2.copy(v, this)

    return this
  }

  clone(): Vector2 {
    return Vector2.copy(this)
  }

  /**
   * Serializes this vector.
   */
  serialize(): Vector2Like {
    return Vector2.serialize(this)
  }

  map(callback: (value: number, index: number) => number): Vector2 {
    return Vector2.map(this, callback)
  }

  splat(scalar: number): this {
    Vector2.splat(scalar, this)

    return this
  }

  magnitudeSquared(): number {
    return Vector2.magnitudeSquared(this)
  }

  magnitude(): number {
    return Vector2.magnitude(this)
  }

  distanceTo(v: Vector2): number {
    return Vector2.distanceTo(this, v)
  }

  distanceToSquared(v: Vector2): number {
    return Vector2.distanceToSquared(this, v)
  }

  normalize(): Vector2 {
    return Vector2.normalize(this)
  }

  setMagnitude(length: number): Vector2 {
    return Vector2.setMagnitude(this, length)
  }

  clampMagnitude(min: number, max: number): Vector2 {
    return Vector2.clampMagnitude(this, min, max)
  }

  add(v: Vector2): Vector2 {
    return Vector2.add(this, v)
  }

  addScalar(n: number): Vector2 {
    return Vector2.addScalar(this, n)
  }

  subtract(v: Vector2): Vector2 {
    return Vector2.subtract(this, v)
  }

  subtractScalar(n: number): Vector2 {
    return Vector2.subtractScalar(this, n)
  }

  multiply(v: Vector2): Vector2 {
    return Vector2.multiply(this, v)
  }

  multiplyScalar(s: number): Vector2 {
    return Vector2.multiplyScalar(this, s)
  }

  divide(v: Vector2): Vector2 {
    return Vector2.divide(this, v)
  }

  divideScalar(s: number): Vector2 {
    return Vector2.divideScalar(this, s)
  }

  dot(v: Vector2): number {
    return Vector2.dot(this, v)
  }

  cross(v: Vector2): number {
    return Vector2.cross(this, v)
  }

  /**
   * Returns the component-wise negation of this vector.
   */
  negate(): Vector2 {
    return Vector2.negate(this)
  }

  /**
   * Returns the inverse of this vector.
   */
  inverse(): Vector2 {
    return Vector2.inverse(this)
  }

  equals(v: Vector2): boolean {
    return Vector2.equal(this, v)
  }

  fuzzyEquals(v: Vector2, tolerance: number): boolean {
    return Vector2.fuzzyEqual(this, v, tolerance)
  }

  static set(x: number, y: number, out = new Vector2()): Vector2 {
    out.x = x
    out.y = y

    return out
  }

  static copy(v: Vector2, out = new Vector2()): Vector2 {
    out.x = v.x
    out.y = v.y

    return out
  }

  /**
   * Maps a callback over the vector components in x, y order.
   */
  static map(v: Vector2, callback: (value: number, index: number) => number, out = new Vector2()): Vector2 {
    const x = v.x
    const y = v.y

    out.x = callback(x, 0)
    out.y = callback(y, 1)

    return out
  }

  /**
   * Writes a vector to a DataView as 32-bit float values.
   * @param value Instance whose components are written in serialization order.
   * @param dataView Destination view.
   * @param offset Byte offset to begin writing at.
   * @param endianness Pass true (the default) for little-endian; false for big-endian.
   * @returns The DataView, allowing chained writes.
   */
  static toBuffer(value: Vector2, dataView: DataView, offset = 0, endianness = true): DataView {
    dataView.setFloat32(offset, value.x, endianness)
    dataView.setFloat32(offset + 4, value.y, endianness)

    return dataView
  }

  /**
   * Reads a vector from a DataView as 32-bit float values.
   * @param dataView Source view.
   * @param offset Byte offset to begin reading at.
   * @param endianness Pass true (the default) for little-endian; false for big-endian.
   * @param out Optional Vector2 instance to populate.
   * @returns The populated Vector2.
   */
  static fromBuffer(dataView: DataView, offset = 0, endianness = true, out = new Vector2()): Vector2 {
    out.x = dataView.getFloat32(offset, endianness)
    out.y = dataView.getFloat32(offset + 4, endianness)

    return out
  }

  /**
   * Serializes a vector to an object.
   */
  static serialize(value: Vector2): Vector2Like {
    return {
      x: value.x,
      y: value.y
    }
  }

  /**
   * Deserializes a vector from an object.
   */
  static deserialize(value: Vector2Like, out = new Vector2()): Vector2 {
    out.x = value.x
    out.y = value.y

    return out
  }

  /**
   * Checks whether a value is a valid vector serial.
   */
  static validateSerial(value: unknown): value is Vector2Like {
    if (!value || typeof value !== 'object') {
      return false
    }

    if (!('x' in value) || !('y' in value)) {
      return false
    }

    const serial = value as Vector2Like

    return typeof serial.x === 'number' && typeof serial.y === 'number'
  }

  static splat(scalar: number, out = new Vector2()): Vector2 {
    return Vector2.set(scalar, scalar, out)
  }

  static magnitudeSquared(v: Vector2): number {
    return v.y ** 2 + v.x ** 2
  }

  static magnitude(v: Vector2): number {
    return Math.sqrt(Vector2.magnitudeSquared(v))
  }

  static distanceToSquared(v1: Vector2, v2: Vector2): number {
    const temp = new this(v1.x - v2.x, v1.y - v2.y)

    return this.magnitudeSquared(temp)
  }

  static distanceTo(v1: Vector2, v2: Vector2): number {
    const temp = new this(v1.x - v2.x, v1.y - v2.y)

    return this.magnitude(temp)
  }

  static normalize(v: Vector2, out = new Vector2()): Vector2 {
    const length = Vector2.magnitude(v)

    if (length === 0) return out

    out.x = v.x / length
    out.y = v.y / length

    return out
  }

  static setMagnitude(v: Vector2, length: number, out = new Vector2()): Vector2 {
    this.normalize(v, out)
    this.multiplyScalar(out, length, out)

    return out
  }

  static clampMagnitude(v: Vector2, min: number, max: number, out = new Vector2()): Vector2 {
    if (this.equal(v, this.Zero)) return this.copy(v, out)

    const length = this.magnitude(v)

    if (length > max) return this.multiplyScalar(v, max / length, out)
    if (length < min) return this.multiplyScalar(v, min / length, out)

    return this.copy(v, out)
  }

  static add(v1: Vector2, v2: Vector2, out = new Vector2()): Vector2 {
    out.x = v1.x + v2.x
    out.y = v1.y + v2.y

    return out
  }

  static addScalar(v1: Vector2, n: number, out = new Vector2()): Vector2 {
    out.x = v1.x + n
    out.y = v1.y + n

    return out
  }

  static subtract(from: Vector2, to: Vector2, out = new Vector2()): Vector2 {
    out.x = from.x - to.x
    out.y = from.y - to.y

    return out
  }

  static subtractScalar(v1: Vector2, n: number, out = new Vector2()): Vector2 {
    out.x = v1.x - n
    out.y = v1.y - n

    return out
  }

  /**
   * Returns the component-wise minimum of two vectors.
   */
  static min(v1: Vector2, v2: Vector2, out = new Vector2()): Vector2 {
    out.x = Math.min(v1.x, v2.x)
    out.y = Math.min(v1.y, v2.y)

    return out
  }

  /**
   * Returns the component-wise maximum of two vectors.
   */
  static max(v1: Vector2, v2: Vector2, out = new Vector2()): Vector2 {
    out.x = Math.max(v1.x, v2.x)
    out.y = Math.max(v1.y, v2.y)

    return out
  }

  static minElement(v: Vector2): number {
    return Math.min(v.x, v.y)
  }

  static maxElement(v: Vector2): number {
    return Math.max(v.x, v.y)
  }

  static elementSum(v: Vector2): number {
    return v.x + v.y
  }

  static elementProduct(v: Vector2): number {
    return v.x * v.y
  }

  static multiply(v1: Vector2, v2: Vector2, out = new Vector2()): Vector2 {
    out.x = v1.x * v2.x
    out.y = v1.y * v2.y

    return out
  }

  static multiplyScalar(v1: Vector2, n: number, out = new Vector2()): Vector2 {
    out.x = v1.x * n
    out.y = v1.y * n

    return out
  }

  static divide(v1: Vector2, v2: Vector2, out = new Vector2()): Vector2 {
    out.x = v1.x / v2.x
    out.y = v1.y / v2.y

    return out
  }

  static divideScalar(v1: Vector2, n: number, out = new Vector2()): Vector2 {
    return Vector2.multiplyScalar(v1, 1 / n, out)
  }

  /**
   * Negates each component of a vector.
   */
  static negate(v: Vector2, out = new Vector2()): Vector2 {
    return Vector2.multiplyScalar(v, -1, out)
  }

  static inverse(v: Vector2, out = new Vector2()): Vector2 {
    out.x = invert(v.x)
    out.y = invert(v.y)

    return out
  }

  static dot(v1: Vector2, v2: Vector2): number {
    return v1.x * v2.x + v1.y * v2.y
  }

  /**
   * Returns the projection of a vector onto an axis. A zero axis returns zero.
   */
  static project(vector: Vector2, axis: Vector2, out = new Vector2()): Vector2 {
    const axisLengthSquared = Vector2.magnitudeSquared(axis)

    if (axisLengthSquared === 0) return Vector2.set(0, 0, out)

    const multiplier = Vector2.dot(vector, axis) / axisLengthSquared
    return Vector2.multiplyScalar(axis, multiplier, out)
  }

  /**
   * Returns the component perpendicular to an axis. A zero axis returns the vector.
   */
  static unproject(vector: Vector2, axis: Vector2, out = new Vector2()): Vector2 {
    const projection = Vector2.project(vector, axis)
    return Vector2.subtract(vector, projection, out)
  }

  static cross(v1: Vector2, v2: Vector2): number {
    return v1.x * v2.y - v1.y * v2.x
  }

  static crossScalar(v1: Vector2, n: number, out = new Vector2()): Vector2 {
    out.x = v1.y * -n
    out.y = v1.x * n

    return out
  }

  static lerp(from: Vector2, to: Vector2, t: number, out = new Vector2()): Vector2 {
    out.x = lerp(from.x, to.x, t)
    out.y = lerp(from.y, to.y, t)

    return out
  }

  static reflect(v: Vector2, normal: Vector2, out = new Vector2()): Vector2 {
    const multiplier = this.dot(v, normal) * 2

    out.x = v.x - normal.x * multiplier
    out.y = v.y - normal.y * multiplier

    return out
  }

  /**
   * Refracts an incident vector through a surface with the given relative
   * index of refraction. Returns the zero vector for total internal reflection.
   */
  static refract(v: Vector2, normal: Vector2, eta: number, out = new Vector2()): Vector2 {
    const dot = this.dot(normal, v)
    const discriminant = 1 - eta * eta * (1 - dot * dot)

    if (discriminant < 0) return this.set(0, 0, out)

    const multiplier = eta * dot + Math.sqrt(discriminant)
    const scaledNormal = this.multiplyScalar(normal, multiplier)
    this.multiplyScalar(v, eta, out)
    this.subtract(out, scaledNormal, out)

    return out
  }

  static equal(v1: Vector2, v2: Vector2): boolean {
    return v1.x === v2.x && v1.y === v2.y
  }

  static fuzzyEqual(v1: Vector2, v2: Vector2, tolerance: number): boolean {
    return (
      fuzzyEqual(v1.x, v2.x, tolerance) &&
      fuzzyEqual(v1.y, v2.y, tolerance)
    )
  }

  static normal(v: Vector2, out = new Vector2()): Vector2 {
    return Vector2.set(-v.y, v.x, out)
  }

  static rotate(v: Vector2, angle: number, out = new Vector2()): Vector2 {
    return Vector2.rotateFast(v, Math.cos(angle), Math.sin(angle), out)
  }

  static rotateFast(v: Vector2, cos: number, sin: number, out = new Vector2()): Vector2 {
    const { x } = v

    out.x = x * cos - v.y * sin
    out.y = x * sin + v.y * cos

    return out
  }

  static angleBetween(v1: Vector2, v2: Vector2): number {
    return Math.acos(this.dot(v1, v2) / (this.magnitude(v1) * this.magnitude(v2)))
  }

  static fromAngle(angle: number, out = new Vector2()): Vector2 {
    Vector2.set(Math.cos(angle), Math.sin(angle), out)

    return out
  }

  static toAngle(v: Vector2): number {
    const a = Math.atan2(v.y, v.x)

    return a < 0 ? TAU + a : a
  }

  static random(out = new Vector2()): Vector2 {
    return Vector2.fromAngle(Math.random() * TAU, out)
  }

  *[Symbol.iterator](): IterableIterator<number> {
    yield this.x
    yield this.y
  }

  /**
   * A vector whose x and y values will remain 0.
   *
   * /
   */
  static readonly Zero = new Vector2()

  /**
   * A unit vector pointing in the x-axis.
   *
   * /
   */
  static X = new Vector2(1, 0)

  /**
   * A unit vector pointing in the y-axis.
   *
   * /
   */
  static Y = new Vector2(0, 1)

  /**
   * A unit vector pointing in the negative x-axis.
   *
   * /
   */
  static NegX = new Vector2(-1, 0)

  /**
   * A unit vector pointing in the nega y-axis.
   *
   * /
   */
  static NegY = new Vector2(0, -1)
}

export type Vector2Like = {
  x: number
  y: number
}
