export class BVector4 {

  x: boolean

  y: boolean

  z: boolean

  w: boolean

  constructor(x: boolean = false, y: boolean = false, z: boolean = false, w: boolean = false) {
    this.x = x
    this.y = y
    this.z = z
    this.w = w
  }

  /**
   * Returns true when all components are true.
   */
  all(): boolean {
    return BVector4.all(this)
  }

  /**
   * Returns true when at least one component is true.
   */
  any(): boolean {
    return BVector4.any(this)
  }

  /**
   * Returns a vector with each component negated.
   */
  not(): BVector4 {
    return BVector4.not(this)
  }

  /**
   * Serializes this boolean vector.
   */
  serialize(): BVector4Like {
    return BVector4.serialize(this)
  }

  /**
   * Returns true when all components of a boolean vector are true.
   */
  static all(vector: BVector4): boolean {
    return vector.x && vector.y && vector.z && vector.w
  }

  /**
   * Returns true when at least one component of a boolean vector is true.
   */
  static any(vector: BVector4): boolean {
    return vector.x || vector.y || vector.z || vector.w
  }

  /**
   * Negates each component of a boolean vector.
   */
  static not(vector: BVector4, out = new BVector4()): BVector4 {
    out.x = !vector.x
    out.y = !vector.y
    out.z = !vector.z
    out.w = !vector.w

    return out
  }

  /**
   * Writes a boolean vector to a DataView as one byte per component.
   * @param value Vector whose components are written in serialization order.
   * @param dataView Destination view.
   * @param offset Byte offset to begin writing at.
   * @returns The DataView, allowing chained writes.
   */
  static toBuffer(value: BVector4, dataView: DataView, offset = 0): DataView {
    dataView.setUint8(offset, value.x ? 1 : 0)
    dataView.setUint8(offset + 1, value.y ? 1 : 0)
    dataView.setUint8(offset + 2, value.z ? 1 : 0)
    dataView.setUint8(offset + 3, value.w ? 1 : 0)

    return dataView
  }

  /**
   * Reads a boolean vector from a DataView as one byte per component.
   * @param dataView Source view.
   * @param offset Byte offset to begin reading at.
   * @param out Optional BVector4 instance to populate.
   * @returns The populated BVector4.
   */
  static fromBuffer(dataView: DataView, offset = 0, out = new BVector4()): BVector4 {
    out.x = dataView.getUint8(offset) !== 0
    out.y = dataView.getUint8(offset + 1) !== 0
    out.z = dataView.getUint8(offset + 2) !== 0
    out.w = dataView.getUint8(offset + 3) !== 0

    return out
  }

  /**
   * Serializes a boolean vector to an object.
   */
  static serialize(value: BVector4): BVector4Like {
    return {
      x: value.x,
      y: value.y,
      z: value.z,
      w: value.w
    }
  }

  /**
   * Deserializes a boolean vector from an object.
   */
  static deserialize(value: BVector4Like, out = new BVector4()): BVector4 {
    out.x = value.x
    out.y = value.y
    out.z = value.z
    out.w = value.w

    return out
  }

  /**
   * Checks whether a value is a valid boolean vector serial.
   */
  static validateSerial(value: unknown): value is BVector4Like {
    if (!value || typeof value !== 'object') {
      return false
    }

    if (!('x' in value) || !('y' in value) || !('z' in value) || !('w' in value)) {
      return false
    }

    const serial = value as BVector4Like

    return typeof serial.x === 'boolean' &&
      typeof serial.y === 'boolean' &&
      typeof serial.z === 'boolean' &&
      typeof serial.w === 'boolean'
  }
}

export type BVector4Like = {
  x: boolean
  y: boolean
  z: boolean
  w: boolean
}
