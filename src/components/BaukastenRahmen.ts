// The steps of a picture of the Bindungsbaukasten: a step number stays within 0 … number of steps − 1.

export function klemme(schritt: number, anzahl: number): number {
  return Math.max(0, Math.min(anzahl - 1, schritt));
}

/** The label of the button for the next step; at the last step the label of the last one stays (button inactive). */
export function knopfText(knoepfe: string[], schritt: number, anzahl: number): string {
  return knoepfe[klemme(schritt, anzahl - 1)] ?? "";
}
