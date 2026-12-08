import { describe, test } from "node:test";
import { deepStrictEqual, strictEqual } from "node:assert";
import {
  mapIndexToVector2,
  mapIndexToVector3,
  mapVectorToIndex2,
  mapVectorToIndex3,
  remap,
  Vector2,
  Vector3,
} from "../../dist/index.module.js";

describe("Indexer", () => {
  test("remap maps ranges", () => {
    strictEqual(remap(0, 0, 1, 10, 20), 10);
    strictEqual(remap(1, 0, 1, 10, 20), 20);
    strictEqual(remap(0.5, 0, 1, 10, 20), 15);
  });

  test("mapIndexToVector2 maps linear index", () => {
    deepStrictEqual(mapIndexToVector2(0, 4), new Vector2(0, 0));
    deepStrictEqual(mapIndexToVector2(3, 4), new Vector2(3, 0));
    deepStrictEqual(mapIndexToVector2(4, 4), new Vector2(0, 1));
    deepStrictEqual(mapIndexToVector2(9, 4), new Vector2(1, 2));
  });

  test("mapVectorToIndex2 maps coordinates to a linear index", () => {
    strictEqual(mapVectorToIndex2(new Vector2(0, 0), 4), 0);
    strictEqual(mapVectorToIndex2(new Vector2(3, 0), 4), 3);
    strictEqual(mapVectorToIndex2(new Vector2(0, 1), 4), 4);
    strictEqual(mapVectorToIndex2(new Vector2(1, 2), 4), 9);
  });

  test("mapIndexToVector3 maps linear index", () => {
    deepStrictEqual(mapIndexToVector3(0, 2, 2), new Vector3(0, 0, 0));
    deepStrictEqual(mapIndexToVector3(1, 2, 2), new Vector3(1, 0, 0));
    deepStrictEqual(mapIndexToVector3(2, 2, 2), new Vector3(0, 1, 0));
    deepStrictEqual(mapIndexToVector3(3, 2, 2), new Vector3(1, 1, 0));
    deepStrictEqual(mapIndexToVector3(4, 2, 2), new Vector3(0, 0, 1));
  });

  test("mapVectorToIndex3 maps coordinates to a linear index", () => {
    strictEqual(mapVectorToIndex3(new Vector3(0, 0, 0), 2, 2), 0);
    strictEqual(mapVectorToIndex3(new Vector3(1, 1, 0), 2, 2), 3);
    strictEqual(mapVectorToIndex3(new Vector3(0, 0, 1), 2, 2), 4);
  });

});
