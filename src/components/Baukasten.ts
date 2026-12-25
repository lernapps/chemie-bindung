// Shared geometry of the Bindungsbaukasten (lernapps/apps#422): IonengitterAnzeige, MetallgitterAnzeige and
// MolekuelAnzeige. Pure, no randomness: every particle has a fixed place, so server and browser draw the same.
// Atom colours copied from lernapps/chemie-bindung, branch vorgaben, konzepte/daten/elementfarben.yaml; en (Pauling)
// from konzepte/daten/elemente.yaml (commit 7e021a8).

export type Punkt = { x: number; y: number };

export const ELEMENTE = {
  H: { farbe: "#ffffff", schrift: "#111111", r: 14, aussen: 1, en: 2.2 },
  C: { farbe: "#3f3f46", schrift: "#ffffff", r: 18, aussen: 4, en: 2.55 },
  N: { farbe: "#2f5fb3", schrift: "#ffffff", r: 18, aussen: 5, en: 3.04 },
  O: { farbe: "#c62828", schrift: "#ffffff", r: 18, aussen: 6, en: 3.44 },
  Na: { farbe: "#7e57c2", schrift: "#ffffff", r: 17, aussen: 1, en: 0.93 },
  Cl: { farbe: "#2e7d32", schrift: "#ffffff", r: 21, aussen: 7, en: 3.16 },
};

export type Kuerzel = keyof typeof ELEMENTE;

export const runde = (wert: number): number => Math.round(wert * 100) / 100;

/** The point at distance r from m in the direction of grad (0 right, 90 down, as on screen). */
export function polar(m: Punkt, grad: number, r: number): Punkt {
  const a = (grad * Math.PI) / 180;
  return { x: runde(m.x + r * Math.cos(a)), y: runde(m.y + r * Math.sin(a)) };
}

/** Two points side by side, left and right of the direction grad (an electron pair). */
export function paar(m: Punkt, grad: number, abstand: number): [Punkt, Punkt] {
  return [polar(m, grad + 90, abstand / 2), polar(m, grad - 90, abstand / 2)];
}

/** The CSS that places an SVG group, so that a change of place moves smoothly. */
export const an = (p: Punkt): { transform: string } => ({ transform: `translate(${p.x}px, ${p.y}px)` });
