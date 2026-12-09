import { fuzzyEqual, invert } from '../functions'
import { Vector2 } from '../vectors'

/**
 * Represents a 2x2 matrix.
 *
 * Matrix layout:
 * | a | c |
 * | b | d |
 */
export class Matrix2 {

  a!: number

  b!: number

  c!: number

  d!: number

  /**
   * Creates a matrix from raw components.
   */
  constructor(e11: number = 1, e12: number = 0, e21: number = 0, e22: number = 1) {
    this.a = e11
    this.b = e21
    this.c = e12
    this.d = e22
  }

  /**
   * Sets this matrix from raw components.
   */
  set(e11: number, e12: number, e21: number, e22: number): this {
    Matrix2.set(e11, e12, e21, e22, this)

    return this
  }

  /**
   * Copies another matrix into this one.
   */
  copy(other: Matrix2): this {
    Matrix2.copy(other, this)

    return this
  }

  /**
   * Creates a new matrix with the same components.
   */
  clone(): Matrix2 {
    return Matrix2.copy(this)
  }

  /**
   * Serializes this matrix.
   */
  serialize(): Matrix2Like {
    return Matrix2.serialize(this)
  }

  /**
   * Returns the indexed row as a vector (indices are zero-based).
   */
  getRow(index: number): Vector2 {
    return Matrix2.getRow(this, index)
  }

  /**
   * Replaces the indexed row with a vector (indices are zero-based).
   * Returns whether the row was replaced.
   */
  setRow(index: number, vector: Vector2): boolean {
    return Matrix2.setRow(this, index, vector, this)
  }

  /**
   * Returns the indexed column as a vector (indices are zero-based).
   */
  getColumn(index: number): Vector2 {
    return Matrix2.getColumn(this, index)
  }

  /**
   * Replaces the indexed column with a vector (indices are zero-based).
   * Returns whether the column was replaced.
   */
  setColumn(index: number, vector: Vector2): boolean {
    return Matrix2.setColumn(this, index, vector, this)
  }

  /**
   * Transposes this matrix in place.
   */
  transpose(): Matrix2 {
    return Matrix2.transpose(this)
  }

  /**
   * Returns the determinant of this matrix.
   */
  determinant(): number {
    return Matrix2.determinant(this)
  }

  /**
   * Returns the trace of this matrix.
   */
  trace(): number {
    return Matrix2.trace(this)
  }

  /**
   * Adds another matrix to this one.
   */
  add(matrix: Matrix2): Matrix2 {
    return Matrix2.add(this, matrix)
  }

  /**
   * Adds a scalar to each element.
   */
  addScalar(scalar: number): Matrix2 {
    return Matrix2.addScalar(this, scalar)
  }

  /**
   * Subtracts another matrix from this one.
   */
  subtract(matrix: Matrix2): Matrix2 {
    return Matrix2.subtract(this, matrix)
  }

  /**
   * Subtracts a scalar from each element.
   */
  subtractScalar(scalar: number): Matrix2 {
    return Matrix2.subtractScalar(this, scalar)
  }

  /**
   * Multiplies this matrix by another.
   */
  multiply(matrix: Matrix2): Matrix2 {
    return Matrix2.multiply(this, matrix)
  }

  /**
   * Multiplies this matrix by a vector.
   */
  multiplyVector(vector: Vector2): Vector2 {
    return Matrix2.multiplyVector(this, vector)
  }

  /**
   * Multiplies each element by a scalar.
   */
  multiplyScalar(scalar: number): Matrix2 {
    return Matrix2.multiplyScalar(this, scalar)
  }

  /**
   * Divides this matrix by another (this = this * inverse(matrix)).
   */
  divide(matrix: Matrix2): Matrix2 {
    return Matrix2.divide(this, matrix)
  }

  /**
   * Divides each element by a scalar.
   */
  divideScalar(scalar: number): Matrix2 {
    return Matrix2.divideScalar(this, scalar)
  }

  /**
   * Returns the inverse of this matrix.
   */
  inverse(): Matrix2 {
    return Matrix2.inverse(this)
  }

  /**
   * Returns the component-wise negation of this Matrix2.
   */
  negate(): Matrix2 {
    return Matrix2.negate(this)
  }

  /**
   * Checks component-wise equality.
   */
  equals(matrix: Matrix2): boolean {
    return Matrix2.equal(this, matrix)
  }

  /**
   * Checks approximate component-wise equality.
   */
  fuzzyEquals(matrix: Matrix2, tolerance: number): boolean {
    return Matrix2.fuzzyEqual(this, matrix, tolerance)
  }

  /**
   * Creates or overwrites a matrix from raw components.
   */
  static set(e11: number, e12: number, e21: number, e22: number, out = new Matrix2()): Matrix2 {
    out.a = e11
    out.b = e21
    out.c = e12
    out.d = e22

    return out
  }

  /**
   * Copies a matrix into an output matrix.
   */
  static copy(matrix: Matrix2, out = new Matrix2()): Matrix2 {
    out.a = matrix.a
    out.b = matrix.b
    out.c = matrix.c
    out.d = matrix.d

    return out
  }

