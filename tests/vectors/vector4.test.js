import { test, describe } from "node:test";
import { Vector4 } from "../../dist/index.module.js";
import { deepStrictEqual, strictEqual } from "node:assert";

describe("Testing `Vector4`", () => {
    test("`Vector4` default constructor is zero", () => {
        const vector = new Vector4()
        const expected = new Vector4(0, 0, 0, 0)

        deepStrictEqual(vector, expected)
    })

    test("`Vector4.copy` copies correctly", () => {
        const vector = new Vector4(1, 2, 3, 4)
        const expected = Vector4.copy(vector)

        deepStrictEqual(vector, expected)
    })

    test("`Vector4` serializes correctly", () => {
        const vector = new Vector4(1, 2, 3, 4)
        const serial = Vector4.serialize(vector)

        deepStrictEqual(serial, { x: 1, y: 2, z: 3, w: 4 })
        deepStrictEqual(vector.serialize(), serial)
        strictEqual(Vector4.validateSerial(serial), true)
    })

    test("`Vector4` deserializes correctly", () => {
        const serial = { x: 1, y: 2, z: 3, w: 4 }
        const expected = new Vector4(1, 2, 3, 4)

        deepStrictEqual(Vector4.deserialize(serial), expected)
    })

    test("`Vector4.set` sets correctly", () => {
        const vector = Vector4.set(1, 2, 3, 4)
        const expected = new Vector4(1, 2, 3, 4)

        deepStrictEqual(vector, expected)
    })

    test("`Vector4.splat` splats correctly", () => {
        const vector = Vector4.splat(1)
        const expected = new Vector4(1, 1, 1, 1)

        deepStrictEqual(vector, expected)
    })

    test("`Vector4.normalize` returns a unit vector", () => {
        const vector = new Vector4(0, 0, 0, 1)
        const normalized = Vector4.normalize(vector)

        strictEqual(Vector4.magnitude(normalized), 1)
    })

    test("`Vector4.normalize` preserves direction", () => {
        const vector = new Vector4(0, 10, 0, 0)
        const expected = new Vector4(0, 1, 0, 0)
        const actual = Vector4.normalize(vector)

        deepStrictEqual(actual, expected)
    })

    test("`Vector4.setMagnitude` sets length correctly", () => {
        const vector = new Vector4(3, 6, 7, 34)
        const actual = Vector4.setMagnitude(vector, 10)

        deepStrictEqual(Vector4.magnitude(actual), 10)
    })

    test("`Vector4.setMagnitude` preserves direction", () => {
        const vector = new Vector4(0, 1, 0, 0)
        const expected = new Vector4(0, 10, 0, 0)
        const actual = Vector4.setMagnitude(vector, 10)

        deepStrictEqual(actual, expected)
    })

    test("`Vector4.magnitudeSquared` operates correctly", () => {
        const operand = new Vector4(3, 4, 0, 0)

        deepStrictEqual(Vector4.magnitudeSquared(operand), 25)
    })

    test("`Vector4.magnitude` operates correctly", () => {
        const operand = new Vector4(3, 4, 0, 0)

        deepStrictEqual(Vector4.magnitude(operand), 5)
    })

    test("`Vector4.minElement` returns the smallest component", () => {
        strictEqual(Vector4.minElement(new Vector4(5, 3, -9, 1)), -9)
    })

    test("`Vector4.maxElement` returns the largest component", () => {
        strictEqual(Vector4.maxElement(new Vector4(5, -6, 2, 11)), 11)
    })

    test("`Vector4.elementSum` adds all four components", () => {
        strictEqual(Vector4.elementSum(new Vector4(2, -7, 4, 10)), 9)
    })

    test("`Vector4.elementProduct` multiplies all four components", () => {
        strictEqual(Vector4.elementProduct(new Vector4(2, -3, 4, 5)), -120)
    })

    test("`Vector4.distanceToSquared` operates correctly", () => {
        const from = new Vector4(5, 3, 0, 0)
        const to = new Vector4(10, 15, 0, 0)

        deepStrictEqual(Vector4.distanceToSquared(from, to), 169)
    })

    test("`Vector4.distanceTo` operates correctly", () => {
        const from = new Vector4(5, 3, 0, 0)
        const to = new Vector4(10, 15, 0, 0)

        deepStrictEqual(Vector4.distanceTo(from, to), 13)
    })

    test("`Vector4.add` operates correctly", () => {
        const operand1 = new Vector4(1, 2, 3, 4)
        const operand2 = new Vector4(1, 2, 3, 4)
        const expected = new Vector4(2, 4, 6, 8)
        const actual = Vector4.add(operand1, operand2)

        deepStrictEqual(actual, expected)
    })

    test("`Vector4.addScalar` operates correctly", () => {
        const operand1 = new Vector4(1, 2, 3, 5)
        const expected = new Vector4(2, 3, 4, 6)
        const actual = Vector4.addScalar(operand1, 1)

        deepStrictEqual(actual, expected)
    })

    test("`Vector4.subtract` operates correctly", () => {
        const operand1 = new Vector4(1, 2, 3, 4)
        const operand2 = new Vector4(1, 2, 3, 4)
        const expected = new Vector4(0, 0, 0)
        const actual = Vector4.subtract(operand1, operand2)

        deepStrictEqual(actual, expected)
    })

    test("`Vector4.subtractScalar` operates correctly", () => {
        const operand1 = new Vector4(3, 5, 7, 8)
        const expected = new Vector4(2, 4, 6, 7)
        const actual = Vector4.subtractScalar(operand1, 1)

        deepStrictEqual(actual, expected)
    })

    test("`Vector4.min` returns the minimum of each component", () => {
        const left = new Vector4(5, -2, 7, -8)
        const right = new Vector4(-1, 4, 3, -6)
        const expected = new Vector4(-1, -2, 3, -8)

        deepStrictEqual(Vector4.min(left, right), expected)

        const out = new Vector4(9, 9, 9, 9)

        strictEqual(Vector4.min(left, right, out), out)
        deepStrictEqual(out, expected)
        deepStrictEqual(left, new Vector4(5, -2, 7, -8))
        deepStrictEqual(right, new Vector4(-1, 4, 3, -6))
    })

    test("`Vector4.max` returns the maximum of each component", () => {
        const left = new Vector4(5, -2, 7, -8)
        const right = new Vector4(-1, 4, 3, -6)
        const expected = new Vector4(5, 4, 7, -6)

        deepStrictEqual(Vector4.max(left, right), expected)

        const out = new Vector4(9, 9, 9, 9)

        strictEqual(Vector4.max(left, right, out), out)
        deepStrictEqual(out, expected)
        deepStrictEqual(left, new Vector4(5, -2, 7, -8))
        deepStrictEqual(right, new Vector4(-1, 4, 3, -6))
    })

    test("`Vector4.multiply` operates correctly", () => {
        const operand1 = new Vector4(2, 4, 6, 5)
        const operand2 = new Vector4(2, 4, 8, 7)
        const expected = new Vector4(4, 16, 48, 35)
        const actual = Vector4.multiply(operand1, operand2)

        deepStrictEqual(actual, expected)
    })

    test("`Vector4.multiplyScalar` operates correctly", () => {
        const operand1 = new Vector4(3, 5, 7, 10)
        const expected = new Vector4(9, 15, 21, 30)
        const actual = Vector4.multiplyScalar(operand1, 3)

        deepStrictEqual(actual, expected)
    })

    test("`Vector4.divide` operates correctly", () => {
        const operand1 = new Vector4(4, 6, 18, 40)
        const operand2 = new Vector4(2, 3, 9, 20)
        const expected = new Vector4(2, 2, 2, 2)
        const actual = Vector4.divide(operand1, operand2)

        deepStrictEqual(actual, expected)
    })

    test("`Vector4.divideScalar` operates correctly", () => {
        const operand1 = new Vector4(6, 15, 24, 30)
        const expected = new Vector4(2, 5, 8, 10)
        const actual = Vector4.divideScalar(operand1, 3)

        deepStrictEqual(actual, expected)
    })

    test("`Vector4.reverse` operates correctly", () => {
        const operand = new Vector4(4, 6, -8, 5)
        const expected = new Vector4(-4, -6, 8, -5)
        const actual = Vector4.reverse(operand)

        deepStrictEqual(actual, expected)
    })

    test("`Vector4.invert` operates correctly", () => {
        const vector = new Vector4(0.5, 0.5, 0.25, -0.25)
        const expected = new Vector4(2, 2, 4, -4)
        const actual = Vector4.inverse(vector)

        deepStrictEqual(actual, expected)
    })

    test("`Vector4.dot` operates correctly", () => {
        const operand1 = new Vector4(1, 2, 9, 8)
        const operand2 = new Vector4(3, 4, 7, 6)

        deepStrictEqual(Vector4.dot(operand1, operand2), 122)
    })

    test("`Vector4.project` projects onto a non-unit diagonal axis", () => {
        const vector = new Vector4(4, 1, 2, 5)
        const axis = new Vector4(1, 0, 1, 0)

        deepStrictEqual(Vector4.project(vector, axis), new Vector4(3, 0, 3, 0))
        deepStrictEqual(vector, new Vector4(4, 1, 2, 5))
        deepStrictEqual(axis, new Vector4(1, 0, 1, 0))
    })

    test("`Vector4.project` returns zero for a perpendicular vector", () => {
        deepStrictEqual(
            Vector4.project(new Vector4(1, 2, -1, 3), new Vector4(1, 0, 1, 0)),
            new Vector4(0, 0, 0, 0)
        )
    })

    test("`Vector4.project` returns zero for a zero axis", () => {
        deepStrictEqual(
            Vector4.project(new Vector4(3, -4, 5, -6), new Vector4(0, 0, 0, 0)),
            new Vector4(0, 0, 0, 0)
        )
    })

    test("`Vector4.unproject` returns the component perpendicular to a diagonal axis", () => {
        const vector = new Vector4(4, 1, 2, 5)
        const axis = new Vector4(1, 0, 1, 0)

        deepStrictEqual(Vector4.unproject(vector, axis), new Vector4(1, 1, -1, 5))
        deepStrictEqual(vector, new Vector4(4, 1, 2, 5))
        deepStrictEqual(axis, new Vector4(1, 0, 1, 0))
    })

    test("`Vector4.unproject` returns zero for a vector parallel to the axis", () => {
        deepStrictEqual(
            Vector4.unproject(new Vector4(2, 0, 2, 0), new Vector4(1, 0, 1, 0)),
            new Vector4(0, 0, 0, 0)
        )
    })

    test("`Vector4.unproject` returns the vector for a zero axis", () => {
        deepStrictEqual(
            Vector4.unproject(new Vector4(3, -4, 5, -6), new Vector4(0, 0, 0, 0)),
            new Vector4(3, -4, 5, -6)
        )
    })

    test("`Vector4.lerp` operates correctly", () => {
        const operand1 = new Vector4(10, 10, 10, 50)
        const operand2 = new Vector4(20, 20, 20, 30)
        const expected = new Vector4(15, 15, 15, 40)
        const actual = Vector4.lerp(operand1, operand2, 0.5)

        deepStrictEqual(actual, expected)
    })

    test("`Vector4.map` maps components and passes their indices", () => {
        const vector = new Vector4(2, 5, 8, 11)
        const expected = new Vector4(2, 6, 10, 14)
        const actual = Vector4.map(vector, (value, index) => value + index)

        deepStrictEqual(actual, expected)
    })

    test("`Vector4.map` is available on instances", () => {
        const vector = new Vector4(2, 5, 8, 11)
        const expected = new Vector4(4, 10, 16, 22)

        deepStrictEqual(vector.map(value => value * 2), expected)
        deepStrictEqual(vector, new Vector4(2, 5, 8, 11))
    })

    test("`Vector4.map` supports using the input as the output", () => {
        const vector = new Vector4(2, 5, 8, 11)
        const actual = Vector4.map(vector, (value, index) => value + index, vector)

        strictEqual(actual, vector)
        deepStrictEqual(vector, new Vector4(2, 6, 10, 14))
    })

    test("`Vector4.refract` bends an oblique incident vector", () => {
        const incident = new Vector4(0.8, -0.6, 0, 0)
        const normal = new Vector4(0, 1, 0, 0)
        const expected = new Vector4(0.6, -0.8, 0, 0)
        const actual = Vector4.refract(incident, normal, 0.75)

        strictEqual(Vector4.fuzzyEqual(actual, expected, 1e-12), true)
    })

    test("`Vector4.refract` returns zero for total internal reflection", () => {
        const incident = new Vector4(Math.sqrt(3) / 2, -0.5, 0, 0)
        const normal = new Vector4(0, 1, 0, 0)

        deepStrictEqual(Vector4.refract(incident, normal, 2), new Vector4())
    })

    test("`Vector4.refract` supports using the normal vector as output", () => {
        const incident = new Vector4(0.8, -0.6, 0, 0)
        const normal = new Vector4(0, 1, 0, 0)
        const expected = new Vector4(0.6, -0.8, 0, 0)
        const actual = Vector4.refract(incident, normal, 0.75, normal)

        strictEqual(actual, normal)
        strictEqual(Vector4.fuzzyEqual(actual, expected, 1e-12), true)
    })

    test("`Vector4.reflect` operates correctly (case 1)", () => {
        const incident = new Vector4(0, -1, 0, 0)
        const normal = new Vector4(0, 1, 0, 0)
        const expected = new Vector4(0, 1, 0, 0)
        const actual = Vector4.reflect(incident, normal)

        deepStrictEqual(actual, expected)
    })

    test("`Vector4.reflect` operates correctly (case 2)", () => {
        const incident = new Vector4(10, 0, 0, 0)
        const normal = new Vector4(0, 1, 0, 0)
        const expected = new Vector4(10, 0, 0, 0)
        const actual = Vector4.reflect(incident, normal)

        deepStrictEqual(actual, expected)
    })

    test("`Vector4.reflect` operates correctly (case 3)", () => {
        const incident = new Vector4(0, 10, 0, 0)
        const normal = new Vector4(0, 1, 0, 0)
        const expected = new Vector4(0, -10, 0, 0)
        const actual = Vector4.reflect(incident, normal)

        deepStrictEqual(actual, expected)
    })

    test("`Vector4.reflect` operates correctly (case 4)", () => {
        const incident = new Vector4(0, 10, 0, 0)
        const normal = new Vector4(0, 0, 1, 0)
        const expected = new Vector4(0, 10, 0, 0)
        const actual = Vector4.reflect(incident, normal)

        deepStrictEqual(actual, expected)
    })

    test("`Vector4.reflect` operates correctly (case 5)", () => {
        const incident = new Vector4(10, 0, 0, 0)
        const normal = new Vector4(0, 0, -1, 0)
        const expected = new Vector4(10, 0, 0, 0)
        const actual = Vector4.reflect(incident, normal)

        deepStrictEqual(actual, expected)
    })

    test("`Vector4.equal` checks equality correctly", () => {
        const vector1 = new Vector4(2, 5, 8, 3)
        const vector2 = new Vector4(2, 5, 8, 3)

        strictEqual(Vector4.equal(vector1, vector2), true)
    })
})
