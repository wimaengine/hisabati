import { test, describe, todo } from "node:test";
import { deepStrictEqual, strictEqual, throws } from "node:assert";
import { Matrix4, Vector4 } from "../../dist/index.module.js"
describe("Testing `Matrix4`", () => {
    test('`Matrix4` default constructor is identity', () => {
        const actual = new Matrix4()
        const expected = new Matrix4(
            1, 0, 0, 0,
            0, 1, 0, 0,
            0, 0, 1, 0,
            0, 0, 0, 1
        )
        deepStrictEqual(actual, expected)
    })

    test("`Matrix4.copy` actually copies", () => {
        const source = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )
        const destination = Matrix4.copy(source)

        deepStrictEqual(destination, source)
    })

    test("`Matrix4` serializes correctly", () => {
        const source = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )
        const serial = Matrix4.serialize(source)

        deepStrictEqual(serial, [1, 5, 9, 13, 2, 6, 10, 14, 3, 7, 11, 15, 4, 8, 12, 16])
        deepStrictEqual(source.serialize(), serial)
        strictEqual(Matrix4.validateSerial(serial), true)
    })

    test("`Matrix4` deserializes correctly", () => {
        const serial = [1, 5, 9, 13, 2, 6, 10, 14, 3, 7, 11, 15, 4, 8, 12, 16]
        const expected = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )

        deepStrictEqual(Matrix4.deserialize(serial), expected)
    })

    test("`Matrix4.set` sets values corrrectly", () => {
        const expected = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )
        const actual = Matrix4.set(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )

        deepStrictEqual(actual, expected)
    })

    test('`Matrix4.identity` is identity', () => {
        const actual = Matrix4.identity()
        const expected = new Matrix4(
            1, 0, 0, 0,
            0, 1, 0, 0,
            0, 0, 1, 0,
            0, 0, 0, 1
        )
        deepStrictEqual(actual, expected)
    })

    test('`Matrix4.zero` is zero', () => {
        const actual = Matrix4.zero()
        const expected = new Matrix4(
            0, 0, 0, 0,
            0, 0, 0, 0,
            0, 0, 0, 0,
            0, 0, 0, 0
        )
        deepStrictEqual(actual, expected)
    })

    test("`Matrix4.transpose` actually transposes", () => {
        const source = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )
        const expected = new Matrix4(
            1, 5, 9, 13,
            2, 6, 10, 14,
            3, 7, 11, 15,
            4, 8, 12, 16
        )
        const destination = Matrix4.transpose(source)

        deepStrictEqual(destination, expected)
    })

    test("`Matrix4.determinant` gives determinant", () => {
        const matrix = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )

        strictEqual(matrix.determinant(), 0)
    })

    test("`Matrix4.trace` gives trace", () => {
        const matrix = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )

        strictEqual(matrix.trace(), 34)
    })

    test("`Matrix4.add` adds correctly", () => {
        const operand1 = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )
        const operand2 = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )

        const expected = new Matrix4(
            2, 4, 6, 8,
            10, 12, 14, 16,
            18, 20, 22, 24,
            26, 28, 30, 32
        )
        const result = Matrix4.add(operand1, operand2)

        deepStrictEqual(result, expected)
    })

    test("`Matrix4.addScalar` adds correctly", () => {
        const operand1 = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )

        const expected = new Matrix4(
            2, 3, 4, 5,
            6, 7, 8, 9,
            10, 11, 12, 13,
            14, 15, 16, 17
        )
        const result = Matrix4.addScalar(operand1, 1)

        deepStrictEqual(result, expected)
    })

    test("`Matrix4.subtract` subtracts correctly", () => {
        const operand1 = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )
        const operand2 = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )

        const expected = new Matrix4(
            0, 0, 0, 0,
            0, 0, 0, 0,
            0, 0, 0, 0,
            0, 0, 0, 0
        )
        const result = Matrix4.subtract(operand1, operand2)

        deepStrictEqual(result, expected)
    })

    test("`Matrix4.subtractScalar` subtracts correctly", () => {
        const operand1 = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )

        const expected = new Matrix4(
            0, 1, 2, 3,
            4, 5, 6, 7,
            8, 9, 10, 11,
            12, 13, 14, 15,
        )
        const result = Matrix4.subtractScalar(operand1, 1)

        deepStrictEqual(result, expected)
    })

    test("`Matrix4.multiply` multiplies correctly", () => {
        const operand1 = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )
        const operand2 = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )

        const expected = new Matrix4(
            90, 100, 110, 120,
            202, 228, 254, 280,
            314, 356, 398, 440,
            426, 484, 542, 600
        )
        const result = Matrix4.multiply(operand1, operand2)

        deepStrictEqual(result, expected)
    })

    test("`Matrix4.multiplyVector` multiplies correctly", () => {
        const matrix = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )
        const vector = new Vector4(1, 2, 3, 4)
        const expected = new Vector4(30, 70, 110, 150)

        deepStrictEqual(Matrix4.multiplyVector(matrix, vector), expected)
        deepStrictEqual(matrix.multiplyVector(vector), expected)
    })

    test("`Matrix4.multiplyScalar` multiplies correctly", () => {
        const operand1 = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )

        const expected = new Matrix4(
            2, 4, 6, 8,
            10, 12, 14, 16,
            18, 20, 22, 24,
            26, 28, 30, 32
        )
        const result = Matrix4.multiplyScalar(operand1, 2)

        deepStrictEqual(result, expected)
    })

    test("`Matrix4.divide` divides correctly", () => {
        const operand1 = new Matrix4(
            1, 0, 0, 1,
            0, 2, 1, 2,
            2, 1, 0, 1,
            2, 0, 1, 4
        )
        const operand2 = new Matrix4(
            1, 0, 0, 1,
            0, 2, 1, 2,
            2, 1, 0, 1,
            2, 0, 1, 4
        )

        const expected = new Matrix4(
            1, 0, 0, 0,
            0, 1, 0, 0,
            0, 0, 1, 0,
            0, 0, 0, 1
        )
        const result = Matrix4.divide(operand1, operand2)

        deepStrictEqual(result, expected)
    })

    test("`Matrix4.divideScalar` divides correctly", () => {
        const operand1 = new Matrix4(
            2, 4, 6, 8,
            10, 12, 14, 16,
            18, 20, 22, 24,
            26, 28, 30, 32
        )

        const expected = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )
        const result = Matrix4.divideScalar(operand1, 2)

        deepStrictEqual(result, expected)
    })

    test("`Matrix4.invert` actually invert", () => {
        const matrix = new Matrix4(
            1, 0, 0, 1,
            0, 2, 1, 2,
            2, 1, 0, 1,
            2, 0, 1, 4
        )
        const expected = new Matrix4(
            -2, -0.5, 1, 0.5,
            1, 0.5, 0, -0.5,
            -8, -1, 2, 2,
            3, 0.5, -1, -0.5
        )
        const destination = Matrix4.inverse(matrix)

        deepStrictEqual(destination, expected)
    })

    test("`Matrix4.invert` with no solution returns zero", () => {
        const matrix = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )
        const expected = new Matrix4(
            0, 0, 0, 0,
            0, 0, 0, 0,
            0, 0, 0, 0,
            0, 0, 0, 0
        )
        const destination = Matrix4.inverse(matrix)

        deepStrictEqual(destination, expected)
    })

    test("`Matrix4.equal` tests equality", () => {
        const matrix1 = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )
        const matrix2 = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )

        strictEqual(Matrix4.equal(matrix1, matrix2), true)
    })

    test("`Matrix4.Identity` is identity", () => {
        const expected = new Matrix4(
            1, 0, 0, 0,
            0, 1, 0, 0,
            0, 0, 1, 0,
            0, 0, 0, 1
        )
        deepStrictEqual(Matrix4.Identity, expected)
    })

    test("`Matrix4.Zero` is zero", () => {
        const expected = new Matrix4(
            0, 0, 0, 0,
            0, 0, 0, 0,
            0, 0, 0, 0,
            0, 0, 0, 0
        )
        deepStrictEqual(Matrix4.Zero, expected)
    })

    test("`Matrix4.getRow` and `getColumn` return indexed vectors", () => {
        const matrix = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )

        deepStrictEqual(matrix.getRow(0), new Vector4(1, 2, 3, 4))
        deepStrictEqual(matrix.getRow(1), new Vector4(5, 6, 7, 8))
        deepStrictEqual(matrix.getRow(2), new Vector4(9, 10, 11, 12))
        deepStrictEqual(matrix.getRow(3), new Vector4(13, 14, 15, 16))
        deepStrictEqual(matrix.getColumn(0), new Vector4(1, 5, 9, 13))
        deepStrictEqual(matrix.getColumn(1), new Vector4(2, 6, 10, 14))
        deepStrictEqual(matrix.getColumn(2), new Vector4(3, 7, 11, 15))
        deepStrictEqual(matrix.getColumn(3), new Vector4(4, 8, 12, 16))

        const rowOut = new Vector4()
        const columnOut = new Vector4()

        strictEqual(Matrix4.getRow(matrix, 3, rowOut), rowOut)
        deepStrictEqual(rowOut, new Vector4(13, 14, 15, 16))
        strictEqual(Matrix4.getColumn(matrix, 2, columnOut), columnOut)
        deepStrictEqual(columnOut, new Vector4(3, 7, 11, 15))
    })

    test("`Matrix4.setRow` and `setColumn` replace each indexed vector", () => {
        const rows = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )

        strictEqual(rows.setRow(0, new Vector4(21, 22, 23, 24)), true)
        strictEqual(rows.setRow(1, new Vector4(25, 26, 27, 28)), true)
        strictEqual(rows.setRow(2, new Vector4(29, 30, 31, 32)), true)
        strictEqual(rows.setRow(3, new Vector4(33, 34, 35, 36)), true)
        deepStrictEqual(rows, new Matrix4(
            21, 22, 23, 24,
            25, 26, 27, 28,
            29, 30, 31, 32,
            33, 34, 35, 36
        ))

        const columns = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )

        strictEqual(columns.setColumn(0, new Vector4(41, 42, 43, 44)), true)
        strictEqual(columns.setColumn(1, new Vector4(45, 46, 47, 48)), true)
        strictEqual(columns.setColumn(2, new Vector4(49, 50, 51, 52)), true)
        strictEqual(columns.setColumn(3, new Vector4(53, 54, 55, 56)), true)
        deepStrictEqual(columns, new Matrix4(
            41, 45, 49, 53,
            42, 46, 50, 54,
            43, 47, 51, 55,
            44, 48, 52, 56
        ))
    })

    test("`Matrix4` static row and column setters copy into the output", () => {
        const source = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )
        const rowOut = new Matrix4()
        const columnOut = new Matrix4()

        strictEqual(Matrix4.setRow(source, 2, new Vector4(31, 32, 33, 34), rowOut), true)
        deepStrictEqual(rowOut, new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            31, 32, 33, 34,
            13, 14, 15, 16
        ))
        strictEqual(Matrix4.setColumn(source, 3, new Vector4(41, 42, 43, 44), columnOut), true)
        deepStrictEqual(columnOut, new Matrix4(
            1, 2, 3, 41,
            5, 6, 7, 42,
            9, 10, 11, 43,
            13, 14, 15, 44
        ))
        deepStrictEqual(source, new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        ))

        const rowInput = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )
        const columnInput = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )

        strictEqual(Matrix4.setRow(rowInput, 0, new Vector4(51, 52, 53, 54)), true)
        deepStrictEqual(rowInput, new Matrix4(
            51, 52, 53, 54,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        ))
        strictEqual(Matrix4.setColumn(columnInput, 0, new Vector4(61, 62, 63, 64)), true)
        deepStrictEqual(columnInput, new Matrix4(
            61, 2, 3, 4,
            62, 6, 7, 8,
            63, 10, 11, 12,
            64, 14, 15, 16
        ))
    })

    test("`Matrix4` getters reject invalid indices", () => {
        const matrix = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )

        throws(() => matrix.getRow(4), RangeError)
        throws(() => Matrix4.getColumn(matrix, -1), RangeError)
    })

    test("`Matrix4` setters return whether they changed a row or column", () => {
        const matrix = new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        )
        const output = new Matrix4(
            16, 15, 14, 13,
            12, 11, 10, 9,
            8, 7, 6, 5,
            4, 3, 2, 1
        )
        const originalOutput = new Matrix4(
            16, 15, 14, 13,
            12, 11, 10, 9,
            8, 7, 6, 5,
            4, 3, 2, 1
        )

        strictEqual(matrix.setRow(4, new Vector4(17, 18, 19, 20)), false)
        strictEqual(matrix.setColumn(4, new Vector4(17, 18, 19, 20)), false)
        strictEqual(matrix.setRow(2.5, new Vector4(17, 18, 19, 20)), false)
        strictEqual(matrix.setColumn(2.5, new Vector4(17, 18, 19, 20)), false)
        strictEqual(Matrix4.setRow(matrix, 4, new Vector4(17, 18, 19, 20), output), false)
        deepStrictEqual(output, originalOutput)
        strictEqual(Matrix4.setColumn(matrix, 4, new Vector4(17, 18, 19, 20), output), false)
        deepStrictEqual(output, originalOutput)
        deepStrictEqual(matrix, new Matrix4(
            1, 2, 3, 4,
            5, 6, 7, 8,
            9, 10, 11, 12,
            13, 14, 15, 16
        ))
    })
})
