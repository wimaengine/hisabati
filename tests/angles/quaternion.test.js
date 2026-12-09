import { test, describe } from "node:test";
import { Matrix3, Quaternion, Vector3, PI } from "../../dist/index.module.js";
import { deepStrictEqual, strictEqual } from "node:assert";

describe("Testing `Quaternion`", () => {
    test('`Quaternion` constructor works correctly', () => {
        const quaternion = new Quaternion(1, 2, 3, 4)

        strictEqual(quaternion.x, 1)
        strictEqual(quaternion.y, 2)
        strictEqual(quaternion.z, 3)
        strictEqual(quaternion.w, 4)
    })

    test('`Quaternion` default constructor is identity', () => {
        const quaternion = new Quaternion()
        const expected = new Quaternion(0, 0, 0, 1)

        deepStrictEqual(quaternion, expected)
    })

    test('`Quaternion.set` sets correctly', () => {
        const quaternion = Quaternion.set(1, 2, 3, 4)
        const expected = new Quaternion(1, 2, 3, 4)

        deepStrictEqual(quaternion, expected)
    })

    test('`Quaternion.copy` copies correctly', () => {
        const quaternion = new Quaternion(1, 2, 3, 4)
        const actual = Quaternion.copy(quaternion)
        const expected = new Quaternion(1, 2, 3, 4)

        deepStrictEqual(actual, expected)
    })

    test("`Quaternion` serializes correctly", () => {
        const quaternion = new Quaternion(1, 2, 3, 4)
        const serial = Quaternion.serialize(quaternion)

        deepStrictEqual(serial, { x: 1, y: 2, z: 3, w: 4 })
        deepStrictEqual(quaternion.serialize(), serial)
        strictEqual(Quaternion.validateSerial(serial), true)
    })

    test("`Quaternion` deserializes correctly", () => {
        const serial = { x: 1, y: 2, z: 3, w: 4 }
        const expected = new Quaternion(1, 2, 3, 4)

        deepStrictEqual(Quaternion.deserialize(serial), expected)
    })

    test('`Quaternion.identity` is identity', () => {
        const quaternion = Quaternion.identity()
        const expected = new Quaternion(0, 0, 0, 1)

        deepStrictEqual(quaternion, expected)
    })

    test('`Quaternion.zero` is zero', () => {
        const quaternion = Quaternion.zero()
        const expected = new Quaternion(0, 0, 0, 0)

        deepStrictEqual(quaternion, expected)
    })

    test("`Quaternion.magnitudeSquared` operates correctly", () => {
        const operand = new Quaternion(3, 4, 0, 0)

        deepStrictEqual(Quaternion.magnitudeSquared(operand), 25)
    })

    test("`Quaternion.magnitude` operates correctly", () => {
        const operand = new Quaternion(3, 4, 0, 0)

        deepStrictEqual(Quaternion.magnitude(operand), 5)
    })

    test("`Quaternion.normalize` returns a unit vector", () => {
        const quaternion = new Quaternion(0, 0, 0, 1)
        const normalized = Quaternion.normalize(quaternion)

        strictEqual(Quaternion.magnitude(normalized), 1)
    })

    test("`Quaternion.normalize` preserves direction", () => {
        const quaternion = new Quaternion(0, 10, 0, 0)
        const expected = new Quaternion(0, 1, 0, 0)
        const actual = Quaternion.normalize(quaternion)

        deepStrictEqual(actual, expected)
    })

    test("`Quaternion.dot` operates correctly", () => {
        const operand1 = new Quaternion(1, 2, 9, 8)
        const operand2 = new Quaternion(3, 4, 7, 6)

        deepStrictEqual(Quaternion.dot(operand1, operand2), 122)
    })

    test('`Quaternion.conjugate` operates correctly', () => {
        const quaternion = new Quaternion(1, -2, 3, 4)
        const actual = Quaternion.conjugate(quaternion)
        const expected = new Quaternion(-1, 2, -3, 4)

        deepStrictEqual(actual, expected)
    })

    test("`Quaternion.multiply` operates correctly", () => {
        const quat1 = new Quaternion(0, 1, 0, 0)
        const quat2 = new Quaternion(0, -1, 0, 0)
        const expected = new Quaternion(0, 0, 0, 1)
        const actual = Quaternion.multiply(quat1, quat2)

        deepStrictEqual(actual, expected)
    })

    test("`Quaternion.rotateX` operates correctly", () => {
        const expected = new Quaternion(1, 0, 0, 0)
        const actual = Quaternion.rotateX(PI)

        strictEqual(Quaternion.fuzzyEqual(actual, expected), true)
    })

    test("`Quaternion.rotateY` operates correctly", () => {
        const expected = new Quaternion(0, 1, 0, 0)
        const actual = Quaternion.rotateY(PI)

        strictEqual(Quaternion.fuzzyEqual(actual, expected), true)
    })

    test("`Quaternion.rotateZ` operates correctly", () => {
        const expected = new Quaternion(0, 0, 1, 0)
        const actual = Quaternion.rotateZ(PI)

        strictEqual(Quaternion.fuzzyEqual(actual, expected), true)
    })

    test("`Quaternion.toAxisAngle` converts a normalized quaternion", () => {
        const axis = new Vector3(2, -3, 6).normalize()
        const angle = 1.2
        const quaternion = Quaternion.fromAxisAngle(axis, angle)
        const [actualAxis, actualAngle] = Quaternion.toAxisAngle(quaternion)

        strictEqual(Vector3.fuzzyEqual(actualAxis, axis, 1e-10), true)
        strictEqual(Math.abs(actualAngle - angle) < 1e-10, true)
    })

    test("`Quaternion.toAxisAngle` returns the default axis for identity", () => {
        const [axis, angle] = Quaternion.toAxisAngle(Quaternion.identity())

        deepStrictEqual(axis, new Vector3(1, 0, 0))
        strictEqual(angle, 0)
    })

    test("`Quaternion.toAxisAngle` returns the equivalent shortest representation", () => {
        const quaternion = Quaternion.fromAxisAngle(new Vector3(0, 0, 1), PI * 1.5)
        const [axis, angle] = Quaternion.toAxisAngle(quaternion)

        strictEqual(Vector3.fuzzyEqual(axis, new Vector3(0, 0, -1), 1e-10), true)
        strictEqual(Math.abs(angle - PI * 0.5) < 1e-10, true)
    })

    test("`Quaternion.toAxisAngle` handles equivalent negated quaternions", () => {
        const quaternion = Quaternion.fromAxisAngle(new Vector3(1, 2, 3).normalize(), 0.8)
        const negated = new Quaternion(-quaternion.x, -quaternion.y, -quaternion.z, -quaternion.w)
        const [axis, angle] = Quaternion.toAxisAngle(quaternion)
        const [negatedAxis, negatedAngle] = Quaternion.toAxisAngle(negated)

        strictEqual(Vector3.fuzzyEqual(negatedAxis, axis, 1e-10), true)
        strictEqual(Math.abs(negatedAngle - angle) < 1e-10, true)
    })

    test("`Quaternion.toRotationMatrix` converts identity", () => {
        deepStrictEqual(Quaternion.toRotationMatrix(Quaternion.identity()), new Matrix3())
    })

    test("`Quaternion.toRotationMatrix` converts a half turn around Z", () => {
        const quaternion = new Quaternion(0, 0, 1, 0)
        const expected = new Matrix3(
            -1, 0, 0,
            0, -1, 0,
            0, 0, 1
        )

        strictEqual(Matrix3.fuzzyEqual(Quaternion.toRotationMatrix(quaternion), expected, 1e-10), true)
    })

    test("`Quaternion.toRotationMatrix` writes to an output matrix", () => {
        const quaternion = new Quaternion(1, 0, 0, 0)
        const out = new Matrix3()

        strictEqual(Quaternion.toRotationMatrix(quaternion, out), out)
        strictEqual(Matrix3.fuzzyEqual(out, new Matrix3(
            1, 0, 0,
            0, -1, 0,
            0, 0, -1
        ), 1e-10), true)
    })

    test("`Quaternion.toRotationMatrix` round trips through `fromRotationMatrix`", () => {
        const quaternion = Quaternion.fromAxisAngle(new Vector3(2, -3, 6).normalize(), 1.2)
        const reconstructed = Quaternion.fromRotationMatrix(Quaternion.toRotationMatrix(quaternion))

        strictEqual(Math.abs(Quaternion.dot(quaternion, reconstructed) - 1) < 1e-10, true)
    })

    test("`Quaternion.equal` checks equality correctly", () => {
        const vector1 = new Quaternion(2, 5, 8, 3)
        const vector2 = new Quaternion(2, 5, 8, 3)

        strictEqual(Quaternion.equal(vector1, vector2), true)
    })

    test("`Quaternion.Identity` is identity", () => {
        const expected = new Quaternion(0, 0, 0, 1)
        deepStrictEqual(Quaternion.Identity, expected)
    })

    test("`Quaternion.Zero` is zero", () => {
        const expected = new Quaternion(0, 0, 0, 0)
        deepStrictEqual(Quaternion.Zero, expected)
    })
})
