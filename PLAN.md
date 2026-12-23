# Plan: Chemische Bindung (lernapps/apps#422)

Lies nur diese Datei, dann gezielt die Referenzen unten. Branch `work`, nie `main`. Deutsch (Ausgang) und Englisch,
vollständig. „du“ / „you“. Keine Klassenstufe in Texten, Titel, README.

## Stand

- [x] `lernapps init` und `update` (0.27.0), Skills, LICENSE, dieser Plan.
- [ ] Recherche und Plan samt Inhaltsmethode liegen in `.vibe/plans/01-chemie-bindung.md` (Skizzen `.vibe/sketches/`) und warten
      auf die Prüfung durch den Orchestrator (regeln.md Nachtrag 1); Haltepunkte nicht abgehakt.
- [ ] **App noch nicht erzeugt.** `lernapps create` verweigert: „the plan … is in the phase explore: the creator
      must confirm the plan first“. Nicht umgehen (keine Antworten erfinden, App nicht von Hand schreiben). Der Mensch
      oder Orchestrator klärt das. Bis dahin läuft `lernapps check` nicht durch (`spawnSync vp ENOENT`).
- [ ] Danach: `create`, `src/app.yaml` mit `format: 2`, `strand: chemie/stoffe-und-teilchen`, `languages: [de, en]`.
- [ ] Musterseite, Baukasten, Kapitel 1–4, Prüfungen, PR `work` → `main`.

## Seiten

Pfad `src/<kapitel>/<seite>.yaml`, Adresse `/<kapitel>/<seite>/`. Seiten-ID = Baustein-ID = `competencies: [<id>]`.
Reihenfolge = Tabelle. BB = Bindungsbaukasten.

| Kapitel (Ordner) | Seite | Baustein / recap | Bild |
|---|---|---|---|
| 1 Ionengitter und Metalle (`gitter`) | `brauchst-du` | recap: `chemie/atome-ionen-und-molekuele-unterscheiden`, `chemie/metalle-und-nichtmetalle` | |
| | `ionenbindung` | `ionenbindung` | BB Ionengitter: Ionen ziehen sich an |
| | `ionengitter` (**Musterseite**) | `ionengitter` | BB Ionengitter: Gitter, Hammerschlag |
| | `metallbindung` | `metallbindung` | BB Metallgitter; Leitfähigkeit: C-02 |
| 2 Elektronen abgeben oder teilen (`elektronen`) | `brauchst-du` | recap: `chemie/reaktionen-mit-atommodell-vorhersagen` | |
| | `ionen-bilden` | `ionen-bilden` | BB Ionengitter: Elektronenübergang |
| | `elektronenpaarbindung` | `elektronenpaarbindung` | BB Molekül: geteilte Paare |
| | `lewis-formeln` | `lewis-formeln` | BB Molekül: Punkte werden Striche |
| 3 Moleküle im Raum (`molekuele`) | `brauchst-du` | recap: `chemie/eigenschaften-im-periodensystem` | |
| | `raeumliche-struktur-von-molekuelen` | gleich | BB Molekül: drehbar |
| | `partialladungen-und-dipole` | gleich | BB Molekül: EN-Farben, δ+/δ−; abgelenkter Wasserstrahl |
| | `wechselwirkungen-zwischen-teilchen` | gleich | BB Molekül: zwei Wasser-Moleküle, Wasserstoffbrücke |
| 4 Vom Bau zur Eigenschaft (`eigenschaften`) | `brauchst-du` | recap: `chemie/stoffeigenschaften-beschreiben` | |
| | `bindungstypen-vergleichen` | gleich | BB alle drei; Vergleichstabelle |
| | `struktur-und-eigenschaften-verbinden` | gleich | Steckbrief, unbekannter Stoff |

Recap-Text nennt jeden Baustein mit Namen; recap-Seite ohne neuen Stoff, höchstens zwei Übungen.
Jedes Kapitel: beginnt mit Versuch/Beobachtung, dann Modell; endet mit der Frage zur Stoffebene (Salz spröde, Metall
verformbar, Wasser flüssig). Jedes Bild trägt die Marke Stoff (grün), Teilchen (blau) oder Formel (violett) mit Wort.

## Bindungsbaukasten (eigene Komponente, gehört #422)

Nur Anzeige (kein `answer`); geübt wird mit Blöcken (eigene `figure`). Je Abteilung eine Komponente in `src/components/`
(`<Name>.vue`, `.ts`, `.test.ts`, keine Unterordner), gemeinsame Geometrie in `Baukasten.ts`. Gebaut vor der jeweils
ersten Seite, die sie nutzt. Feste Plätze (kein Zufall), Pause/`prefers-reduced-motion`, Tastatur, Ziele ab 44 px,
Satz unter dem Bild `aria-live`, 360 px, Dunkelmodus, nie nur Farbe, `nojs` je Block, Texte per Props je Sprache.

