import { Rotary } from '../angles'
import { Vector2, Vector3 } from '../vectors'

/**
 * Represents a 2x3 affine.
 * Can be used to represent 2 dimensional rotation, scale, skew and translation.
 *
 * Matrix layout:
 * | a | c | x |
 * | b | d | y |
 */
export class Affine2 {

  a!: number

  b!: number

  c!: number

  d!: number

  x!: number

  y!: number

  constructor(e11 = 1, e12 = 0, e13 = 0, e21 = 0, e22 = 1, e23 = 0) {
    Affine2.set(e11, e12, e13, e21, e22, e23, this)
  }

  /**
   * Sets this affine from raw matrix components.
   */
  set(e11: number, e12: number, e13: number, e21: number, e22: number, e23: number): this {
    Affine2.set(e11, e12, e13, e21, e22, e23, this)

    return this
  }

  /**
   * Copies another affine into this one.
   */
  copy(affine: Affine2): this {
    Affine2.copy(affine, this)

    return this
  }

  /**
   * Creates a new affine with the same components.
   */
  clone(): Affine2 {
    return new Affine2().copy(this)
  }

  /**
   * Serializes this affine.
   */
  serialize(): Affine2Like {
    return Affine2.serialize(this)
  }

  /**
   * Returns the indexed row as a vector (indices are zero-based).
   */
  getRow(index: number): Vector3 {
    return Affine2.getRow(this, index)
  }

  /**
   * Replaces the indexed row with a vector (indices are zero-based).
   * Returns whether the row was replaced.
   */
  setRow(index: number, vector: Vector3): boolean {
    return Affine2.setRow(this, index, vector, this)
  }

  /**
   * Returns the indexed column as a vector (indices are zero-based).
   */
  getColumn(index: number): Vector2 {
    return Affine2.getColumn(this, index)
  }

  /**
   * Replaces the indexed column with a vector (indices are zero-based).
   * Returns whether the column was replaced.
   */
  setColumn(index: number, vector: Vector2): boolean {
    return Affine2.setColumn(this, index, vector, this)
  }

  /**
   * Composes this affine from translation, orientation and scale.
   */
  compose(translation: Vector2, orientation: Rotary, scale: Vector2): this {
    Affine2.compose(translation, orientation, scale, this)

    return this
  }

  /**
   * Decomposes this affine into translation, orientation and scale.
   */
  decompose(): [Vector2,Rotary,Vector2] {
    return Affine2.decompose(this)
  }

  /**
   * Applies a translation to this affine.
   */
  translate(translation: Vector2): Affine2 {
    return Affine2.translate(this, translation)
  }

  /**
   * Applies a rotation to this affine.
   */
  rotate(angle: Rotary): Affine2 {
    return Affine2.rotate(this, angle)
  }

  /**
   * Applies a scale to this affine.
   */
  scale(scale: Vector2): Affine2 {
    return Affine2.scale(this, scale)
  }

  /**
   * Orients this affine to face a target position.
   */
  lookAt(target: Vector2): Affine2 {
    const eye = new Vector2(this.x, this.y)

    return Affine2.lookAt(eye, target)
  }

  /**
   * Transforms a vector by this affine in place.
   */
  transform(vector: Vector2): Vector2 {
    return Affine2.transform(this, vector)
  }

  /**
   * Transforms a vector by scale and rotation with no translation.
   */
  transformWithoutTranslation(vector: Vector2): Vector2 {
    return Affine2.transformWithoutTranslation(this, vector)
  }

  /**
   * Returns the inverse of this affine.
   */
  inverse(): Affine2 {
    return Affine2.inverse(this)
  }

  /**
   * Multiplies this affine by another (this = this * affine).
   */
  multiply(affine: Affine2): Affine2 {
    return Affine2.multiply(this, affine)
  }

  /**
   * Divides this affine by another (this = this * inverse(affine)).
   */
  divide(affine: Affine2): Affine2 {
    return Affine2.divide(this, affine)
  }

