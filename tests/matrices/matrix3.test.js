import { test, describe } from "node:test";
import { deepStrictEqual, strictEqual, throws } from "node:assert";
import { Matrix3, Vector3 } from "../../dist/index.module.js";

describe("Testing `Matrix3`", () => {
    test('`Matrix3` default constructor is identity', () => {
        const actual = new Matrix3()
        const expected = new Matrix3(
            1, 0, 0,
            0, 1, 0,
            0, 0, 1
        )
        deepStrictEqual(actual, expected)
    })

    test("`Matrix3.copy` actually copies", () => {
        const source = new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        )
        const destination = Matrix3.copy(source)

        deepStrictEqual(destination, source)
    })

    test("`Matrix3` serializes correctly", () => {
        const source = new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        )
        const serial = Matrix3.serialize(source)

        deepStrictEqual(serial, [1, 4, 7, 2, 5, 8, 3, 6, 9])
        deepStrictEqual(source.serialize(), serial)
        strictEqual(Matrix3.validateSerial(serial), true)
    })

    test("`Matrix3` deserializes correctly", () => {
        const serial = [1, 4, 7, 2, 5, 8, 3, 6, 9]
        const expected = new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        )

        deepStrictEqual(Matrix3.deserialize(serial), expected)
    })

    test("`Matrix3.set` sets values corrrectly", () => {
        const expected = new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        )
        const actual = Matrix3.set(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        )

        deepStrictEqual(actual, expected)
    })

    test('`Matrix3.identity` is identity', () => {
        const actual = Matrix3.identity()
        const expected = new Matrix3(
            1, 0, 0,
            0, 1, 0,
            0, 0, 1
        )
        deepStrictEqual(actual, expected)
    })

    test('`Matrix3.zero` is zero', () => {
        const actual = Matrix3.zero()
        const expected = new Matrix3(
            0, 0, 0,
            0, 0, 0,
            0, 0, 0
        )
        deepStrictEqual(actual, expected)
    })

    test("`Matrix3.transpose` actually transposes", () => {
        const source = new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        )
        const expected = new Matrix3(
            1, 4, 7,
            2, 5, 8,
            3, 6, 9
        )
        const destination = Matrix3.transpose(source)

        deepStrictEqual(destination, expected)
    })

    test("`Matrix3.determinant` gives determinant", () => {
        const matrix = new Matrix3(
            1, 3, 0,
            4, 1, 0,
            2, 0, 1
        )

        strictEqual(matrix.determinant(), -11)
    })

    test("`Matrix3.trace` gives trace", () => {
        const matrix = new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        )

        strictEqual(matrix.trace(), 15)
    })

    test("`Matrix3.add` adds correctly", () => {
        const operand1 = new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        )
        const operand2 = new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        )

        const expected = new Matrix3(
            2, 4, 6,
            8, 10, 12,
            14, 16, 18
        )
        const result = Matrix3.add(operand1, operand2)

        deepStrictEqual(result, expected)
    })

    test("`Matrix3.addScalar` adds correctly", () => {
        const operand1 = new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        )

        const expected = new Matrix3(
            2, 3, 4,
            5, 6, 7,
            8, 9, 10
        )
        const result = Matrix3.addScalar(operand1, 1)

        deepStrictEqual(result, expected)
    })

    test("`Matrix3.subtract` subtracts correctly", () => {
        const operand1 = new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        )
        const operand2 = new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        )

        const expected = new Matrix3(
            0, 0, 0,
            0, 0, 0,
            0, 0, 0
        )
        const result = Matrix3.subtract(operand1, operand2)

        deepStrictEqual(result, expected)
    })

    test("`Matrix3.subtractScalar` subtracts correctly", () => {
        const operand1 = new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        )

        const expected = new Matrix3(
            0, 1, 2,
            3, 4, 5,
            6, 7, 8
        )
        const result = Matrix3.subtractScalar(operand1, 1)

        deepStrictEqual(result, expected)
    })

    test("`Matrix3.multiply` multiplies correctly", () => {
        const operand1 = new Matrix3(
            1, 8, 3,
            9, 4, 5,
            6, 2, 7
        )
        const operand2 = new Matrix3(
            6, 7, 4,
            1, 3, 2,
            5, 9, 8
        )

        const expected = new Matrix3(
            29, 58, 44,
            83, 120, 84,
            73, 111, 84
        )
        const result = Matrix3.multiply(operand1, operand2)

        deepStrictEqual(result, expected)
    })

    test("`Matrix3.multiplyVector` multiplies correctly", () => {
        const matrix = new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        )
        const vector = new Vector3(1, 2, 3)
        const expected = new Vector3(14, 32, 50)

        deepStrictEqual(Matrix3.multiplyVector(matrix, vector), expected)
        deepStrictEqual(matrix.multiplyVector(vector), expected)
    })

    test("`Matrix3.multiplyScalar` multiplies correctly", () => {
        const operand1 = new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        )

        const expected = new Matrix3(
            2, 4, 6,
            8, 10, 12,
            14, 16, 18
        )
        const result = Matrix3.multiplyScalar(operand1, 2)

        deepStrictEqual(result, expected)
    })

    test("`Matrix3.divide` divides correctly", () => {
        const operand1 = new Matrix3(
            1, 2, 3,
            0, 1, 4,
            5, 6, 0
        )
        const operand2 = new Matrix3(
            1, 2, 3,
            0, 1, 4,
            5, 6, 0
        )

        const expected = new Matrix3(
            1, 0, 0,
            0, 1, 0,
            0, 0, 1
        )
        const result = Matrix3.divide(operand1, operand2)

        deepStrictEqual(result, expected)
    })

    test("`Matrix3.divideScalar` divides correctly", () => {
        const operand1 = new Matrix3(
            2, 4, 6,
            8, 10, 12,
            14, 16, 18
        )

        const expected = new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        )
        const result = Matrix3.divideScalar(operand1, 2)

        deepStrictEqual(result, expected)
    })

    test("`Matrix3.invert` actually invert", () => {
        const matrix = new Matrix3(
            1, 2, 3,
            0, 1, 4,
            5, 6, 0
        )
        const expected = new Matrix3(
            -24, 18, 5,
            20, -15, -4,
            -5, 4, 1
        )
        const destination = Matrix3.inverse(matrix)

        deepStrictEqual(destination, expected)
    })

    test("`Matrix3.invert` with no solution returns zero", () => {
        const matrix = new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        )
        const expected = new Matrix3(
            0, 0, 0,
            0, 0, 0,
            0, 0, 0
        )
        const destination = Matrix3.inverse(matrix)

        deepStrictEqual(destination, expected)
    })

    test("`Matrix3.equal` tests equality", () => {
        const matrix1 = new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        )
        const matrix2 = new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        )

        strictEqual(Matrix3.equal(matrix1, matrix2), true)
    })

    test("`Matrix3.Identity` is identity", () => {
        const expected = new Matrix3(
            1, 0, 0,
            0, 1, 0,
            0, 0, 1
        )
        deepStrictEqual(Matrix3.Identity, expected)
    })

    test("`Matrix3.Zero` is zero", () => {
        const expected = new Matrix3(
            0, 0, 0,
            0, 0, 0,
            0, 0, 0
        )
        deepStrictEqual(Matrix3.Zero, expected)
    })

    test("`Matrix3.getRow` and `getColumn` return indexed vectors", () => {
        const matrix = new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        )

        deepStrictEqual(matrix.getRow(0), new Vector3(1, 2, 3))
        deepStrictEqual(matrix.getRow(1), new Vector3(4, 5, 6))
        deepStrictEqual(matrix.getRow(2), new Vector3(7, 8, 9))
        deepStrictEqual(matrix.getColumn(0), new Vector3(1, 4, 7))
        deepStrictEqual(matrix.getColumn(1), new Vector3(2, 5, 8))
        deepStrictEqual(matrix.getColumn(2), new Vector3(3, 6, 9))

        const rowOut = new Vector3()
        const columnOut = new Vector3()

        strictEqual(Matrix3.getRow(matrix, 2, rowOut), rowOut)
        deepStrictEqual(rowOut, new Vector3(7, 8, 9))
        strictEqual(Matrix3.getColumn(matrix, 1, columnOut), columnOut)
        deepStrictEqual(columnOut, new Vector3(2, 5, 8))
    })

    test("`Matrix3.setRow` and `setColumn` replace each indexed vector", () => {
        const rows = new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        )

        strictEqual(rows.setRow(0, new Vector3(11, 12, 13)), true)
        strictEqual(rows.setRow(1, new Vector3(14, 15, 16)), true)
        strictEqual(rows.setRow(2, new Vector3(17, 18, 19)), true)
        deepStrictEqual(rows, new Matrix3(
            11, 12, 13,
            14, 15, 16,
            17, 18, 19
        ))

        const columns = new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        )

        strictEqual(columns.setColumn(0, new Vector3(21, 22, 23)), true)
        strictEqual(columns.setColumn(1, new Vector3(24, 25, 26)), true)
        strictEqual(columns.setColumn(2, new Vector3(27, 28, 29)), true)
        deepStrictEqual(columns, new Matrix3(
            21, 24, 27,
            22, 25, 28,
            23, 26, 29
        ))
    })

    test("`Matrix3` static row and column setters copy into the output", () => {
        const source = new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        )
        const rowOut = new Matrix3()
        const columnOut = new Matrix3()

        strictEqual(Matrix3.setRow(source, 1, new Vector3(31, 32, 33), rowOut), true)
        deepStrictEqual(rowOut, new Matrix3(
            1, 2, 3,
            31, 32, 33,
            7, 8, 9
        ))
        strictEqual(Matrix3.setColumn(source, 2, new Vector3(41, 42, 43), columnOut), true)
        deepStrictEqual(columnOut, new Matrix3(
            1, 2, 41,
            4, 5, 42,
            7, 8, 43
        ))
        deepStrictEqual(source, new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        ))

        const rowInput = new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        )
        const columnInput = new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        )

        strictEqual(Matrix3.setRow(rowInput, 0, new Vector3(51, 52, 53)), true)
        deepStrictEqual(rowInput, new Matrix3(
            51, 52, 53,
            4, 5, 6,
            7, 8, 9
        ))
        strictEqual(Matrix3.setColumn(columnInput, 0, new Vector3(61, 62, 63)), true)
        deepStrictEqual(columnInput, new Matrix3(
            61, 2, 3,
            62, 5, 6,
            63, 8, 9
        ))
    })

    test("`Matrix3` getters reject invalid indices", () => {
        const matrix = new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        )

        throws(() => matrix.getRow(3), RangeError)
        throws(() => Matrix3.getColumn(matrix, -1), RangeError)
    })

    test("`Matrix3` setters return whether they changed a row or column", () => {
        const matrix = new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        )
        const output = new Matrix3(
            9, 8, 7,
            6, 5, 4,
            3, 2, 1
        )
        const originalOutput = new Matrix3(
            9, 8, 7,
            6, 5, 4,
            3, 2, 1
        )

        strictEqual(matrix.setRow(3, new Vector3(10, 11, 12)), false)
        strictEqual(matrix.setColumn(3, new Vector3(10, 11, 12)), false)
        strictEqual(matrix.setRow(1.5, new Vector3(10, 11, 12)), false)
        strictEqual(matrix.setColumn(1.5, new Vector3(10, 11, 12)), false)
        strictEqual(Matrix3.setRow(matrix, 3, new Vector3(10, 11, 12), output), false)
        deepStrictEqual(output, originalOutput)
        strictEqual(Matrix3.setColumn(matrix, 3, new Vector3(10, 11, 12), output), false)
        deepStrictEqual(output, originalOutput)
        deepStrictEqual(matrix, new Matrix3(
            1, 2, 3,
            4, 5, 6,
            7, 8, 9
        ))
    })
})