  /**
   * Returns a matrix row as a vector (indices are zero-based).
   */
  static getRow(matrix: Matrix2, index: number, out = new Vector2()): Vector2 {
    switch (index) {
      case 0: return Vector2.set(matrix.a, matrix.c, out)
      case 1: return Vector2.set(matrix.b, matrix.d, out)
      default: throw new RangeError(`Matrix2 row index out of range: ${index}`)
    }
  }

  /**
   * Replaces a matrix row with a vector (indices are zero-based).
   * Returns whether the row was replaced.
   */
  static setRow(matrix: Matrix2, index: number, vector: Vector2, out = matrix): boolean {
    if (!Number.isInteger(index) || index < 0 || index > 1) {
      return false
    }

    const { x, y } = vector
    Matrix2.copy(matrix, out)

    switch (index) {
      case 0:
        out.a = x
        out.c = y
        break
      case 1:
        out.b = x
        out.d = y
        break
    }

    return true
  }

  /**
   * Returns a matrix column as a vector (indices are zero-based).
   */
  static getColumn(matrix: Matrix2, index: number, out = new Vector2()): Vector2 {
    switch (index) {
      case 0: return Vector2.set(matrix.a, matrix.b, out)
      case 1: return Vector2.set(matrix.c, matrix.d, out)
      default: throw new RangeError(`Matrix2 column index out of range: ${index}`)
    }
  }

  /**
   * Replaces a matrix column with a vector (indices are zero-based).
   * Returns whether the column was replaced.
   */
  static setColumn(matrix: Matrix2, index: number, vector: Vector2, out = matrix): boolean {
    if (!Number.isInteger(index) || index < 0 || index > 1) {
      return false
    }

    const { x, y } = vector
    Matrix2.copy(matrix, out)

    switch (index) {
      case 0:
        out.a = x
        out.b = y
        break
      case 1:
        out.c = x
        out.d = y
        break
    }

    return true
  }

  /**
   * Writes a matrix to a DataView as 32-bit float values.
   * @param value Instance whose components are written in serialization order.
   * @param dataView Destination view.
   * @param offset Byte offset to begin writing at.
   * @param endianness Pass true (the default) for little-endian; false for big-endian.
   * @returns The DataView, allowing chained writes.
   */
  static toBuffer(value: Matrix2, dataView: DataView, offset = 0, endianness = true): DataView {
    dataView.setFloat32(offset, value.a, endianness)
    dataView.setFloat32(offset + 4, value.b, endianness)
    dataView.setFloat32(offset + 8, value.c, endianness)
    dataView.setFloat32(offset + 12, value.d, endianness)

    return dataView
  }

  /**
   * Reads a matrix from a DataView as 32-bit float values.
   * @param dataView Source view.
   * @param offset Byte offset to begin reading at.
   * @param endianness Pass true (the default) for little-endian; false for big-endian.
   * @param out Optional Matrix2 instance to populate.
   * @returns The populated Matrix2.
   */
  static fromBuffer(dataView: DataView, offset = 0, endianness = true, out = new Matrix2()): Matrix2 {
    out.a = dataView.getFloat32(offset, endianness)
    out.b = dataView.getFloat32(offset + 4, endianness)
    out.c = dataView.getFloat32(offset + 8, endianness)
    out.d = dataView.getFloat32(offset + 12, endianness)

    return out
  }

  /**
   * Serializes a matrix to an array.
   */
  static serialize(value: Matrix2): Matrix2Like {
    return [value.a, value.b, value.c, value.d]
  }

  /**
   * Deserializes a matrix from an array.
   */
  static deserialize(value: Matrix2Like, out = new Matrix2()): Matrix2 {
    out.a = value[0]
    out.b = value[1]
    out.c = value[2]
    out.d = value[3]

    return out
  }

  /**
   * Checks whether a value is a valid matrix serial.
   */
  static validateSerial(value: unknown): value is Matrix2Like {
    return Array.isArray(value) &&
      value.length === 4 &&
      typeof value[0] === 'number' &&
      typeof value[1] === 'number' &&
      typeof value[2] === 'number' &&
      typeof value[3] === 'number'
  }

  /**
   * Transposes a matrix.
   */
  static transpose(matrix: Matrix2, out = new Matrix2()): Matrix2 {
    const { b } = matrix

    out.a = matrix.a
    out.b = matrix.c
    out.c = b
    out.d = matrix.d

    return out
  }

  /**
   * Writes the identity matrix.
   */
  static identity(out = new Matrix2()): Matrix2 {
    this.set(1, 0, 0, 1, out)

    return out
  }

  /**
   * Writes the zero matrix.
   */
  static zero(out = new Matrix2()): Matrix2 {
    this.set(0, 0, 0, 0, out)

    return out
  }

  /**
   * Computes the determinant of a matrix.
   */
  static determinant(matrix: Matrix2): number {
    return matrix.a * matrix.d - matrix.c * matrix.b
  }

  /**
   * Computes the trace of a matrix.
   */
  static trace(matrix: Matrix2): number {
    return matrix.a + matrix.d
  }

