// The molecules of MolekuelAnzeige: the flat places for Lewis formulas, the places in space, and what each view shows.
import { ELEMENTE, paar, polar, runde, type Punkt, type Kuerzel } from "./Baukasten.ts";

export type Ansicht = "teilen" | "punkte" | "striche" | "raum" | "ladung" | "bruecke";
export type Name = "h2" | "cl2" | "hcl" | "o2" | "n2" | "h2o" | "nh3" | "ch4" | "co2";
type Ort = [number, number, number];
type Atom = { symbol: Kuerzel; x: number; y: number; frei: number[] };
type Molekuel = { atome: Atom[]; bindungen: [number, number, number][]; raum: Ort[]; wolken: Ort[] };

const atom = (symbol: Kuerzel, x: number, y: number, frei: number[] = []): Atom => ({ symbol, x, y, frei });
const sinus = (g: number) => Math.sin((g * Math.PI) / 180);
const kosinus = (g: number) => Math.cos((g * Math.PI) / 180);

// water: H-O-H 104.5°; ammonia: H-N-H 107°; methane: tetrahedron 109.5° (y points down)
const nTheta = (Math.asin(Math.sqrt((1 - kosinus(107)) / 1.5)) * 180) / Math.PI;
const nh = (phi: number): Ort => [sinus(nTheta) * kosinus(phi), kosinus(nTheta), sinus(nTheta) * sinus(phi)];
const T = 1 / Math.sqrt(3);
const zwei = (a: Kuerzel, b: Kuerzel, ordnung: number, fa: number[], fb: number[]): Molekuel => ({
  atome: [atom(a, -35, 0, fa), atom(b, 35, 0, fb)],
  bindungen: [[0, 1, ordnung]],
  raum: [
    [-0.6, 0, 0],
    [0.6, 0, 0],
  ],
  wolken: [],
});

export const MOLEKUELE: Record<Name, Molekuel> = {
  h2: zwei("H", "H", 1, [], []),
  cl2: zwei("Cl", "Cl", 1, [90, 180, 270], [270, 0, 90]),
  hcl: zwei("H", "Cl", 1, [], [270, 0, 90]),
  o2: zwei("O", "O", 2, [135, 225], [45, 315]),
  n2: zwei("N", "N", 3, [180], [0]),
  h2o: {
    atome: [atom("O", 0, 0, [225, 315]), atom("H", ...xy(38)), atom("H", ...xy(142))],
    bindungen: [
      [0, 1, 1],
      [0, 2, 1],
    ],
    raum: [
      [0, 0, 0],
      [sinus(52.25), kosinus(52.25), 0],
      [-sinus(52.25), kosinus(52.25), 0],
    ],
    wolken: [
      [0, -kosinus(54.7), sinus(54.7)],
      [0, -kosinus(54.7), -sinus(54.7)],
    ],
  },
  nh3: {
    atome: [atom("N", 0, 0, [270]), atom("H", ...xy(0)), atom("H", ...xy(90)), atom("H", ...xy(180))],
    bindungen: [
      [0, 1, 1],
      [0, 2, 1],
      [0, 3, 1],
    ],
    raum: [[0, 0, 0], nh(90), nh(210), nh(330)],
    wolken: [[0, -1, 0]],
  },
  ch4: {
    atome: [atom("C", 0, 0), atom("H", ...xy(0)), atom("H", ...xy(90)), atom("H", ...xy(180)), atom("H", ...xy(270))],
    bindungen: [
      [0, 1, 1],
      [0, 2, 1],
      [0, 3, 1],
      [0, 4, 1],
    ],
    raum: [
      [0, 0, 0],
      [T, T, T],
      [-T, -T, T],
      [-T, T, -T],
      [T, -T, -T],
    ],
    wolken: [],
  },
  co2: {
    atome: [atom("C", 0, 0), atom("O", -70, 0, [135, 225]), atom("O", 70, 0, [45, 315])],
    bindungen: [
      [0, 1, 2],
      [0, 2, 2],
    ],
    raum: [
      [0, 0, 0],
      [-1, 0, 0],
      [1, 0, 0],
    ],
    wolken: [],
  },
};

