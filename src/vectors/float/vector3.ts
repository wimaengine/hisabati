import { fuzzyEqual, invert } from '../../functions'
import { lerp } from '../../interpolation'

export class Vector3 {

  x!: number

  y!: number

  z!: number

  constructor(x: number = 0, y: number = 0, z: number = 0) {
    Vector3.set(x, y, z, this)
  }

  set(x: number, y: number, z: number): this {
    Vector3.set(x, y, z, this)

    return this
  }

  copy(v: Vector3): this {
    Vector3.copy(v, this)

    return this
  }

  clone(): Vector3 {
    return Vector3.copy(this)
  }

  /**
   * Serializes this vector.
   */
  serialize(): Vector3Like {
    return Vector3.serialize(this)
  }

  map(callback: (value: number, index: number) => number): Vector3 {
    return Vector3.map(this, callback)
  }

  splat(scalar: number): this {
    Vector3.splat(scalar, this)

    return this
  }

  magnitudeSquared(): number {
    return Vector3.magnitudeSquared(this)
  }

  magnitude(): number {
    return Vector3.magnitude(this)
  }

  distanceTo(v: Vector3): number {
    return Vector3.distanceTo(this, v)
  }

  distanceToSquared(v: Vector3): number {
    return Vector3.distanceToSquared(this, v)
  }

  normalize(): Vector3 {
    return Vector3.normalize(this)
  }

  setMagnitude(length: number): Vector3 {
    return Vector3.setMagnitude(this, length)
  }

  clampMagnitude(min: number, max: number): Vector3 {
    return Vector3.clampMagnitude(this, min, max)
  }

  add(v: Vector3): Vector3 {
    return Vector3.add(this, v)
  }

  addScalar(n: number): Vector3 {
    return Vector3.addScalar(this, n)
  }

  subtract(v: Vector3): Vector3 {
    return Vector3.subtract(this, v)
  }

  subtractScalar(n: number): Vector3 {
    return Vector3.subtractScalar(this, n)
  }

  multiply(v: Vector3): Vector3 {
    return Vector3.multiply(this, v)
  }

  multiplyScalar(s: number): Vector3 {
    return Vector3.multiplyScalar(this, s)
  }

  divide(v: Vector3): Vector3 {
    return Vector3.divide(this, v)
  }

  divideScalar(s: number): Vector3 {
    return Vector3.divideScalar(this, s)
  }

  dot(v: Vector3): number {
    return Vector3.dot(this, v)
  }

  cross(v: Vector3): Vector3 {
    return Vector3.cross(this, v)
  }

  /**
   * Returns the component-wise negation of this vector.
   */
  negate(): Vector3 {
    return Vector3.negate(this)
  }

  /**
   * Returns the inverse of this vector.
   */
  inverse(): Vector3 {
    return Vector3.inverse(this)
  }

  equals(v: Vector3): boolean {
    return Vector3.equal(this, v)
  }

  fuzzyEquals(v: Vector3, tolerance: number): boolean {
    return Vector3.fuzzyEqual(this, v, tolerance)
  }

  static set(x: number, y: number, z: number, out = new Vector3()): Vector3 {
    out.x = x
    out.y = y
    out.z = z

    return out
  }

  static copy(v1: Vector3, out = new Vector3()): Vector3 {
    out.x = v1.x
    out.y = v1.y
    out.z = v1.z

    return out
  }

