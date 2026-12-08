import { describe, test } from "node:test";
import { strictEqual, ok } from "node:assert";
import { smoothStep, smootherStep } from "../dist/index.module.js";

const EPS = 1e-10;
function approx(actual, expected, eps = EPS) {
  ok(Math.abs(actual - expected) <= eps, `Expected ${actual} to be within ${eps} of ${expected}`);
}

describe("Easing", () => {
  test("smoothStep and smootherStep handle endpoints", () => {
    strictEqual(smoothStep(0), 0);
    strictEqual(smoothStep(1), 1);
    strictEqual(smootherStep(0), 0);
    strictEqual(smootherStep(1), 1);
  });

  test("smoothStep midpoint is 0.5", () => {
    approx(smoothStep(0.5), 0.5);
  });
});