function xy(grad: number): [number, number] {
  const p = polar({ x: 0, y: 0 }, grad, 68);
  return [p.x, p.y];
}

export function anzahlSchritte(ansicht: Ansicht, name: Name): number {
  if (ansicht === "ladung") return 3;
  if (ansicht === "raum") return MOLEKUELE[name].wolken.length > 0 ? 2 : 1;
  return 2;
}

/** The centre of the drawing (viewBox 340 × 230). */
export const MITTE: Punkt = { x: 170, y: 115 };

/** The atoms of the flat picture; apart: moved away from each other (start of teilen). */
export function flach(name: Name, getrennt: boolean): (Punkt & { symbol: Kuerzel })[] {
  const atome = MOLEKUELE[name].atome;
  const mx = atome.reduce((s, a) => s + a.x, 0) / atome.length;
  const my = atome.reduce((s, a) => s + a.y, 0) / atome.length;
  const weit = getrennt ? (atome.length === 2 ? 2.2 : 1.55) : 1;
  return atome.map((a) => ({
    symbol: a.symbol,
    x: runde(MITTE.x + (a.x - mx) * weit),
    y: runde(MITTE.y + (a.y - my) * (getrennt ? Math.min(weit, 1.4) : 1)),
  }));
}

export type Elektron = Punkt & { id: string; von: number };
export type Strich = { id: string; a: Punkt; b: Punkt };