  /**
   * Checks component-wise equality.
   */
  equals(affine: Affine2):boolean {
    return Affine2.equal(this, affine)
  }

  /**
   * Creates or overwrites an affine with raw matrix components.
   */
  static set(e11: number, e12: number, e13: number, e21: number, e22: number, e23: number, out = new Affine2()) {
    out.a = e11
    out.b = e21
    out.c = e12
    out.d = e22
    out.x = e13
    out.y = e23

    return out
  }

  /**
   * Copies an affine into an output affine.
   */
  static copy(affine: Affine2, out = new Affine2()):Affine2 {
    out.a = affine.a
    out.b = affine.b
    out.c = affine.c
    out.d = affine.d
    out.x = affine.x
    out.y = affine.y

    return out
  }

  /**
   * Returns an affine row as a vector (indices are zero-based).
   */
  static getRow(affine: Affine2, index: number, out = new Vector3()): Vector3 {
    switch (index) {
      case 0: return Vector3.set(affine.a, affine.c, affine.x, out)
      case 1: return Vector3.set(affine.b, affine.d, affine.y, out)
      default: throw new RangeError(`Affine2 row index out of range: ${index}`)
    }
  }

  /**
   * Replaces an affine row with a vector (indices are zero-based).
   * Returns whether the row was replaced.
   */
  static setRow(affine: Affine2, index: number, vector: Vector3, out = affine): boolean {
    if (!Number.isInteger(index) || index < 0 || index > 1) {
      return false
    }

    const { x, y, z } = vector
    Affine2.copy(affine, out)

    switch (index) {
      case 0:
        out.a = x
        out.c = y
        out.x = z
        break
      case 1:
        out.b = x
        out.d = y
        out.y = z
        break
    }

    return true
  }

  /**
   * Returns an affine column as a vector (indices are zero-based).
   */
  static getColumn(affine: Affine2, index: number, out = new Vector2()): Vector2 {
    switch (index) {
      case 0: return Vector2.set(affine.a, affine.b, out)
      case 1: return Vector2.set(affine.c, affine.d, out)
      case 2: return Vector2.set(affine.x, affine.y, out)
      default: throw new RangeError(`Affine2 column index out of range: ${index}`)
    }
  }

  /**
   * Replaces an affine column with a vector (indices are zero-based).
   * Returns whether the column was replaced.
   */
  static setColumn(affine: Affine2, index: number, vector: Vector2, out = affine): boolean {
    if (!Number.isInteger(index) || index < 0 || index > 2) {
      return false
    }

    const { x, y } = vector
    Affine2.copy(affine, out)

    switch (index) {
      case 0:
        out.a = x
        out.b = y
        break
      case 1:
        out.c = x
        out.d = y
        break
      case 2:
        out.x = x
        out.y = y
        break
    }

    return true
  }

  /**
   * Writes an affine to a DataView as 32-bit float values.
   * @param value Instance whose components are written in serialization order.
   * @param dataView Destination view.
   * @param offset Byte offset to begin writing at.
   * @param endianness Pass true (the default) for little-endian; false for big-endian.
   * @returns The DataView, allowing chained writes.
   */
  static toBuffer(value: Affine2, dataView: DataView, offset = 0, endianness = true): DataView {
    dataView.setFloat32(offset, value.a, endianness)
    dataView.setFloat32(offset + 4, value.b, endianness)
    dataView.setFloat32(offset + 8, value.c, endianness)
    dataView.setFloat32(offset + 12, value.d, endianness)
    dataView.setFloat32(offset + 16, value.x, endianness)
    dataView.setFloat32(offset + 20, value.y, endianness)

    return dataView
  }

