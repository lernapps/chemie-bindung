# Bindungsbaukasten

Eigene Komponente von lernapps/apps#422: drei Abteilungen, nur Anzeige (kein `answer`). Liegt hier, bis
`lernapps create` erlaubt ist.

**Zielpfad:** alle Dateien aus `components/` flach nach `src/components/` verschieben (ohne Unterordner, Importe bleiben).
`pruefen/` bleibt außerhalb der App (oder entfällt). Danach `npx vp build`, `npx vp check --fix`, `lernapps check`.

## Schnittstelle

Block: `type: vue-component`, `component`, `props`, `nojs` (je Sprache; fehlt noch, gehört auf jede Seite).
Gemeinsame Props: `ansicht`, `marke` („Teilchen“ oder „Formel“), `bild` (Name für Screenreader), `saetze` (ein Satz je
Stand, der erste für den Anfang), `knoepfe` (Knopf zum jeweils nächsten Stand, einer weniger als `saetze`), `zurueck`.
Texte für alle Ansichten in beiden Sprachen: `pruefen/texte.mjs` (Vorlage für die Seiten, noch nicht fachlich gegengelesen).

| Kapitel | Komponente | `ansicht` (Zahl der Stände) | weitere Props |
|---|---|---|---|
| 1 | `IonengitterAnzeige` | `anziehung` (2), `gitter` (3), `schlag` (3) | |
| 1 | `MetallgitterAnzeige` | `gitter` (2), `schlag` (2) | |
| 2 | `IonengitterAnzeige` | `uebergabe` (3) | |
| 2 | `MolekuelAnzeige` | `teilen`, `punkte`, `striche` (je 2) | `molekuel` |
| 3 | `MolekuelAnzeige` | `raum` (2 bei h2o, nh3; sonst 1), `ladung` (3), `bruecke` (2) | `molekuel`; `drehen` (links, rechts, hoch, runter), `dezimal`, `brueckenName` |
| 4 | alle drei | unverändert | |

`molekuel`: h2, cl2, hcl, o2, n2, h2o, nh3, ch4, co2 (`bruecke` zeigt immer zwei Wasser-Moleküle).
Der Bau prüft nicht, ob die Zahl der Sätze zur Ansicht passt.

Tastatur: alle Knöpfe; die drehbare Ansicht auch mit Pfeiltasten (und Ziehen). Nichts läuft von selbst;
`prefers-reduced-motion` schaltet die Übergänge ab.

## Offene Stellen (fremde Komponenten, nicht nachgebaut)

- C-01 `TeilchenAnzeige`, Modelle `atom` und `ion` (#420): Der Baukasten zeigt nur Ionen im Gitter und Außenelektronen
  als Punkte, keine Schalen. Eine Atom-Lupe für Kapitel 2 fehlt.
- C-02 `VersuchAnzeige` (#418): Leitfähigkeit von Schmelze und Metall (`metallbindung`, `ionengitter`, Kapitel 3/4).
- C-03 `PeriodensystemAnzeige`, Sicht `en` (#420): `ionen-bilden`, `partialladungen-und-dipole`. Die fünf
  EN-Werte und Atomfarben des Baukastens stehen als Kopie in `Baukasten.ts` (vorgaben 7e021a8).
- Der abgelenkte Wasserstrahl ist eine eigene `figure` der Seite, nicht Teil des Baukastens.

## Prüfen ohne die App

```bash
cd komponenten/bindungsbaukasten
node --import ./pruefen/register.mjs --test components/*.test.ts
PW_CHROMIUM=/opt/pw-browsers/chromium node pruefen/vorschau.mjs <Ordner für Bilder>
```

`vorschau.mjs` braucht `vite`, `@vitejs/plugin-vue`, `playwright` aus `node_modules`; es prüft de/en, 360 und 1100 px,
hell und dunkel, Bedienung per Tastatur, Knöpfe ab 44 px und Bildränder. Ungeprüft: Typprüfung (`vue-tsc`), Lint,
`lernapps check`, Screenreader, Fachprüfung.