| Komponente | Schnittstelle (Prop `ansicht`), wächst je Kapitel |
|---|---|
| `IonengitterAnzeige` | K1 `anziehung`, `gitter`, `schlag` (Schicht verschiebt, gleiche Ladungen, bricht); K2 `uebergabe` (Außenelektron wandert, Na → Cl) |
| `MetallgitterAnzeige` | K1 `gitter` (Atomrümpfe, Elektronengas), `schlag` (verschiebt, hält) |
| `MolekuelAnzeige` | Props `molekuel` + `ansicht`: K2 `teilen`, `punkte`, `striche`; K3 `raum` (drehen), `ladung` (EN, δ), `bruecke` |

K4 nutzt die drei unverändert.

## Fremde Komponenten (nie nachbauen)

Fehlt sie: Stelle offen lassen und hier eintragen. Kopieren mit Herkunft (Repo, Pfad, Commit) im Dateikopf.
Stand prüfen: `git fetch origin vorgaben; git show origin/vorgaben:konzepte/komponenten/README.md` (heute leer).

| Was | Von | Wo offen |
|---|---|---|
| C-01 `TeilchenAnzeige`, Modell `kugel` | #418 | Stoff/Teilchen-Bilder, K4 |
| C-01 Modelle `atom`, `ion` | #420 | `ionenbindung`, `ionengitter`, `ionen-bilden` (soweit nicht BB) |
| C-02 `VersuchAnzeige` | #418 | `metallbindung`, `ionengitter` (Salz/Schmelze leitet), K3/K4 |
| C-03 `PeriodensystemAnzeige` (Sicht `en`) | #420 | `ionen-bilden`, `partialladungen-und-dipole` |
| Atom-Lupe mit Schalen (falls nötig) | #420 | K2 |

C-02 kennt weder Wasserstrahl mit geladenem Stab noch Hammerschlag: Hammer zeigt der BB; der Wasserstrahl ist eine
eigene gezeichnete `figure` (SVG). Salzschmelze nur zeigen, keine Anleitung.

## Musterseite

`gitter/ionengitter`: Beobachtung (Salzkristall zerspringt), BB `gitter`/`schlag`, Deutung, Übungen. Fertig bauen, von
frischem Agenten als Lernender und fachlich prüfen lassen, erst dann die übrigen.

## So baut man hier

```bash
cd <repo> && npm install
npx --no -- lernapps create --archetype explainer   # erst nach Freigabe, siehe Stand
npx vp build                       # nach jeder Seite: file:line: Problem
npx vp check --fix                 # vor jedem Commit
npx --no -- lernapps check | tail -30
npx --no -- lernapps screenshots --desktop
npm run dev
```

Prozess: `AGENTS.md`, `.vibe/plans/01-chemie-bindung.md` (nur über `npx --no -- lernapps plan next|done`).

| Wozu | Datei unter `.agents/skills/` |
|---|---|
| Seite in YAML, häufige Fehler | `lernapps-explainer/SKILL.md` |
| Blöcke, Übungen, Struktur/recap, Komponenten | `lernapps-explainer/references/{blocks,exercises,structure,components}.md` |
| Seitenregeln (Wortzahl, ≥4 Übungen, Anfang/Ende) | `lernapps-explainer-design/references/rules.md` |
| Fragen mit Optionen | `lernapps-content-questions/SKILL.md` |
| Übungsmuster Chemie | `lernapps-exercise-patterns/references/chemistry.md` |
| Prüfungen (Seite, App, Fach) | `lernapps-learner-check/references/{page,whole-app,subject}.md` |
| Checks, Code-Regeln | `lernapps-cli/SKILL.md` |
| Inhaltsleitfaden (nach `create` füllen) | `app-content/SKILL.md` |

Beispiel-App: `node_modules/@lernapps/app-templates/explainer/src/`. Karte: <https://lernapps.net/apps/map/chemie.json>.
Vorgaben: `git show origin/vorgaben:konzepte/…` mit `epic/regeln.md` (gilt vor dem Issue), `epic/issues/422.md`,
`C-0x-*.md`, `daten/{elemente,elementfarben,stoffe}.yaml` (nur Gebrauchtes nach `src/data/`, Stoffwerte prüfen).

## Regeln, die leicht fehlen

- Übungen nicht trivial; Generatoren exportieren `naiv(task)`, Test über 67 Seeds (≥70 % falsch, keine Antwort >30 %).
- Fehlvorstellungen als Ablenker; Rückmeldung nennt Fehler und Weg, nie das Ergebnis.
- Iod, Oxid, Calcium; Schmelztemperatur; „Wasser-Molekül“; Ausgangsstoffe, Produkte. Fachwort je Seite erklären, Glossar.
- Lernlandkarte nicht ändern; Funde in den PR. Unter „Fertig“ höchstens zehn Zeilen an den Koordinator.
