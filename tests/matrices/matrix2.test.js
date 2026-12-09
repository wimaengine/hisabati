import { test, describe } from "node:test";
import { deepStrictEqual, strictEqual, throws } from "node:assert";
import { Matrix2, Vector2 } from "../../dist/index.module.js";

describe("Testing `Matrix2`", () => {
    test('`Matrix2` default constructor is identity', () => {
        const actual = new Matrix2()
        const expected = new Matrix2(
            1, 0,
            0, 1
        )
        deepStrictEqual(actual, expected)
    })

    test("`Matrix2.copy` actually copies", () => {
        const source = new Matrix2(
            1, 2,
            3, 4
        )
        const destination = Matrix2.copy(source)

        deepStrictEqual(destination, source)
    })

    test("`Matrix2` serializes correctly", () => {
        const source = new Matrix2(
            1, 2,
            3, 4
        )
        const serial = Matrix2.serialize(source)

        deepStrictEqual(serial, [1, 3, 2, 4])
        deepStrictEqual(source.serialize(), serial)
        strictEqual(Matrix2.validateSerial(serial), true)
    })

    test("`Matrix2` deserializes correctly", () => {
        const serial = [1, 3, 2, 4]
        const expected = new Matrix2(
            1, 2,
            3, 4
        )

        deepStrictEqual(Matrix2.deserialize(serial), expected)
    })

    test("`Matrix2.set` sets values corrrectly", () => {
        const expected = new Matrix2(
            1, 2,
            3, 4
        )
        const actual = Matrix2.set(
            1, 2,
            3, 4
        )

        deepStrictEqual(actual, expected)
    })

    test('`Matrix2.identity` is identity', () => {
        const actual = Matrix2.identity()
        const expected = new Matrix2(
            1, 0,
            0, 1
        )
        deepStrictEqual(actual, expected)
    })

    test('`Matrix2.zero` is zero', () => {
        const actual = Matrix2.zero()
        const expected = new Matrix2(
            0, 0,
            0, 0
        )
        deepStrictEqual(actual, expected)
    })

    test("`Matrix2.transpose` actually transposes", () => {
        const source = new Matrix2(
            1, 2,
            3, 4
        )
        const expected = new Matrix2(
            1, 3,
            2, 4
        )
        const destination = Matrix2.transpose(source)

        deepStrictEqual(destination, expected)
    })

    test("`Matrix2.determinant` gives determinant", () => {
        const matrix = new Matrix2(
            3, 2,
            2, 3
        )

        strictEqual(matrix.determinant(), 5)
    })

    test("`Matrix2.trace` gives trace", () => {
        const matrix = new Matrix2(
            1, 2,
            3, 4
        )

        strictEqual(matrix.trace(), 5)
    })

    test("`Matrix2.add` adds correctly", () => {
        const operand1 = new Matrix2(
            1, 2,
            3, 4
        )
        const operand2 = new Matrix2(
            1, 2,
            3, 4
        )

        const expected = new Matrix2(
            2, 4,
            6, 8
        )
        const result = Matrix2.add(operand1, operand2)

        deepStrictEqual(result, expected)
    })

    test("`Matrix2.addScalar` adds correctly", () => {
        const operand1 = new Matrix2(
            1, 2,
            3, 4
        )

        const expected = new Matrix2(
            5, 6,
            7, 8
        )
        const result = Matrix2.addScalar(operand1, 4)

        deepStrictEqual(result, expected)
    })

    test("`Matrix2.subtract` subtracts correctly", () => {
        const operand1 = new Matrix2(
            1, 2,
            3, 4
        )
        const operand2 = new Matrix2(
            1, 2,
            3, 4
        )

        const expected = new Matrix2(
            0, 0,
            0, 0
        )
        const result = Matrix2.subtract(operand1, operand2)

        deepStrictEqual(result, expected)
    })

    test("`Matrix2.subtractScalar` subtracts correctly", () => {
        const operand1 = new Matrix2(
            1, 2,
            3, 4
        )

        const expected = new Matrix2(
            -3, -2,
            -1, 0
        )
        const result = Matrix2.subtractScalar(operand1, 4)

        deepStrictEqual(result, expected)
    })

    test("`Matrix2.multiply` multiplies correctly", () => {
        const operand1 = new Matrix2(
            2, 1,
            3, 4
        )
        const operand2 = new Matrix2(
            5, 6,
            7, 8
        )

        const expected = new Matrix2(
            17, 20,
            43, 50
        )
        const result = Matrix2.multiply(operand1, operand2)

        deepStrictEqual(result, expected)
    })

    test("`Matrix2.multiplyVector` multiplies correctly", () => {
        const matrix = new Matrix2(
            2, 1,
            3, 4
        )
        const vector = new Vector2(5, 6)
        const expected = new Vector2(16, 39)

        deepStrictEqual(Matrix2.multiplyVector(matrix, vector), expected)
        deepStrictEqual(matrix.multiplyVector(vector), expected)
    })

    test("`Matrix2.multiplyScalar` multiplies correctly", () => {
        const operand1 = new Matrix2(
            1, 2,
            3, 4
        )

        const expected = new Matrix2(
            4, 8,
            12, 16
        )
        const result = Matrix2.multiplyScalar(operand1, 4)

        deepStrictEqual(result, expected)
    })

    test("`Matrix2.divide` divides correctly", () => {
        const operand1 = new Matrix2(
            1, 2,
            3, 4
        )
        const operand2 = new Matrix2(
            1, 2,
            3, 4
        )

        const expected = new Matrix2(
            1, 0,
            0, 1
        )
        const result = Matrix2.divide(operand1, operand2)

        deepStrictEqual(result, expected)
    })

    test("`Matrix2.divideScalar` divides correctly", () => {
        const operand1 = new Matrix2(
            2, 4,
            6, 8
        )

        const expected = new Matrix2(
            1, 2,
            3, 4
        )
        const result = Matrix2.divideScalar(operand1, 2)

        deepStrictEqual(result, expected)
    })

    test("`Matrix2.invert` actually invert", () => {
        const matrix = new Matrix2(
            4, 3,
            3, 2
        )
        const expected = new Matrix2(
            -2, 3,
            3, -4
        )
        const destination = Matrix2.inverse(matrix)

        deepStrictEqual(destination, expected)
    })

    test("`Matrix2.invert` with no solution returns zero", () => {
        const matrix = new Matrix2(
            2, 4,
            2, 4
        )
        const expected = new Matrix2(
            0, 0,
            0, 0
        )
        const destination = Matrix2.inverse(matrix)

        deepStrictEqual(destination, expected)
    })

    test("`Matrix2.equal` tests equality", () => {
        const matrix1 = new Matrix2(
            1, 2,
            3, 4
        )
        const matrix2 = new Matrix2(
            1, 2,
            3, 4
        )

        strictEqual(Matrix2.equal(matrix1, matrix2), true)
    })

    test("`Matrix2.Identity` is identity", () => {
        const expected = new Matrix2(
            1, 0,
            0, 1
        )
        deepStrictEqual(Matrix2.Identity, expected)
    })

    test("`Matrix2.Zero` is zero", () => {
        const expected = new Matrix2(
            0, 0,
            0, 0
        )
        deepStrictEqual(Matrix2.Zero, expected)
    })

    test("`Matrix2.getRow` and `getColumn` return indexed vectors", () => {
        const matrix = new Matrix2(1, 2, 3, 4)

        deepStrictEqual(matrix.getRow(0), new Vector2(1, 2))
        deepStrictEqual(matrix.getRow(1), new Vector2(3, 4))
        deepStrictEqual(matrix.getColumn(0), new Vector2(1, 3))
        deepStrictEqual(matrix.getColumn(1), new Vector2(2, 4))

        const rowOut = new Vector2()
        const columnOut = new Vector2()

        strictEqual(Matrix2.getRow(matrix, 1, rowOut), rowOut)
        deepStrictEqual(rowOut, new Vector2(3, 4))
        strictEqual(Matrix2.getColumn(matrix, 0, columnOut), columnOut)
        deepStrictEqual(columnOut, new Vector2(1, 3))
    })

    test("`Matrix2.setRow` and `setColumn` replace each indexed vector", () => {
        const rows = new Matrix2(1, 2, 3, 4)

        strictEqual(rows.setRow(0, new Vector2(11, 12)), true)
        strictEqual(rows.setRow(1, new Vector2(13, 14)), true)
        deepStrictEqual(rows, new Matrix2(11, 12, 13, 14))

        const columns = new Matrix2(1, 2, 3, 4)

        strictEqual(columns.setColumn(0, new Vector2(21, 22)), true)
        strictEqual(columns.setColumn(1, new Vector2(23, 24)), true)
        deepStrictEqual(columns, new Matrix2(21, 23, 22, 24))
    })

    test("`Matrix2` static row and column setters copy into the output", () => {
        const source = new Matrix2(1, 2, 3, 4)
        const rowOut = new Matrix2()
        const columnOut = new Matrix2()

        strictEqual(Matrix2.setRow(source, 1, new Vector2(31, 32), rowOut), true)
        deepStrictEqual(rowOut, new Matrix2(1, 2, 31, 32))
        strictEqual(Matrix2.setColumn(source, 1, new Vector2(41, 42), columnOut), true)
        deepStrictEqual(columnOut, new Matrix2(1, 41, 3, 42))
        deepStrictEqual(source, new Matrix2(1, 2, 3, 4))

        const rowInput = new Matrix2(1, 2, 3, 4)
        const columnInput = new Matrix2(1, 2, 3, 4)

        strictEqual(Matrix2.setRow(rowInput, 0, new Vector2(51, 52)), true)
        deepStrictEqual(rowInput, new Matrix2(51, 52, 3, 4))
        strictEqual(Matrix2.setColumn(columnInput, 0, new Vector2(61, 62)), true)
        deepStrictEqual(columnInput, new Matrix2(61, 2, 62, 4))
    })

    test("`Matrix2` getters reject invalid indices", () => {
        const matrix = new Matrix2(1, 2, 3, 4)

        throws(() => matrix.getRow(2), RangeError)
        throws(() => Matrix2.getColumn(matrix, -1), RangeError)
    })

    test("`Matrix2` setters return whether they changed a row or column", () => {
        const matrix = new Matrix2(1, 2, 3, 4)
        const output = new Matrix2(9, 8, 7, 6)
        const originalOutput = new Matrix2(9, 8, 7, 6)

        strictEqual(matrix.setRow(2, new Vector2(5, 6)), false)
        strictEqual(matrix.setColumn(2, new Vector2(5, 6)), false)
        strictEqual(matrix.setRow(0.5, new Vector2(5, 6)), false)
        strictEqual(matrix.setColumn(0.5, new Vector2(5, 6)), false)
        strictEqual(Matrix2.setRow(matrix, 2, new Vector2(5, 6), output), false)
        deepStrictEqual(output, originalOutput)
        strictEqual(Matrix2.setColumn(matrix, 2, new Vector2(5, 6), output), false)
        deepStrictEqual(output, originalOutput)
        deepStrictEqual(matrix, new Matrix2(1, 2, 3, 4))
    })
})