  /**
   * Reads an affine from a DataView as 32-bit float values.
   * @param dataView Source view.
   * @param offset Byte offset to begin reading at.
   * @param endianness Pass true (the default) for little-endian; false for big-endian.
   * @param out Optional Affine2 instance to populate.
   * @returns The populated Affine2.
   */
  static fromBuffer(dataView: DataView, offset = 0, endianness = true, out = new Affine2()): Affine2 {
    out.a = dataView.getFloat32(offset, endianness)
    out.b = dataView.getFloat32(offset + 4, endianness)
    out.c = dataView.getFloat32(offset + 8, endianness)
    out.d = dataView.getFloat32(offset + 12, endianness)
    out.x = dataView.getFloat32(offset + 16, endianness)
    out.y = dataView.getFloat32(offset + 20, endianness)

    return out
  }

  /**
   * Serializes an affine to an array.
   */
  static serialize(value: Affine2): Affine2Like {
    return [value.a, value.b, value.c, value.d, value.x, value.y]
  }

  /**
   * Deserializes an affine from an array.
   */
  static deserialize(value: Affine2Like, out = new Affine2()): Affine2 {
    out.a = value[0]
    out.b = value[1]
    out.c = value[2]
    out.d = value[3]
    out.x = value[4]
    out.y = value[5]

    return out
  }

  /**
   * Checks whether a value is a valid affine serial.
   */
  static validateSerial(value: unknown): value is Affine2Like {
    return Array.isArray(value) &&
      value.length === 6 &&
      typeof value[0] === 'number' &&
      typeof value[1] === 'number' &&
      typeof value[2] === 'number' &&
      typeof value[3] === 'number' &&
      typeof value[4] === 'number' &&
      typeof value[5] === 'number'
  }

  /**
   * Writes the identity transform.
   */
  static identity(out = new Affine2()):Affine2 {
    this.set(1, 0, 0, 0, 1, 0, out)

    return out
  }

  /**
   * Writes the zero transform.
   */
  static zero(out = new Affine2()):Affine2 {
    this.set(0, 0, 0, 0, 0, 0, out)

    return out
  }

  /**
   * Composes an affine from translation, rotation and scale.
   */
  static compose(translation: Vector2, orientation: Rotary, scale: Vector2, affine = new Affine2()):Affine2 {
    const { cos, sin } = orientation

    affine.a = cos * scale.x
    affine.b = sin * scale.x
    affine.c = -sin * scale.y
    affine.d = cos * scale.y
    affine.x = translation.x
    affine.y = translation.y

    return affine
  }

  /**
   * Decomposes an affine into translation, rotation and scale.
   */
  static decompose(
    affine: Affine2,
    position = new Vector2(),
    orientation = new Rotary(),
    scale = new Vector2()
  ):[Vector2,Rotary,Vector2] {
    const scaleX = new Vector2(affine.a, affine.b).magnitude()
    const scaleY = new Vector2(affine.c, affine.d).magnitude()

    position.x = affine.x
    position.y = affine.y

    orientation.cos = affine.a / scaleX
    orientation.sin = affine.b / scaleX

    scale.x = scaleX
    scale.y = scaleY

    return [position, orientation, scale]
  }

  /**
   * Multiplies two affines (out = affine1 * affine2).
   */
  static multiply(affine1: Affine2, affine2: Affine2, out = new Affine2()): Affine2{
    const { a: a1, b: b1, c: c1, d: d1, x: x1, y: y1 } = affine1
    const { a: a2, b: b2, c: c2, d: d2, x: x2, y: y2 } = affine2

    out.a = a2 * a1 + b2 * c1
    out.b = a2 * b1 + b2 * d1
    out.c = c2 * a1 + d2 * c1
    out.d = c2 * b1 + d2 * d1
    out.x = x2 * a1 + y2 * c1 + x1
    out.y = x2 * b1 + y2 * d1 + y1

    return out
  }

  /**
   * Divides two affines (out = affine1 * inverse(affine2)).
   */
  static divide(affine1: Affine2, affine2: Affine2, out = new Affine2()):Affine2 {
    const multiplier = this.inverse(affine2)

    this.multiply(affine1, multiplier, out)

    return out
  }