  /**
   * Adds two matrices.
   */
  static add(matrix1: Matrix2, matrix2: Matrix2, out = new Matrix2()): Matrix2 {
    out.a = matrix1.a + matrix2.a
    out.b = matrix1.b + matrix2.b
    out.c = matrix1.c + matrix2.c
    out.d = matrix1.d + matrix2.d

    return out
  }

  /**
   * Adds a scalar to each element.
   */
  static addScalar(matrix: Matrix2, scalar: number, out = new Matrix2()): Matrix2 {
    out.a = matrix.a + scalar
    out.b = matrix.b + scalar
    out.c = matrix.c + scalar
    out.d = matrix.d + scalar

    return out
  }

  /**
   * Subtracts two matrices.
   */
  static subtract(matrix1: Matrix2, matrix2: Matrix2, out = new Matrix2()): Matrix2 {
    out.a = matrix1.a - matrix2.a
    out.b = matrix1.b - matrix2.b
    out.c = matrix1.c - matrix2.c
    out.d = matrix1.d - matrix2.d

    return out
  }

  /**
   * Subtracts a scalar from each element.
   */
  static subtractScalar(matrix: Matrix2, scalar: number, out = new Matrix2()): Matrix2 {
    out.a = matrix.a - scalar
    out.b = matrix.b - scalar
    out.c = matrix.c - scalar
    out.d = matrix.d - scalar

    return out
  }

  /**
   * Multiplies two matrices.
   */
  static multiply(matrix1: Matrix2, matrix2: Matrix2, out = new Matrix2()): Matrix2 {
    const { a: aa, b: ab, c: ac, d: ad } = matrix1
    const { a: ba, b: bb, c: bc, d: bd } = matrix2

    out.a = aa * ba + ac * bb
    out.b = ab * ba + ad * bb
    out.c = aa * bc + ac * bd
    out.d = ab * bc + ad * bd

    return out
  }

  /**
   * Multiplies a matrix by a vector.
   */
  static multiplyVector(matrix: Matrix2, vector: Vector2, out = new Vector2()): Vector2 {
    const x = vector.x
    const y = vector.y

    out.x = matrix.a * x + matrix.c * y
    out.y = matrix.b * x + matrix.d * y

    return out
  }

  /**
   * Multiplies a matrix by a scalar.
   */
  static multiplyScalar(matrix: Matrix2, scalar: number, out = new Matrix2()): Matrix2 {
    out.a = matrix.a * scalar
    out.b = matrix.b * scalar
    out.c = matrix.c * scalar
    out.d = matrix.d * scalar

    return out
  }

  /**
   * Divides two matrices (out = matrix1 * inverse(matrix2)).
   */
  static divide(matrix1: Matrix2, matrix2: Matrix2, out = new Matrix2()): Matrix2 {
    const multiplier = this.inverse(matrix2)

    this.multiply(matrix1, multiplier, out)

    return out
  }

  /**
   * Divides a matrix by a scalar.
   */
  static divideScalar(matrix: Matrix2, scalar: number, out = new Matrix2()): Matrix2 {
    this.multiplyScalar(matrix, invert(scalar), out)

    return out
  }

  /**
   * Computes the inverse of a matrix.
   */
  static inverse(matrix: Matrix2, out = new Matrix2()): Matrix2 {
    const { a, b, c, d } = matrix
    const det = this.determinant(matrix)

    if (det === 0) {
      return this.zero(out)
    }

    const detInv = invert(det)

    out.a = detInv * d
    out.b = detInv * -b
    out.c = detInv * -c
    out.d = detInv * a

    return out
  }

  /**
   * Negates each component of a Matrix2.
   */
  static negate(value: Matrix2, out = new Matrix2()): Matrix2 {
    out.a = -value.a
    out.b = -value.b
    out.c = -value.c
    out.d = -value.d

    return out
  }

  /**
   * Checks component-wise equality for two matrices.
   */
  static equal(matrix1: Matrix2, matrix2: Matrix2): boolean {
    return (
      matrix1.a === matrix2.a &&
      matrix1.b === matrix2.b &&
      matrix1.c === matrix2.c &&
      matrix1.d === matrix2.d
    )
  }

  /**
   * Checks approximate component-wise equality for two matrices.
   */
  static fuzzyEqual(matrix1: Matrix2, matrix2: Matrix2, tolerance: number): boolean {
    return (
      fuzzyEqual(matrix1.a, matrix2.a, tolerance) &&
      fuzzyEqual(matrix1.b, matrix2.b, tolerance) &&
      fuzzyEqual(matrix1.c, matrix2.c, tolerance) &&
      fuzzyEqual(matrix1.d, matrix2.d, tolerance)
    )
  }

  /**
   * Iterates over the matrix components in column-major order.
   */
  * [Symbol.iterator](): IterableIterator<number> {
    yield this.a
    yield this.b
    yield this.c
    yield this.d
  }

  /**
   * The identity matrix.
   */
  static readonly Identity = Matrix2.identity()

  /**
   * The zero matrix.
   */
  static readonly Zero = Matrix2.zero()
}

export type Matrix2Like = [number, number, number, number]
