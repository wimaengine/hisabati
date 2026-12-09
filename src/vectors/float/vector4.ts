import { fuzzyEqual, invert } from '../../functions'
import { lerp } from '../../interpolation'

export class Vector4 {

  x!: number

  y!: number

  z!: number

  w!: number

  constructor(x: number = 0, y: number = 0, z: number = 0, w: number = 0) {
    Vector4.set(x, y, z, w, this)
  }

  set(x: number, y: number, z: number, w: number): this {
    Vector4.set(x, y, z, w, this)

    return this
  }

  copy(v: Vector4): this {
    Vector4.copy(v, this)

    return this
  }

  clone(): Vector4 {
    return Vector4.copy(this)
  }

  /**
   * Serializes this vector.
   */
  serialize(): Vector4Like {
    return Vector4.serialize(this)
  }

  map(callback: (value: number, index: number) => number): Vector4 {
    return Vector4.map(this, callback)
  }

  splat(scalar: number): this {
    Vector4.splat(scalar, this)

    return this
  }

  magnitudeSquared(): number {
    return Vector4.magnitudeSquared(this)
  }

  magnitude(): number {
    return Vector4.magnitude(this)
  }

  distanceTo(v: Vector4): number {
    return Vector4.distanceTo(this, v)
  }

  distanceToSquared(v: Vector4): number {
    return Vector4.distanceToSquared(this, v)
  }

  normalize(): Vector4 {
    return Vector4.normalize(this)
  }

  setMagnitude(length: number): Vector4 {
    return Vector4.setMagnitude(this, length)
  }

  clampMagnitude(min: number, max: number): Vector4 {
    return Vector4.clampMagnitude(this, min, max)
  }

  add(v: Vector4): Vector4 {
    return Vector4.add(this, v)
  }

  addScalar(n: number): Vector4 {
    return Vector4.addScalar(this, n)
  }

  subtract(v: Vector4): Vector4 {
    return Vector4.subtract(this, v)
  }

  subtractScalar(n: number): Vector4 {
    return Vector4.subtractScalar(this, n)
  }

  multiply(v: Vector4): Vector4 {
    return Vector4.multiply(this, v)
  }

  multiplyScalar(s: number): Vector4 {
    return Vector4.multiplyScalar(this, s)
  }

  divide(v: Vector4): Vector4 {
    return Vector4.divide(this, v)
  }

  divideScalar(s: number): Vector4 {
    return Vector4.divideScalar(this, s)
  }

  dot(v: Vector4): number {
    return Vector4.dot(this, v)
  }

  /**
   * Returns the component-wise negation of this vector.
   */
  negate(): Vector4 {
    return Vector4.negate(this)
  }

  /**
   * Returns the inverse of this vector.
   */
  inverse(): Vector4 {
    return Vector4.inverse(this)
  }

  equals(v: Vector4): boolean {
    return Vector4.equal(this, v)
  }

  fuzzyEquals(v: Vector4, tolerance: number): boolean {
    return Vector4.fuzzyEqual(this, v, tolerance)
  }

  static set(x: number, y: number, z: number, w: number, out = new Vector4()): Vector4 {
    out.x = x
    out.y = y
    out.z = z
    out.w = w

    return out

  }

  static copy(v: Vector4, out = new Vector4()): Vector4 {
    out.x = v.x
    out.y = v.y
    out.z = v.z
    out.w = v.w

    return out
  }

