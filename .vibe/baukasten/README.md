# Bindungsbaukasten

Eigene Komponente von lernapps/apps#422: drei Abteilungen, nur Anzeige (kein `answer`). Code und Tests liegen in
`src/components/` (`npx vp test`).

## Schnittstelle

Block: `type: vue-component`, `component`, `props`, `nojs` (je Sprache; fehlt noch, gehört auf jede Seite).
Gemeinsame Props: `ansicht`, `marke` („Teilchen“ oder „Formel“), `bild` (Name für Screenreader), `saetze` (ein Satz je
Stand, der erste für den Anfang), `knoepfe` (Knopf zum jeweils nächsten Stand, einer weniger als `saetze`), `zurueck`.
Texte für alle Ansichten in beiden Sprachen: `texte.mjs` in diesem Ordner (Vorlage für die Seiten, noch nicht fachlich gegengelesen).

| Kapitel | Komponente | `ansicht` (Zahl der Stände) | weitere Props |
|---|---|---|---|
| 1 | `IonengitterAnzeige` | `anziehung` (2), `gitter` (3), `schlag` (3) | |
| 1 | `MetallgitterAnzeige` | `gitter` (2), `schlag` (2) | |
| 2 | `IonengitterAnzeige` | `uebergabe` (3) | |
| | | zu `gitter` | `davor`, `dahinter` (Wörter im 3D-Schritt) |
| 2 | `MolekuelAnzeige` | `teilen`, `punkte`, `striche` (je 2) | `molekuel` |
| 3 | `MolekuelAnzeige` | `raum` (2 bei h2o, nh3; sonst 1), `ladung` (3), `bruecke` (2) | `molekuel`; `drehen` (links, rechts, hoch, runter), `dezimal`, `brueckenName` |
| 4 | alle drei | unverändert | |

`molekuel`: h2, cl2, hcl, o2, n2, h2o, nh3, ch4, co2 (`bruecke` zeigt immer zwei Wasser-Moleküle).
Der Bau prüft nicht, ob die Zahl der Sätze zur Ansicht passt.

Tastatur: alle Knöpfe; die drehbare Ansicht auch mit Pfeiltasten (und Ziehen). Nichts läuft von selbst;
`prefers-reduced-motion` schaltet die Übergänge ab.

## Offene Stellen (fremde Komponenten, nicht nachgebaut)

- Stand der fremden Komponenten: PLAN.md „Fremde Komponenten“.
- Der abgelenkte Wasserstrahl ist eine eigene `figure` der Seite, nicht Teil des Baukastens.

## Lokale Erweiterungen fremder Komponenten

C-02 `VersuchAnzeige`: `sicherheit` kennt zusätzlich `ghs04`, `ghs06`, `ghs09` (Texte in `texte.sicherheit`), Pfade mit
Umriss (`stroke`, `strokeWidth`). C-03: Elektronegativität mit zwei Nachkommastellen. Näheres in PLAN.md.

## Ungeprüft

Screenreader, Fachprüfung; in der App angesehen nur `gitter` und `schlag` des Ionengitters. Das frühere Vorschauskript
(de/en, 360/1100 px, hell/dunkel, Tastatur) steht in der Git-Geschichte (Commit 1563e90, `pruefen/vorschau.mjs`).
