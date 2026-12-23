import { expect, test } from "vite-plus/test";
import { gas, ruempfe, WEITE } from "./MetallgitterAnzeige.ts";

test("one electron per atom core at every step; none is lost by the blow", () => {
  for (const a of ["gitter", "schlag"] as const)
    for (const s of [0, 1]) expect(gas(a, s).length).toBe(ruempfe(a, s).length);
});

test("the blow shifts the upper layers by one place: the lattice keeps its spacing", () => {
  const nach = ruempfe("schlag", 1);
  const oben = nach.filter((a) => a.id.startsWith("1-"));
  const unten = nach.filter((a) => a.id.startsWith("2-"));
  expect(unten.filter((u) => oben.some((o) => o.x === u.x && u.y - o.y === WEITE)).length).toBe(4);
});

test("no two electrons overlap", () => {
  for (const s of [0, 1])
    for (const a of gas("schlag", s))
      for (const b of gas("schlag", s)) if (a.id < b.id) expect(Math.hypot(a.x - b.x, a.y - b.y) > 13).toBe(true);
});

test("electrons do not sit on an atom core", () => {
  for (const s of [0, 1])
    for (const e of gas("schlag", s))
      for (const a of ruempfe("schlag", s)) expect(Math.hypot(e.x - a.x, e.y - a.y) > 18).toBe(true);
});