  /**
   * Maps a callback over the vector components in x, y, z, w order.
   */
  static map(v: Vector4, callback: (value: number, index: number) => number, out = new Vector4()): Vector4 {
    const x = v.x
    const y = v.y
    const z = v.z
    const w = v.w

    out.x = callback(x, 0)
    out.y = callback(y, 1)
    out.z = callback(z, 2)
    out.w = callback(w, 3)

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
  static toBuffer(value: Vector4, dataView: DataView, offset = 0, endianness = true): DataView {
    dataView.setFloat32(offset, value.x, endianness)
    dataView.setFloat32(offset + 4, value.y, endianness)
    dataView.setFloat32(offset + 8, value.z, endianness)
    dataView.setFloat32(offset + 12, value.w, endianness)

    return dataView
  }

  /**
   * Reads a vector from a DataView as 32-bit float values.
   * @param dataView Source view.
   * @param offset Byte offset to begin reading at.
   * @param endianness Pass true (the default) for little-endian; false for big-endian.
   * @param out Optional Vector4 instance to populate.
   * @returns The populated Vector4.
   */
  static fromBuffer(dataView: DataView, offset = 0, endianness = true, out = new Vector4()): Vector4 {
    out.x = dataView.getFloat32(offset, endianness)
    out.y = dataView.getFloat32(offset + 4, endianness)
    out.z = dataView.getFloat32(offset + 8, endianness)
    out.w = dataView.getFloat32(offset + 12, endianness)

    return out
  }

  /**
   * Serializes a vector to an object.
   */
  static serialize(value: Vector4): Vector4Like {
    return {
      x: value.x,
      y: value.y,
      z: value.z,
      w: value.w
    }
  }

  /**
   * Deserializes a vector from an object.
   */
  static deserialize(value: Vector4Like, out = new Vector4()): Vector4 {
    out.x = value.x
    out.y = value.y
    out.z = value.z
    out.w = value.w

    return out
  }

  /**
   * Checks whether a value is a valid vector serial.
   */
  static validateSerial(value: unknown): value is Vector4Like {
    if (!value || typeof value !== 'object') {
      return false
    }

    if (!('x' in value) || !('y' in value) || !('z' in value) || !('w' in value)) {
      return false
    }

    const serial = value as Vector4Like

    return typeof serial.x === 'number' &&
      typeof serial.y === 'number' &&
      typeof serial.z === 'number' &&
      typeof serial.w === 'number'
  }

  static splat(scalar: number, out = new Vector4()): Vector4 {
    out.x = scalar
    out.y = scalar
    out.z = scalar
    out.w = scalar

    return out
  }

  static magnitudeSquared(v: Vector4): number {
    return v.x * v.x + v.y * v.y + v.z * v.z + v.w * v.w
  }

  static magnitude(v: Vector4): number {
    return Math.sqrt(Vector4.magnitudeSquared(v))
  }

  static distanceToSquared(v1: Vector4, v2: Vector4): number {
    const dx = v1.x - v2.x
    const dy = v1.y - v2.y
    const dz = v1.z - v2.z
    const dw = v1.w - v2.w

    return dx * dx + dy * dy + dz * dz + dw * dw
  }

  static distanceTo(v1: Vector4, v2: Vector4): number {
    return Math.sqrt(Vector4.distanceToSquared(v1, v2))
  }

  static normalize(v: Vector4, out = new Vector4()): Vector4 {
    const length = this.magnitude(v) || 1

    return this.divideScalar(v, length, out)
  }

  static setMagnitude(v: Vector4, length: number, out = new Vector4()): Vector4 {
    this.normalize(v, out)
    this.multiplyScalar(out, length, out)

    return out
  }

  static clampMagnitude(v: Vector4, min: number, max: number, out = new Vector4()): Vector4 {
    const length = this.magnitude(v) || 1

    if (length < min) return this.multiplyScalar(v, min / length, out)
    if (length > max) return this.multiplyScalar(v, max / length, out)

    return this.copy(v, out)
  }

  static add(a: Vector4, b: Vector4, out = new Vector4()): Vector4 {
    out.x = a.x + b.x
    out.y = a.y + b.y
    out.z = a.z + b.z
    out.w = a.w + b.w

    return out

  }

  static addScalar(v: Vector4, s: number, out = new Vector4()): Vector4 {

    out.x = v.x + s
    out.y = v.y + s
    out.z = v.z + s
    out.w = v.w + s

    return out
  }

  static subtract(a: Vector4, b: Vector4, out = new Vector4()): Vector4 {
    out.x = a.x - b.x
    out.y = a.y - b.y
    out.z = a.z - b.z
    out.w = a.w - b.w

    return out
  }

  static subtractScalar(v: Vector4, s: number, out = new Vector4()): Vector4 {
    out.x = v.x - s
    out.y = v.y - s
    out.z = v.z - s
    out.w = v.w - s

    return out
  }

  /**
   * Returns the component-wise minimum of two vectors.
   */
  static min(a: Vector4, b: Vector4, out = new Vector4()): Vector4 {
    out.x = Math.min(a.x, b.x)
    out.y = Math.min(a.y, b.y)
    out.z = Math.min(a.z, b.z)
    out.w = Math.min(a.w, b.w)

    return out
  }

  /**
   * Returns the component-wise maximum of two vectors.
   */
  static max(a: Vector4, b: Vector4, out = new Vector4()): Vector4 {
    out.x = Math.max(a.x, b.x)
    out.y = Math.max(a.y, b.y)
    out.z = Math.max(a.z, b.z)
    out.w = Math.max(a.w, b.w)

    return out
  }

  static minElement(v: Vector4): number {
    return Math.min(v.x, v.y, v.z, v.w)
  }

  static maxElement(v: Vector4): number {
    return Math.max(v.x, v.y, v.z, v.w)
  }

  static elementSum(v: Vector4): number {
    return v.x + v.y + v.z + v.w
  }

  static elementProduct(v: Vector4): number {
    return v.x * v.y * v.z * v.w
  }

  static multiply(a: Vector4, b: Vector4, out = new Vector4()): Vector4 {
    out.x = a.x * b.x
    out.y = a.y * b.y
    out.z = a.z * b.z
    out.w = a.w * b.w

    return out
  }

  static multiplyScalar(v: Vector4, s: number, out = new Vector4()): Vector4 {
    out.x = v.x * s
    out.y = v.y * s
    out.z = v.z * s
    out.w = v.w * s

    return out
  }

  static divide(a: Vector4, b: Vector4, out = new Vector4()): Vector4 {
    out.x = a.x / b.x
    out.y = a.y / b.y
    out.z = a.z / b.z
    out.w = a.w / b.w

    return out
  }

  static divideScalar(v: Vector4, scalar: number, out = new Vector4()): Vector4 {
    return Vector4.multiplyScalar(v, 1 / scalar, out)
  }

  /**
   * Negates each component of a vector.
   */
  static negate(v: Vector4, out = new Vector4()): Vector4 {
    out.x = -v.x
    out.y = -v.y
    out.z = -v.z
    out.w = -v.w

    return out
  }

  static inverse(v: Vector4, out = new Vector4()): Vector4 {
    out.x = invert(v.x)
    out.y = invert(v.y)
    out.z = invert(v.z)
    out.w = invert(v.w)

    return out
  }

  static dot(a: Vector4, b: Vector4): number {
    return a.x * b.x + a.y * b.y + a.z * b.z + a.w * b.w
  }

  /**
   * Returns the projection of a vector onto an axis. A zero axis returns zero.
   */
  static project(vector: Vector4, axis: Vector4, out = new Vector4()): Vector4 {
    const axisLengthSquared = Vector4.magnitudeSquared(axis)

    if (axisLengthSquared === 0) return Vector4.set(0, 0, 0, 0, out)

    const multiplier = Vector4.dot(vector, axis) / axisLengthSquared
    return Vector4.multiplyScalar(axis, multiplier, out)
  }

  /**
   * Returns the component perpendicular to an axis. A zero axis returns the vector.
   */
  static unproject(vector: Vector4, axis: Vector4, out = new Vector4()): Vector4 {
    const projection = Vector4.project(vector, axis)
    return Vector4.subtract(vector, projection, out)
  }

  static lerp(from: Vector4, to: Vector4, t: number, out = new Vector4()): Vector4 {
    out.x = lerp(from.x, to.x, t)
    out.y = lerp(from.y, to.y, t)
    out.z = lerp(from.z, to.z, t)
    out.w = lerp(from.w, to.w, t)

    return out
  }

  static reflect(v: Vector4, normal: Vector4, out = new Vector4()): Vector4 {
    const multiplier = v.dot(normal) * 2

    out.x = v.x - normal.x * multiplier
    out.y = v.y - normal.y * multiplier
    out.z = v.z - normal.z * multiplier
    out.w = v.w - normal.w * multiplier

    return out
  }

  /**
   * Refracts an incident vector through a surface with the given relative
   * index of refraction. Returns the zero vector for total internal reflection.
   */
  static refract(v: Vector4, normal: Vector4, eta: number, out = new Vector4()): Vector4 {
    const dot = this.dot(normal, v)
    const discriminant = 1 - eta * eta * (1 - dot * dot)

    if (discriminant < 0) return this.set(0, 0, 0, 0, out)

    const multiplier = eta * dot + Math.sqrt(discriminant)
    const scaledNormal = this.multiplyScalar(normal, multiplier)
    this.multiplyScalar(v, eta, out)
    this.subtract(out, scaledNormal, out)

    return out
  }

  static equal(a: Vector4, b: Vector4): boolean {
    return (
      (a.x === b.x) &&
      (a.y === b.y) &&
      (a.z === b.z) &&
      (a.w === b.w)
    )
  }

  static fuzzyEqual(v1: Vector4, v2: Vector4, tolerance: number): boolean {
    return (
      fuzzyEqual(v1.x, v2.x, tolerance) &&
      fuzzyEqual(v1.y, v2.y, tolerance) &&
      fuzzyEqual(v1.z, v2.z, tolerance) &&
      fuzzyEqual(v1.w, v2.w, tolerance)
    )
  }

  static random(out = new Vector4()): Vector4 {
    out.x = Math.random()
    out.y = Math.random()
    out.z = Math.random()
    out.w = Math.random()

    return out
  }

  *[Symbol.iterator](): IterableIterator<number> {
    yield this.x
    yield this.y
    yield this.z
    yield this.w
  }

  /**
   * A vector whose components values will remain 0.
   *
   * /
   */
  static readonly Zero = new Vector4()

  /**
   * Unit vector pointing in the x-axis.
   *
   * /
   */
  static X = new Vector4(1, 0, 0, 0)

  /**
   * Unit vector pointing in the y-axis.
   *
   * /
   */
  static Y = new Vector4(0, 1, 0, 0)

  /**
   * Unit vector pointing in the z-axis.
   *
   * /
   */
  static Z = new Vector4(0, 0, 1, 0)

  /**
   * Unit vector pointing in the negative w-axis.
   *
   * /
   */
  static W = new Vector4(0, 0, 0, 1)

  /**
   * Unit vector pointing in the negative x-axis.
   *
   * /
   */
  static NegX = new Vector4(-1, 0, 0, 0)

  /**
   * Unit vector pointing in the negative y-axis.
   *
   * /
   */
  static NegY = new Vector4(0, -1, 0, 0)

  /**
   * Unit vector pointing in the negative z-axis.
   *
   * /
   */
  static NegZ = new Vector4(0, 0, -1, 0)

  /**
   * Unit vector pointing in the negative w-axis.
   *
   * /
   */
  static NegW = new Vector4(0, 0, 0, -1)
}

export type Vector4Like = {
  x: number
  y: number
  z: number
  w: number
}
