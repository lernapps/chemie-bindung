import { expect, test } from "vite-plus/test";
import { ELEMENTE } from "./Baukasten.ts";
import {
  anzahlSchritte,
  bruecke,
  elektronen,
  enText,
  MOLEKUELE,
  raumbild,
  striche,
  teilladungen,
  type Name,
} from "./MolekuelAnzeige.ts";

const namen = Object.keys(MOLEKUELE) as Name[];

test("every outer electron is drawn; each atom reaches two (H) or eight", () => {
  for (const name of namen) {
    const m = MOLEKUELE[name];
    m.atome.forEach((a, i) => {
      const bindungen = m.bindungen.filter(([p, q]) => p === i || q === i).reduce((s, b) => s + b[2], 0);
      expect(2 * a.frei.length + bindungen).toBe(ELEMENTE[a.symbol].aussen);
      expect(2 * a.frei.length + 2 * bindungen).toBe(a.symbol === "H" ? 2 : 8);
      for (const getrennt of [true, false])
        expect(elektronen(name, getrennt).filter((e) => e.von === i).length).toBe(ELEMENTE[a.symbol].aussen);
    });
    expect(striche(name).length * 2).toBe(elektronen(name, false).length);
  }
});

const winkel = (name: Name, dreh: number, kipp: number) => {
  const { atome } = raumbild(name, dreh, kipp);
  const [m, a, b] = atome.map((p) => [p.x, p.y, p.z * 80] as [number, number, number]);
  const v = [0, 1, 2].map((k) => a![k]! - m![k]!);
  const w = [0, 1, 2].map((k) => b![k]! - m![k]!);
  const punkt = v.reduce((s, x, k) => s + x * w[k]!, 0);
  return (Math.acos(punkt / Math.hypot(...v) / Math.hypot(...w)) * 180) / Math.PI;
};

test("bond angles stay right however the molecule is turned", () => {
  for (const [dreh, kipp] of [
    [0, 0],
    [30, -60],
    [150, 90],
  ] as const) {
    expect(Math.abs(winkel("h2o", dreh, kipp) - 104.5) < 1).toBe(true);
    expect(Math.abs(winkel("nh3", dreh, kipp) - 107) < 1).toBe(true);
    expect(Math.abs(winkel("ch4", dreh, kipp) - 109.5) < 1).toBe(true);
    expect(Math.abs(winkel("co2", dreh, kipp) - 180) < 2).toBe(true);
  }
});

test("partial charges and electronegativity", () => {
  expect(teilladungen("h2o")).toEqual(["δ−", "δ+", "δ+"]);
  expect(teilladungen("hcl")).toEqual(["δ+", "δ−"]);
  expect(teilladungen("co2")).toEqual(["δ+", "δ−", "δ−"]);
  expect(teilladungen("ch4").join("")).toBe("");
  expect(teilladungen("cl2").join("")).toBe("");
  expect(enText("O", ",")).toBe("3,44");
  expect(enText("H", ".")).toBe("2.20");
  expect(enText("C", ",")).toBe("2,55");
});

test("steps per view; the hydrogen bond joins δ+ H and O", () => {
  expect(anzahlSchritte("raum", "h2o")).toBe(2);
  expect(anzahlSchritte("raum", "ch4")).toBe(1);
  expect(anzahlSchritte("ladung", "hcl")).toBe(3);
  const b = bruecke(true);
  expect(b.von.x < b.bis.x).toBe(true);
  expect(b.atome.length).toBe(6);
});
