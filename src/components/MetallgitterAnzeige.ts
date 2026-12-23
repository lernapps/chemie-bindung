// The places of the atom cores and the electrons of MetallgitterAnzeige: one outer electron per atom, drawn for a
// metal in general.
import type { Punkt } from "./Baukasten.ts";

export type Ansicht = "gitter" | "schlag";

export const SCHRITTE: Record<Ansicht, number> = { gitter: 2, schlag: 2 };
export const HOEHE: Record<Ansicht, number> = { gitter: 240, schlag: 240 };
export const SPALTEN = 5;
export const REIHEN = 4;
export const WEITE = 46;
export const OBEN = 2;

// fixed small shifts of the electrons from the middle between four atoms, so the gas looks unordered
const VERSATZ = [-5, 3, 0, 5, -2, 4, -4];

export function ruempfe(ansicht: Ansicht, schritt: number): (Punkt & { id: string })[] {
  const liste: (Punkt & { id: string })[] = [];
  const oben = ansicht === "schlag" ? 45 : 40;
  for (let r = 0; r < REIHEN; r++)
    for (let s = 0; s < SPALTEN; s++) {
      const verschoben = ansicht === "schlag" && schritt > 0 && r < OBEN ? WEITE : 0;
      liste.push({ id: `${r}-${s}`, x: 55 + s * WEITE + verschoben, y: oben + r * WEITE });
    }
  return liste;
}

/** gitter step 0: each electron beside its atom; afterwards, and for schlag: spread as the electron gas. */
export function gas(ansicht: Ansicht, schritt: number): (Punkt & { id: string })[] {
  return ruempfe(ansicht, schritt).map((a, i) => {
    const lose = ansicht !== "gitter" || schritt > 0;
    const dx = lose ? WEITE / 2 + (VERSATZ[i % 7] as number) : 15;
    const dy = lose ? WEITE / 2 + (VERSATZ[(i * 3 + 1) % 7] as number) : -15;
    return { id: `e${i}`, x: a.x + dx, y: a.y + dy };
  });
}
