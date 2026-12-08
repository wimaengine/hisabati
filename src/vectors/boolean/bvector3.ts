export class BVector3 {

  x: boolean

  y: boolean

  z: boolean

  constructor(x: boolean = false, y: boolean = false, z: boolean = false) {
    this.x = x
    this.y = y
    this.z = z
  }

  /**
   * Returns true when all components are true.
   */
  all(): boolean {
    return BVector3.all(this)
  }

  /**
   * Returns true when at least one component is true.
   */
  any(): boolean {
    return BVector3.any(this)
  }

  /**
   * Returns a vector with each component negated.
   */
  not(): BVector3 {
    return BVector3.not(this)
  }

  /**
   * Serializes this boolean vector.
   */
  serialize(): BVector3Like {
    return BVector3.serialize(this)
  }

  /**
   * Returns true when all components of a boolean vector are true.
   */
  static all(vector: BVector3): boolean {
    return vector.x && vector.y && vector.z
  }

  /**
   * Returns true when at least one component of a boolean vector is true.
   */
  static any(vector: BVector3): boolean {
    return vector.x || vector.y || vector.z
  }

  /**
   * Negates each component of a boolean vector.
   */
  static not(vector: BVector3, out = new BVector3()): BVector3 {
    out.x = !vector.x
    out.y = !vector.y
    out.z = !vector.z

    return out
  }

  /**
   * Writes a boolean vector to a DataView as one byte per component.
   * @param value Vector whose components are written in serialization order.
   * @param dataView Destination view.
   * @param offset Byte offset to begin writing at.
   * @returns The DataView, allowing chained writes.
   */
  static toBuffer(value: BVector3, dataView: DataView, offset = 0): DataView {
    dataView.setUint8(offset, value.x ? 1 : 0)
    dataView.setUint8(offset + 1, value.y ? 1 : 0)
    dataView.setUint8(offset + 2, value.z ? 1 : 0)

    return dataView
  }

  /**
   * Reads a boolean vector from a DataView as one byte per component.
   * @param dataView Source view.
   * @param offset Byte offset to begin reading at.
   * @param out Optional BVector3 instance to populate.
   * @returns The populated BVector3.
   */
  static fromBuffer(dataView: DataView, offset = 0, out = new BVector3()): BVector3 {
    out.x = dataView.getUint8(offset) !== 0
    out.y = dataView.getUint8(offset + 1) !== 0
    out.z = dataView.getUint8(offset + 2) !== 0

    return out
  }

  /**
   * Serializes a boolean vector to an object.
   */
  static serialize(value: BVector3): BVector3Like {
    return {
      x: value.x,
      y: value.y,
      z: value.z
    }
  }

  /**
   * Deserializes a boolean vector from an object.
   */
  static deserialize(value: BVector3Like, out = new BVector3()): BVector3 {
    out.x = value.x
    out.y = value.y
    out.z = value.z

    return out
  }

  /**
   * Checks whether a value is a valid boolean vector serial.
   */
  static validateSerial(value: unknown): value is BVector3Like {
    if (!value || typeof value !== 'object') {
      return false
    }

    if (!('x' in value) || !('y' in value) || !('z' in value)) {
      return false
    }

    const serial = value as BVector3Like

    return typeof serial.x === 'boolean' &&
      typeof serial.y === 'boolean' &&
      typeof serial.z === 'boolean'
  }
}

export type BVector3Like = {
  x: boolean
  y: boolean
  z: boolean
}
