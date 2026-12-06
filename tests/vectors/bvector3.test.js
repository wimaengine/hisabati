import { test, describe } from "node:test";
import { BVector3 } from "../../dist/index.module.js";
import { deepStrictEqual, strictEqual } from "node:assert";

describe("Testing `BVector3`", () => {
    test("`BVector3` serializes correctly", () => {
        const vector = new BVector3(true, false, true)
        const serial = BVector3.serialize(vector)

        deepStrictEqual(serial, { x: true, y: false, z: true })
        deepStrictEqual(vector.serialize(), serial)
        strictEqual(BVector3.validateSerial(serial), true)
    })

    test("`BVector3` deserializes correctly", () => {
        const serial = { x: true, y: false, z: true }
        const expected = new BVector3(true, false, true)

        deepStrictEqual(BVector3.deserialize(serial), expected)
    })

    test("`BVector3.all` matches every truth-table input", () => {
        strictEqual(BVector3.all(new BVector3(false, false, false)), false)
        strictEqual(new BVector3(false, false, false).all(), false)
        strictEqual(BVector3.all(new BVector3(false, false, true)), false)
        strictEqual(new BVector3(false, false, true).all(), false)
        strictEqual(BVector3.all(new BVector3(false, true, false)), false)
        strictEqual(new BVector3(false, true, false).all(), false)
        strictEqual(BVector3.all(new BVector3(false, true, true)), false)
        strictEqual(new BVector3(false, true, true).all(), false)
        strictEqual(BVector3.all(new BVector3(true, false, false)), false)
        strictEqual(new BVector3(true, false, false).all(), false)
        strictEqual(BVector3.all(new BVector3(true, false, true)), false)
        strictEqual(new BVector3(true, false, true).all(), false)
        strictEqual(BVector3.all(new BVector3(true, true, false)), false)
        strictEqual(new BVector3(true, true, false).all(), false)
        strictEqual(BVector3.all(new BVector3(true, true, true)), true)
        strictEqual(new BVector3(true, true, true).all(), true)
    })

    test("`BVector3.any` matches every truth-table input", () => {
        strictEqual(BVector3.any(new BVector3(false, false, false)), false)
        strictEqual(new BVector3(false, false, false).any(), false)
        strictEqual(BVector3.any(new BVector3(false, false, true)), true)
        strictEqual(new BVector3(false, false, true).any(), true)
        strictEqual(BVector3.any(new BVector3(false, true, false)), true)
        strictEqual(new BVector3(false, true, false).any(), true)
        strictEqual(BVector3.any(new BVector3(false, true, true)), true)
        strictEqual(new BVector3(false, true, true).any(), true)
        strictEqual(BVector3.any(new BVector3(true, false, false)), true)
        strictEqual(new BVector3(true, false, false).any(), true)
        strictEqual(BVector3.any(new BVector3(true, false, true)), true)
        strictEqual(new BVector3(true, false, true).any(), true)
        strictEqual(BVector3.any(new BVector3(true, true, false)), true)
        strictEqual(new BVector3(true, true, false).any(), true)
        strictEqual(BVector3.any(new BVector3(true, true, true)), true)
        strictEqual(new BVector3(true, true, true).any(), true)
    })

    test("`BVector3.not` negates each component", () => {
        deepStrictEqual(BVector3.not(new BVector3(false, false, false)), new BVector3(true, true, true))
        deepStrictEqual(new BVector3(false, false, false).not(), new BVector3(true, true, true))
        deepStrictEqual(BVector3.not(new BVector3(false, false, true)), new BVector3(true, true, false))
        deepStrictEqual(new BVector3(false, false, true).not(), new BVector3(true, true, false))
        deepStrictEqual(BVector3.not(new BVector3(false, true, false)), new BVector3(true, false, true))
        deepStrictEqual(new BVector3(false, true, false).not(), new BVector3(true, false, true))
        deepStrictEqual(BVector3.not(new BVector3(false, true, true)), new BVector3(true, false, false))
        deepStrictEqual(new BVector3(false, true, true).not(), new BVector3(true, false, false))
        deepStrictEqual(BVector3.not(new BVector3(true, false, false)), new BVector3(false, true, true))
        deepStrictEqual(new BVector3(true, false, false).not(), new BVector3(false, true, true))
        deepStrictEqual(BVector3.not(new BVector3(true, false, true)), new BVector3(false, true, false))
        deepStrictEqual(new BVector3(true, false, true).not(), new BVector3(false, true, false))
        deepStrictEqual(BVector3.not(new BVector3(true, true, false)), new BVector3(false, false, true))
        deepStrictEqual(new BVector3(true, true, false).not(), new BVector3(false, false, true))
        deepStrictEqual(BVector3.not(new BVector3(true, true, true)), new BVector3(false, false, false))
        deepStrictEqual(new BVector3(true, true, true).not(), new BVector3(false, false, false))
    })

    test("`BVector3.not` writes to an output and supports in-place use", () => {
        const input = new BVector3(true, false, true)
        const out = new BVector3(false, false, false)
        const result = BVector3.not(input, out)

        strictEqual(result, out)
        deepStrictEqual(out, new BVector3(false, true, false))
        deepStrictEqual(input, new BVector3(true, false, true))

        const inPlace = new BVector3(true, false, true)
        strictEqual(BVector3.not(inPlace, inPlace), inPlace)
        deepStrictEqual(inPlace, new BVector3(false, true, false))
    })
})
