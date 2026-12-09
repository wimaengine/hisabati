import { lerp } from '../interpolation'

/**
 * Wrapper class since JavaScript doesn't support references to numbers explicitly.
 */
export class Angle {

  /**
   * Orientation in radians.
   *
   */
  value = 0

  /**
   * Creates an angle in radians.
   */
  constructor(rad: number = 0) {
    this.value = rad
  }

  /**
   * Serializes this angle.
   */
  serialize(): AngleLike {
    return Angle.serialize(this)
  }

  /**
   * Returns this angle with its direction negated.
   */
  negate(): Angle {
    return Angle.negate(this)
  }

  /**
   * Linearly interpolates between two angles.
   */
  static lerp(a: Angle, b: Angle, t: number, out: Angle): void {
    out.value = lerp(a.value, b.value, t)
  }

  /**
   * Copies an angle into an output angle.
   */
  static copy(angle: Angle, out = new Angle()): Angle {
    out.value = angle.value

    return out
  }

  /**
   * Negates an angle's radians.
   */
  static negate(angle: Angle, out = new Angle()): Angle {
    out.value = -angle.value

    return out
  }

  /**
   * Writes an angle to a DataView as 32-bit float values.
   * @param value Instance whose components are written in serialization order.
   * @param dataView Destination view.
   * @param offset Byte offset to begin writing at.
   * @param endianness Pass true (the default) for little-endian; false for big-endian.
   * @returns The DataView, allowing chained writes.
   */
  static toBuffer(value: Angle, dataView: DataView, offset = 0, endianness = true): DataView {
    dataView.setFloat32(offset, value.value, endianness)

    return dataView
  }

  /**
   * Reads an angle from a DataView as 32-bit float values.
   * @param dataView Source view.
   * @param offset Byte offset to begin reading at.
   * @param endianness Pass true (the default) for little-endian; false for big-endian.
   * @param out Optional Angle instance to populate.
   * @returns The populated Angle.
   */
  static fromBuffer(dataView: DataView, offset = 0, endianness = true, out = new Angle()): Angle {
    out.value = dataView.getFloat32(offset, endianness)

    return out
  }

  /**
   * Serializes an angle to a number.
   */
  static serialize(value: Angle): AngleLike {
    return value.value
  }

  /**
   * Deserializes an angle from a number.
   */
  static deserialize(value: AngleLike, out = new Angle()): Angle {
    out.value = value

    return out
  }

  /**
   * Checks whether a value is a valid angle serial.
   */
  static validateSerial(value: unknown): value is AngleLike {
    return typeof value === 'number'
  }
}

export type AngleLike = number
