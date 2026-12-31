import { describe, expect, test } from "@jest/globals";
import { isEmpty } from "./misc";

describe("isEmpty", () => {
  test("returns true for empty object", () => {
    expect(isEmpty({})).toBe(true);
  });

  test("returns false for object with keys", () => {
    expect(isEmpty({ a: 1 })).toBe(false);
  });

  test("ignores prototype properties", () => {
    const prototype = { proto: 2 };
    const obj = Object.create(prototype) as { own?: number };

    obj.own = 1;

    expect(isEmpty(obj)).toBe(false);
  });
});


