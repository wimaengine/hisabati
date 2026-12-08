export class BVector2 {

  x: boolean

  y: boolean

  constructor(x: boolean = false, y: boolean = false) {
    this.x = x
    this.y = y
  }

  /**
   * Returns true when both components are true.
   */
  all(): boolean {
    return BVector2.all(this)
  }

  /**
   * Returns true when either component is true.
   */
  any(): boolean {
    return BVector2.any(this)
  }

  /**
   * Returns a vector with each component negated.
   */
  not(): BVector2 {
    return BVector2.not(this)
  }

  /**
   * Serializes this boolean vector.
   */
  serialize(): BVector2Like {
    return BVector2.serialize(this)
  }

  /**
   * Returns true when both components of a boolean vector are true.
   */
  static all(vector: BVector2): boolean {
    return vector.x && vector.y
  }

  /**
   * Returns true when either component of a boolean vector is true.
   */
  static any(vector: BVector2): boolean {
    return vector.x || vector.y
  }

  /**
   * Negates each component of a boolean vector.
   */
  static not(vector: BVector2, out = new BVector2()): BVector2 {
    out.x = !vector.x
    out.y = !vector.y

    return out
  }

  /**
   * Writes a boolean vector to a DataView as one byte per component.
   * @param value Vector whose components are written in serialization order.
   * @param dataView Destination view.
   * @param offset Byte offset to begin writing at.
   * @returns The DataView, allowing chained writes.
   */
  static toBuffer(value: BVector2, dataView: DataView, offset = 0): DataView {
    dataView.setUint8(offset, value.x ? 1 : 0)
    dataView.setUint8(offset + 1, value.y ? 1 : 0)

    return dataView
  }

  /**
   * Reads a boolean vector from a DataView as one byte per component.
   * @param dataView Source view.
   * @param offset Byte offset to begin reading at.
   * @param out Optional BVector2 instance to populate.
   * @returns The populated BVector2.
   */
  static fromBuffer(dataView: DataView, offset = 0, out = new BVector2()): BVector2 {
    out.x = dataView.getUint8(offset) !== 0
    out.y = dataView.getUint8(offset + 1) !== 0

    return out
  }

  /**
   * Serializes a boolean vector to an object.
   */
  static serialize(value: BVector2): BVector2Like {
    return {
      x: value.x,
      y: value.y
    }
  }

  /**
   * Deserializes a boolean vector from an object.
   */
  static deserialize(value: BVector2Like, out = new BVector2()): BVector2 {
    out.x = value.x
    out.y = value.y

    return out
  }

  /**
   * Checks whether a value is a valid boolean vector serial.
   */
  static validateSerial(value: unknown): value is BVector2Like {
    if (!value || typeof value !== 'object') {
      return false
    }

    if (!('x' in value) || !('y' in value)) {
      return false
    }

    const serial = value as BVector2Like

    return typeof serial.x === 'boolean' && typeof serial.y === 'boolean'
  }
}

export type BVector2Like = {
  x: boolean
  y: boolean
}
