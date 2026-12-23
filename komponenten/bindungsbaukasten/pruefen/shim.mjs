// Stands in for "vite-plus/test" while the component is outside the app.
import assert from "node:assert/strict";
export { test } from "node:test";
export const expect = (ist) => ({
  toBe: (soll) => assert.strictEqual(ist, soll),
  toEqual: (soll) => assert.deepStrictEqual(ist, soll),
});