  /**
   * Maps a callback over the vector components in x, y, z order.
   */
  static map(v: Vector3, callback: (value: number, index: number) => number, out = new Vector3()): Vector3 {
    const x = v.x
    const y = v.y
    const z = v.z

    out.x = callback(x, 0)
    out.y = callback(y, 1)
    out.z = callback(z, 2)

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
  static toBuffer(value: Vector3, dataView: DataView, offset = 0, endianness = true): DataView {
    dataView.setFloat32(offset, value.x, endianness)
    dataView.setFloat32(offset + 4, value.y, endianness)
    dataView.setFloat32(offset + 8, value.z, endianness)

    return dataView
  }

  /**
   * Reads a vector from a DataView as 32-bit float values.
   * @param dataView Source view.
   * @param offset Byte offset to begin reading at.
   * @param endianness Pass true (the default) for little-endian; false for big-endian.
   * @param out Optional Vector3 instance to populate.
   * @returns The populated Vector3.
   */
  static fromBuffer(dataView: DataView, offset = 0, endianness = true, out = new Vector3()): Vector3 {
    out.x = dataView.getFloat32(offset, endianness)
    out.y = dataView.getFloat32(offset + 4, endianness)
    out.z = dataView.getFloat32(offset + 8, endianness)

    return out
  }

  /**
   * Serializes a vector to an object.
   */
  static serialize(value: Vector3): Vector3Like {
    return {
      x: value.x,
      y: value.y,
      z: value.z
    }
  }

  /**
   * Deserializes a vector from an object.
   */
  static deserialize(value: Vector3Like, out = new Vector3()): Vector3 {
    out.x = value.x
    out.y = value.y
    out.z = value.z

    return out
  }

  /**
   * Checks whether a value is a valid vector serial.
   */
  static validateSerial(value: unknown): value is Vector3Like {
    if (!value || typeof value !== 'object') {
      return false
    }

    if (!('x' in value) || !('y' in value) || !('z' in value)) {
      return false
    }

    const serial = value as Vector3Like

    return typeof serial.x === 'number' &&
      typeof serial.y === 'number' &&
      typeof serial.z === 'number'
  }

  static splat(scalar: number, out = new Vector3()): Vector3 {
    out.x = scalar
    out.y = scalar
    out.z = scalar

    return out
  }

  static magnitudeSquared(v: Vector3): number {
    return v.x * v.x + v.y * v.y + v.z * v.z
  }

  static magnitude(v: Vector3): number {
    return Math.sqrt(Vector3.magnitudeSquared(v))
  }

  static distanceToSquared(v1: Vector3, v2: Vector3): number {
    const dx = v1.x - v2.x
    const dy = v1.y - v2.y
    const dz = v1.z - v2.z

    return dx * dx + dy * dy + dz * dz
  }

  static distanceTo(v1: Vector3, v2: Vector3): number {
    return Math.sqrt(Vector3.distanceToSquared(v1, v2))
  }

  static normalize(v: Vector3, out = new Vector3()): Vector3 {
    const length = this.magnitude(v) || 1

    this.divideScalar(v, length, out)

    return out
  }

  static setMagnitude(v: Vector3, length: number, out = new Vector3()): Vector3 {
    Vector3.normalize(v, out)
    Vector3.multiplyScalar(out, length, out)

    return out
  }

  static clampMagnitude(v: Vector3, min: number, max: number, out = new Vector3()): Vector3 {
    const length = Vector3.magnitude(v) || 1

    if (length < min) return Vector3.multiplyScalar(v, min / length, out)
    if (length > max) return Vector3.multiplyScalar(v, max / length, out)

    return Vector3.copy(v, out)
  }

  static add(v1: Vector3, v2: Vector3, out = new Vector3()): Vector3 {
    out.x = v1.x + v2.x
    out.y = v1.y + v2.y
    out.z = v1.z + v2.z

    return out
  }

  static addScalar(v1: Vector3, scalar: number, out = new Vector3()): Vector3 {
    out.x = v1.x + scalar
    out.y = v1.y + scalar
    out.z = v1.z + scalar

    return out
  }

  static subtract(from: Vector3, to: Vector3, out = new Vector3()): Vector3 {
    out.x = from.x - to.x
    out.y = from.y - to.y
    out.z = from.z - to.z

    return out
  }

  static subtractScalar(v1: Vector3, scalar: number, out = new Vector3()): Vector3 {
    out.x = v1.x - scalar
    out.y = v1.y - scalar
    out.z = v1.z - scalar

    return out
  }

  /**
   * Returns the component-wise minimum of two vectors.
   */
  static min(v1: Vector3, v2: Vector3, out = new Vector3()): Vector3 {
    out.x = Math.min(v1.x, v2.x)
    out.y = Math.min(v1.y, v2.y)
    out.z = Math.min(v1.z, v2.z)

    return out
  }

  /**
   * Returns the component-wise maximum of two vectors.
   */
  static max(v1: Vector3, v2: Vector3, out = new Vector3()): Vector3 {
    out.x = Math.max(v1.x, v2.x)
    out.y = Math.max(v1.y, v2.y)
    out.z = Math.max(v1.z, v2.z)

    return out
  }

  static minElement(v: Vector3): number {
    return Math.min(v.x, v.y, v.z)
  }

  static maxElement(v: Vector3): number {
    return Math.max(v.x, v.y, v.z)
  }

  static elementSum(v: Vector3): number {
    return v.x + v.y + v.z
  }

  static elementProduct(v: Vector3): number {
    return v.x * v.y * v.z
  }

  static multiply(v1: Vector3, v2: Vector3, out = new Vector3()): Vector3 {
    out.x = v1.x * v2.x
    out.y = v1.y * v2.y
    out.z = v1.z * v2.z

    return out
  }

  static multiplyScalar(v1: Vector3, scalar: number, out = new Vector3()): Vector3 {
    out.x = v1.x * scalar
    out.y = v1.y * scalar
    out.z = v1.z * scalar

    return out
  }

  static divide(v1: Vector3, v2: Vector3, out = new Vector3()): Vector3 {
    out.x = v1.x / v2.x
    out.y = v1.y / v2.y
    out.z = v1.z / v2.z

    return out
  }

  static divideScalar(v1: Vector3, scalar: number, out = new Vector3()): Vector3 {
    return Vector3.multiplyScalar(v1, 1 / scalar, out)
  }

  /**
   * Negates each component of a vector.
   */
  static negate(v: Vector3, out = new Vector3()): Vector3 {
    out.x = -v.x
    out.y = -v.y
    out.z = -v.z

    return out
  }

  static inverse(v: Vector3, out = new Vector3()): Vector3 {
    out.x = invert(v.x)
    out.y = invert(v.y)
    out.z = invert(v.z)

    return out
  }

  static dot(v1: Vector3, v2: Vector3): number {
    return v1.x * v2.x + v1.y * v2.y + v1.z * v2.z
  }

  /**
   * Returns the projection of a vector onto an axis. A zero axis returns zero.
   */
  static project(vector: Vector3, axis: Vector3, out = new Vector3()): Vector3 {
    const axisLengthSquared = Vector3.magnitudeSquared(axis)

    if (axisLengthSquared === 0) return Vector3.set(0, 0, 0, out)

    const multiplier = Vector3.dot(vector, axis) / axisLengthSquared
    return Vector3.multiplyScalar(axis, multiplier, out)
  }

  /**
   * Returns the component perpendicular to an axis. A zero axis returns the vector.
   */
  static unproject(vector: Vector3, axis: Vector3, out = new Vector3()): Vector3 {
    const projection = Vector3.project(vector, axis)
    return Vector3.subtract(vector, projection, out)
  }

  static cross(a: Vector3, b: Vector3, out = new Vector3()): Vector3 {
    const ax = a.x
    const ay = a.y
    const az = a.z
    const bx = b.x
    const by = b.y
    const bz = b.z

    out.x = ay * bz - az * by
    out.y = az * bx - ax * bz
    out.z = ax * by - ay * bx

    return out
  }

  static lerp(from: Vector3, to: Vector3, t: number, out = new Vector3()): Vector3 {
    out.x = lerp(from.x, to.x, t)
    out.y = lerp(from.y, to.y, t)
    out.z = lerp(from.z, to.z, t)

    return out
  }

  static reflect(v: Vector3, normal: Vector3, out = new Vector3()): Vector3 {
    const multiplier = v.dot(normal) * 2

    out.x = v.x - normal.x * multiplier
    out.y = v.y - normal.y * multiplier
    out.z = v.z - normal.z * multiplier

    return out
  }

  /**
   * Refracts an incident vector through a surface with the given relative
   * index of refraction. Returns the zero vector for total internal reflection.
   */
  static refract(v: Vector3, normal: Vector3, eta: number, out = new Vector3()): Vector3 {
    const dot = this.dot(normal, v)
    const discriminant = 1 - eta * eta * (1 - dot * dot)

    if (discriminant < 0) return this.set(0, 0, 0, out)

    const multiplier = eta * dot + Math.sqrt(discriminant)
    const scaledNormal = this.multiplyScalar(normal, multiplier)
    this.multiplyScalar(v, eta, out)
    this.subtract(out, scaledNormal, out)

    return out
  }

  static angleBetween(v1: Vector3, v2: Vector3): number {
    return Math.acos(v1.dot(v1) / (v1.magnitude() * v2.magnitude()))
  }

  static equal(v1: Vector3, v2: Vector3): boolean {
    return v1.x === v2.x && v1.y === v2.y && v1.z === v2.z
  }

  static fuzzyEqual(v1: Vector3, v2: Vector3, tolerance: number): boolean{
    return (
      fuzzyEqual(v1.x, v2.x, tolerance) &&
      fuzzyEqual(v1.y, v2.y, tolerance) &&
      fuzzyEqual(v1.z, v2.z, tolerance)
    )
  }

  static random(out = new Vector3()): Vector3 {
    const theta = Math.random() * Math.PI * 2
    const u = Math.random() * 2 - 1
    const c = Math.sqrt(1 - u * u)

    out.x = c * Math.cos(theta)
    out.y = u
    out.z = c * Math.sin(theta)

    return out
  }

  * [Symbol.iterator](): IterableIterator<number> {
    yield this.x
    yield this.y
    yield this.z
  }

  /**
   * A vector whose x and y values will remain 0.
   *
   * /
   */
  static readonly Zero = new Vector3()

  /**
   * Unit vector pointing in the x-axis.
   *
   * /
   */
  static X = new Vector3(1, 0, 0)

  /**
   * Unit vector pointing in the y-axis.
   *
   * /
   */
  static Y = new Vector3(0, 1, 0)

  /**
   * Unit vector pointing in the z-axis.
   *
   * /
   */
  static Z = new Vector3(0, 0, 1)

  /**
   * Unit vector pointing in the negative x-axis.
   *
   * /
   */
  static NegX = new Vector3(-1, 0, 0)

  /**
   * Unit vector pointing in the negative y-axis.
   *
   * /
   */
  static NegY = new Vector3(0, -1, 0)

  /**
   * Unit vector pointing in the negative z-axis.
   *
   * /
   */
  static NegZ = new Vector3(0, 0, -1)
}

export type Vector3Like = {
  x: number
  y: number
  z: number
}
