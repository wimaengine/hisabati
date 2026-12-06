import { test, describe } from "node:test";
import { BVector2 } from "../../dist/index.module.js";
import { deepStrictEqual, strictEqual } from "node:assert";

describe("Testing `BVector2`", () => {
    test("`BVector2` serializes correctly", () => {
        const vector = new BVector2(true, false)
        const serial = BVector2.serialize(vector)

        deepStrictEqual(serial, { x: true, y: false })
        deepStrictEqual(vector.serialize(), serial)
        strictEqual(BVector2.validateSerial(serial), true)
    })

    test("`BVector2` deserializes correctly", () => {
        const serial = { x: true, y: false }
        const expected = new BVector2(true, false)

        deepStrictEqual(BVector2.deserialize(serial), expected)
    })

    test("`BVector2.all` matches every truth-table input", () => {
        strictEqual(BVector2.all(new BVector2(false, false)), false)
        strictEqual(new BVector2(false, false).all(), false)
        strictEqual(BVector2.all(new BVector2(false, true)), false)
        strictEqual(new BVector2(false, true).all(), false)
        strictEqual(BVector2.all(new BVector2(true, false)), false)
        strictEqual(new BVector2(true, false).all(), false)
        strictEqual(BVector2.all(new BVector2(true, true)), true)
        strictEqual(new BVector2(true, true).all(), true)
    })

    test("`BVector2.any` matches every truth-table input", () => {
        strictEqual(BVector2.any(new BVector2(false, false)), false)
        strictEqual(new BVector2(false, false).any(), false)
        strictEqual(BVector2.any(new BVector2(false, true)), true)
        strictEqual(new BVector2(false, true).any(), true)
        strictEqual(BVector2.any(new BVector2(true, false)), true)
        strictEqual(new BVector2(true, false).any(), true)
        strictEqual(BVector2.any(new BVector2(true, true)), true)
        strictEqual(new BVector2(true, true).any(), true)
    })

    test("`BVector2.not` negates each component", () => {
        deepStrictEqual(BVector2.not(new BVector2(false, false)), new BVector2(true, true))
        deepStrictEqual(new BVector2(false, false).not(), new BVector2(true, true))
        deepStrictEqual(BVector2.not(new BVector2(false, true)), new BVector2(true, false))
        deepStrictEqual(new BVector2(false, true).not(), new BVector2(true, false))
        deepStrictEqual(BVector2.not(new BVector2(true, false)), new BVector2(false, true))
        deepStrictEqual(new BVector2(true, false).not(), new BVector2(false, true))
        deepStrictEqual(BVector2.not(new BVector2(true, true)), new BVector2(false, false))
        deepStrictEqual(new BVector2(true, true).not(), new BVector2(false, false))
    })

    test("`BVector2.not` writes to an output and supports in-place use", () => {
        const input = new BVector2(true, false)
        const out = new BVector2(false, false)
        const result = BVector2.not(input, out)

        strictEqual(result, out)
        deepStrictEqual(out, new BVector2(false, true))
        deepStrictEqual(input, new BVector2(true, false))

        const inPlace = new BVector2(true, false)
        strictEqual(BVector2.not(inPlace, inPlace), inPlace)
        deepStrictEqual(inPlace, new BVector2(false, true))
    })
})
