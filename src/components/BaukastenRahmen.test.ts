import { expect, test } from "vite-plus/test";
import { klemme, knopfText } from "./BaukastenRahmen.ts";

test("steps stay in range; the last button keeps its label", () => {
  expect(klemme(-1, 3)).toBe(0);
  expect(klemme(5, 3)).toBe(2);
  expect(knopfText(["a", "b"], 0, 3)).toBe("a");
  expect(knopfText(["a", "b"], 2, 3)).toBe("b");
  expect(knopfText([], 0, 1)).toBe("");
});
