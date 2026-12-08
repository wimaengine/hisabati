import { describe, test } from "node:test";
import { strictEqual, ok } from "node:assert";
import {
  catmullRom,
  cosine,
  inverseLerp,
  lerp,
} from "../dist/index.module.js";

const EPS = 1e-10;
function approx(actual, expected, eps = EPS) {
  ok(Math.abs(actual - expected) <= eps, `Expected ${actual} to be within ${eps} of ${expected}`);
}

describe("Interpolation", () => {
  test("lerp interpolates between endpoints", () => {
    strictEqual(lerp(10, 20, 0), 10);
    strictEqual(lerp(10, 20, 1), 20);
    strictEqual(lerp(-10, 10, 0.5), 0);
  });

  test("inverseLerp returns the interpolation factor", () => {
    strictEqual(inverseLerp(10, 20, 10), 0);
    strictEqual(inverseLerp(10, 20, 20), 1);
    strictEqual(inverseLerp(10, 20, 15), 0.5);
  });

  test("catmullRom interpolates through the inner points", () => {
    strictEqual(catmullRom(0, 1, 2, 3, 0), 1);
    strictEqual(catmullRom(0, 1, 2, 3, 1), 2);
  });

  test("cosine interpolation reaches its endpoints", () => {
    approx(cosine(10, 20, 0), 10);
    approx(cosine(10, 20, 1), 20);
  });
});
