import { expect, test } from "vite-plus/test";
import {
  elektronen,
  ebenenNachbarn,
  gleicheNachbarn,
  raumNachbarn,
  SCHRITTE,
  teile,
  WEITE,
  type Teil,
} from "./IonengitterAnzeige.ts";

const abstand = (a: Teil, b: Teil) => Math.hypot(a.x - b.x, a.y - b.y);

test("opposite charges come closer, equal charges move apart", () => {
  const vor = teile("anziehung", 0) as [Teil, Teil, Teil, Teil];
  const nach = teile("anziehung", 1) as [Teil, Teil, Teil, Teil];
  expect(abstand(nach[0], nach[1]) < abstand(vor[0], vor[1])).toBe(true);
  expect(abstand(nach[2], nach[3]) > abstand(vor[2], vor[3])).toBe(true);
});

test("the lattice alternates, has equal numbers of both ions and keeps all of them", () => {
  const g = teile("gitter", 1);
  expect(g.reduce((s, t) => s + t.ladung, 0)).toBe(0);
  for (const a of g) for (const b of g) if (abstand(a, b) === WEITE) expect(a.ladung).toBe(-b.ladung);
  for (const s of [0, 1, 2]) expect(teile("gitter", s).length).toBe(20);
  // scattered ions have 20 different places and do not overlap
  const streu = teile("gitter", 0);
  for (const a of streu) for (const b of streu) if (a.id < b.id) expect(abstand(a, b) > 40).toBe(true);
});

test("the blow puts equal charges side by side, then the crystal splits", () => {
  expect(gleicheNachbarn(0).length).toBe(0);
  expect(gleicheNachbarn(1).length).toBe(4);
  const [o, u] = gleicheNachbarn(2)[0] as [Teil, Teil];
  expect(u.y - o.y > WEITE).toBe(true);
});

test("electron transfer: one electron moves, sodium plus, chlorine minus with eight", () => {
  expect(elektronen(0).length).toBe(8);
  expect(elektronen(1).length).toBe(8);
  const [na, cl] = teile("uebergabe", 2) as [Teil, Teil];
  expect([na.ladung, cl.ladung]).toEqual([1, -1]);
  for (const e of elektronen(2)) expect(Math.round(Math.hypot(e.x - cl.x, e.y - cl.y))).toBe(31);
  expect(SCHRITTE.uebergabe).toBe(3);
});

test("in 3D a sodium ion has six neighbours, all of the other charge", () => {
  const sechs = [...ebenenNachbarn(), ...raumNachbarn()];
  expect(sechs.length).toBe(6);
  for (const t of sechs) expect(t.ladung).toBe(-1);
});