const richtung = (a: Punkt, b: Punkt) => (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;

/** The middle of the free stretch between two atoms. */
function zwischen(a: Punkt & { symbol: Kuerzel }, b: Punkt & { symbol: Kuerzel }): Punkt {
  const g = richtung(a, b);
  const p = polar(a, g, ELEMENTE[a.symbol].r);
  const q = polar(b, g + 180, ELEMENTE[b.symbol].r);
  return { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 };
}

/** Every outer electron: free pairs beside their atom, shared ones between the atoms (apart: still at their atom). */
export function elektronen(name: Name, getrennt: boolean): Elektron[] {
  const atome = flach(name, getrennt);
  const liste: Elektron[] = [];
  MOLEKUELE[name].atome.forEach((a, i) => {
    const m = atome[i] as Punkt & { symbol: Kuerzel };
    a.frei.forEach((grad, j) => {
      for (const [k, p] of paar(polar(m, grad, ELEMENTE[a.symbol].r + 8), grad, 10).entries())
        liste.push({ id: `f${i}-${j}-${k}`, von: i, ...p });
    });
  });
  MOLEKUELE[name].bindungen.forEach(([i, j, ordnung], n) => {
    const a = atome[i] as Punkt & { symbol: Kuerzel };
    const b = atome[j] as Punkt & { symbol: Kuerzel };
    const g = richtung(a, b);
    for (let o = 0; o < ordnung; o++) {
      const quer = (o - (ordnung - 1) / 2) * 12;
      for (const [seite, von] of [i, j].entries()) {
        const m = getrennt
          ? polar(seite === 0 ? a : b, g + seite * 180, ELEMENTE[(seite === 0 ? a : b).symbol].r + 8)
          : polar(zwischen(a, b), g + seite * 180, 5);
        liste.push({ id: `b${n}-${o}-${seite}`, von, ...polar(m, g + 90, quer) });
      }
    }
  });
  return liste;
}

/** The lines of the Lewis formula: each pair of electrons becomes one line. */
export function striche(name: Name): Strich[] {
  const atome = flach(name, false);
  const liste: Strich[] = [];
  MOLEKUELE[name].atome.forEach((a, i) => {
    a.frei.forEach((grad, j) => {
      const [p, q] = paar(polar(atome[i] as Punkt, grad, ELEMENTE[a.symbol].r + 7), grad, 20);
      liste.push({ id: `f${i}-${j}`, a: p, b: q });
    });
  });
  MOLEKUELE[name].bindungen.forEach(([i, j, ordnung], n) => {
    const a = atome[i] as Punkt & { symbol: Kuerzel };
    const b = atome[j] as Punkt & { symbol: Kuerzel };
    const g = richtung(a, b);
    for (let o = 0; o < ordnung; o++) {
      const quer = (o - (ordnung - 1) / 2) * 8;
      liste.push({
        id: `b${n}-${o}`,
        a: polar(polar(a, g, ELEMENTE[a.symbol].r + 5), g + 90, quer),
        b: polar(polar(b, g + 180, ELEMENTE[b.symbol].r + 5), g + 90, quer),
      });
    }
  });
  return liste;
}

export type Kugel = Punkt & { z: number; symbol: Kuerzel };

/** A place in space, turned by dreh (around the vertical) and kipp (around the horizontal), seen from the front. */
export function drehe([x, y, z]: Ort, dreh: number, kipp: number): Punkt & { z: number } {
  const x1 = x * kosinus(dreh) + z * sinus(dreh);
  const z1 = -x * sinus(dreh) + z * kosinus(dreh);
  const y1 = y * kosinus(kipp) - z1 * sinus(kipp);
  const z2 = y * sinus(kipp) + z1 * kosinus(kipp);
  return { x: runde(MITTE.x + x1 * 80), y: runde(MITTE.y + y1 * 80), z: runde(z2) };
}

export function raumbild(name: Name, dreh: number, kipp: number) {
  const m = MOLEKUELE[name];
  // turn around the middle of the atoms, so the molecule stays in the picture
  const s = [0, 1, 2].map((k) => m.raum.reduce((w, o) => w + (o[k] as number), 0) / m.raum.length);
  const um = (o: Ort) => drehe([o[0] - (s[0] as number), o[1] - (s[1] as number), o[2] - (s[2] as number)], dreh, kipp);
  const atome: Kugel[] = m.raum.map((o, i) => ({ ...um(o), symbol: (m.atome[i] as Atom).symbol }));
  const mitte = m.raum[0] as Ort;
  const wolken = m.wolken.map((w) => um([mitte[0] + w[0] * 0.75, mitte[1] + w[1] * 0.75, mitte[2] + w[2] * 0.75]));
  return { atome, wolken, bindungen: m.bindungen };
}

/** δ+ or δ− per atom: only across bonds whose electronegativities differ by more than 0.4. */
export function teilladungen(name: Name): ("δ+" | "δ−" | "")[] {
  const m = MOLEKUELE[name];
  return m.atome.map((a, i) => {
    let summe = 0;
    for (const [p, q] of m.bindungen) {
      if (p !== i && q !== i) continue;
      const anderer = (m.atome[p === i ? q : p] as Atom).symbol;
      const d = ELEMENTE[anderer].en - ELEMENTE[a.symbol].en;
      if (Math.abs(d) > 0.4) summe += d;
    }
    return summe > 0 ? "δ+" : summe < 0 ? "δ−" : "";
  });
}

/** An electronegativity with two decimals and the sign of the language. */
export const enText = (symbol: Kuerzel, dezimal: string): string =>
  ELEMENTE[symbol].en.toFixed(2).replace(".", dezimal);

/** Two water molecules; together: a hydrogen of the left one points to a free pair of the oxygen of the right one. */
export function bruecke(nah: boolean) {
  const o1 = { x: 70, y: 105 };
  const o2 = { x: nah ? 205 : 255, y: 105 };
  const h = (o: Punkt, grad: number) => polar(o, grad, 50);
  return {
    atome: [
      { id: "o1", symbol: "O" as const, ladung: "δ−", ...o1 },
      { id: "h1", symbol: "H" as const, ladung: "δ+", ...h(o1, 0) },
      { id: "h2", symbol: "H" as const, ladung: "δ+", ...h(o1, 104.5) },
      { id: "o2", symbol: "O" as const, ladung: "δ−", ...o2 },
      { id: "h3", symbol: "H" as const, ladung: "δ+", ...h(o2, -52.25) },
      { id: "h4", symbol: "H" as const, ladung: "δ+", ...h(o2, 52.25) },
    ],
    bindungen: [
      [0, 1],
      [0, 2],
      [3, 4],
      [3, 5],
    ] as [number, number][],
    frei: paar(polar(o2, 180, 25), 180, 10),
    von: { x: h(o1, 0).x + 15, y: 105 },
    bis: { x: o2.x - 30, y: 105 },
  };
}
