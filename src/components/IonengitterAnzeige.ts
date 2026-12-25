// The places of the ions for each view and step of IonengitterAnzeige. Charge +1 or −1; atoms of the view uebergabe
// carry their outer electrons as dots (a shell picture is the Atom-Lupe of #420 and stays open).
import { polar, type Punkt, type Kuerzel } from "./Baukasten.ts";

export type Ansicht = "anziehung" | "gitter" | "schlag" | "uebergabe";
export type Teil = Punkt & { id: string; symbol: Kuerzel; ladung: -1 | 0 | 1 };

export const SCHRITTE: Record<Ansicht, number> = { anziehung: 2, gitter: 3, schlag: 3, uebergabe: 3 };
export const HOEHE: Record<Ansicht, number> = { anziehung: 190, gitter: 250, schlag: 270, uebergabe: 170 };

const ion = (id: string, positiv: boolean, x: number, y: number): Teil => ({
  id,
  symbol: positiv ? "Na" : "Cl",
  ladung: positiv ? 1 : -1,
  x,
  y,
});

export const SPALTEN = 5;
export const REIHEN = 4;
export const WEITE = 46;
/** The layers that the hammer hits: the upper two rows. */
export const OBEN = 2;

// fixed, mixed places for the ions before they order (20 ions)
const STREU = [7, 14, 1, 18, 10, 3, 16, 9, 0, 12, 19, 5, 11, 2, 15, 8, 17, 4, 13, 6];

function gitter(links: number, oben: number): Teil[] {
  const teile: Teil[] = [];
  for (let r = 0; r < REIHEN; r++)
    for (let s = 0; s < SPALTEN; s++)
      teile.push(ion(`${r}-${s}`, (r + s) % 2 === 0, links + s * WEITE, oben + r * WEITE));
  return teile;
}

export function teile(ansicht: Ansicht, schritt: number): Teil[] {
  if (ansicht === "anziehung") {
    // above: opposite charges come together; below: equal charges move apart
    const nah = schritt > 0;
    return [
      ion("a", true, nah ? 151 : 80, 50),
      ion("b", false, nah ? 189 : 260, 50),
      ion("c", true, nah ? 60 : 135, 140),
      ion("d", true, nah ? 280 : 205, 140),
    ];
  }
  if (ansicht === "gitter") {
    const ziel = gitter(78, 40);
    if (schritt > 0) return ziel;
    return ziel.map((t, i) => {
      const n = STREU[i] as number;
      return { ...t, x: 40 + (n % SPALTEN) * 65 + (n % 3) * 6 - 6, y: 35 + Math.floor(n / SPALTEN) * 58 + (n % 4) * 4 };
    });
  }
  if (ansicht === "schlag") {
    return gitter(55, 75).map((t, i) => {
      if (Math.floor(i / SPALTEN) >= OBEN) return { ...t, y: schritt === 2 ? t.y + 25 : t.y };
      // hit: one place to the right; then the equal charges push the upper layers away
      return { ...t, x: t.x + (schritt > 0 ? WEITE : 0), y: schritt === 2 ? t.y - 25 : t.y };
    });
  }
  const fertig = schritt === 2;
  return [
    { id: "na", symbol: "Na", ladung: schritt === 0 ? 0 : 1, x: fertig ? 135 : 80, y: 85 },
    { id: "cl", symbol: "Cl", ladung: schritt === 0 ? 0 : -1, x: fertig ? 210 : 255, y: 85 },
  ];
}

/** The outer electrons of the view uebergabe; "wandert" is the one that goes from sodium to chlorine. */
export function elektronen(schritt: number): (Punkt & { id: string; wandert: boolean })[] {
  const [na, cl] = teile("uebergabe", schritt) as [Teil, Teil];
  const liste: (Punkt & { id: string; wandert: boolean })[] = [];
  // four pairs around chlorine; the free place of the eighth electron faces sodium
  for (const [i, grad] of [180, 270, 0, 90].entries())
    for (const [j, d] of [-13, 13].entries()) {
      if (i === 0 && j === 1) continue;
      liste.push({ id: `cl${i}${j}`, wandert: false, ...polar(cl, grad + d, 31) });
    }
  liste.push({ id: "e", wandert: true, ...(schritt === 0 ? polar(na, 0, 28) : polar(cl, 193, 31)) });
  return liste;
}

/** The sodium ion whose six neighbours "Think in 3D" shows: four in the picture, one in front, one behind. */
export const MITTE = "2-2";

/** The neighbour in front of MITTE (drawn lower left) and the one behind it (upper right). */
export function raumNachbarn(): [Teil, Teil] {
  const m = teile("gitter", 1).find((t) => t.id === MITTE) as Teil;
  return [ion("davor", false, m.x - 62, m.y + 60), ion("dahinter", false, m.x + 62, m.y - 60)];
}

export function ebenenNachbarn(): Teil[] {
  const alle = teile("gitter", 1);
  const m = alle.find((t) => t.id === MITTE) as Teil;
  return alle.filter((t) => Math.hypot(t.x - m.x, t.y - m.y) === WEITE);
}

/** Pairs of neighbours across the hit layer border that carry the same charge. */
export function gleicheNachbarn(schritt: number): [Teil, Teil][] {
  const alle = teile("schlag", schritt);
  const oben = alle.filter((t) => t.id.startsWith(`${OBEN - 1}-`));
  const unten = alle.filter((t) => t.id.startsWith(`${OBEN}-`));
  return oben.flatMap((o) =>
    unten.filter((u) => u.x === o.x && u.ladung === o.ladung).map((u): [Teil, Teil] => [o, u]),
  );
}