  /**
   * Computes the inverse of an affine.
   */
  static inverse(affine: Affine2, out = new Affine2()):Affine2 {
    const { a, b, c, d, x, y } = affine
    const det = a * d - b * c
    const invDet = 1 / det

    if (det === 0) return this.zero(out)

    out.a = d * invDet
    out.b = -b * invDet
    out.c = -c * invDet
    out.d = a * invDet
    out.x = (c * y - d * x) * invDet
    out.y = -(a * y - b * x) * invDet

    return out
  }

  /**
   * Translates an affine.
   */
  static translate(affine: Affine2, translation: Vector2, out = new Affine2()):Affine2 {
    out.a = affine.a
    out.b = affine.b
    out.c = affine.c
    out.d = affine.d
    out.x = affine.x + translation.x
    out.y = affine.y + translation.y

    return out
  }

  /**
   * Rotates an affine by a rotary angle.
   */
  static rotate(affine: Affine2, rotary: Rotary, out = new Affine2()): Affine2 {
    const { a, b, c, d, x, y } = affine
    const { cos, sin } = rotary

    out.a = a * cos - b * sin
    out.b = a * sin + b * cos
    out.c = c * cos - d * sin
    out.d = c * sin + d * cos
    out.x = x * cos - y * sin
    out.y = x * sin + y * cos

    return out
  }

  /**
   * Scales an affine by per-axis factors.
   */
  static scale(affine: Affine2, scale: Vector2, out = new Affine2()): Affine2 {
    out.a = affine.a * scale.x
    out.b = affine.b * scale.x
    out.c = affine.c * scale.y
    out.d = affine.d * scale.y
    out.x = affine.x
    out.y = affine.y

    return out
  }

  /**
   * Creates a look-at transform from eye to target.
   */
  static lookAt(eye: Vector2, target: Vector2, out = new Affine2()):Affine2 {
    const y = Vector2.subtract(target, eye)

    if (Vector2.magnitudeSquared(y) === 0) {
      y.x = 1
    }

    Vector2.normalize(y, y)

    out.a = y.x
    out.b = y.y
    out.c = -y.y
    out.d = y.x
    out.x = eye.y
    out.y = eye.y

    return out
  }

  /**
   * Transforms a vector by an affine.
   */
  static transform(affine: Affine2, v: Vector2, out = new Vector2()):Vector2 {
    const { a, b, c, d, x, y } = affine
    const { x: vx, y: vy } = v

    out.x = a * vx + c * vy + x
    out.y = b * vx + d * vy + y

    return out
  }

  /**
   * Transforms a vector by an affine's scale and rotation with no translation.
   */
    static transformWithoutTranslation(affine: Affine2, v: Vector2, out = new Vector2()):Vector2 {
    const { a, b, c, d } = affine
    const { x: vx, y: vy } = v

    out.x = a * vx + c * vy
    out.y = b * vx + d * vy

    return out
  }

  /**
   * Checks component-wise equality for two affines.
   */
  static equal(affine1: Affine2, affine2: Affine2):boolean {
    return (
      (affine1.a === affine2.a) &&
      (affine1.b === affine2.b) &&
      (affine1.c === affine2.c) &&
      (affine1.d === affine2.d) &&
      (affine1.x === affine2.x) &&
      (affine1.y === affine2.y)
    )
  }

  /**
   * Iterates over the affine components in row-major order.
   */
  * [Symbol.iterator](): IterableIterator<number> {
    yield this.a
    yield this.b
    yield this.c
    yield this.d
    yield this.x
    yield this.y
  }

  /**
   * The identity affine.
   */
  static readonly Identity = Affine2.identity()

  /**
   * The zero affine.
   */
  static readonly Zero = Affine2.zero()
}

export type Affine2Like = [number, number, number, number, number, number]
