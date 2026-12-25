# Plan: Chemische Bindung (lernapps/apps#422)

Lies nur diese Datei, dann gezielt die Referenzen unten. Branch `work`, nie `main`. Deutsch (Ausgang) und Englisch,
vollständig. „du“ / „you“. Keine Klassenstufe in Texten, Titel, README.

## Stand

- [x] `lernapps init`/`update` (0.27.0), Recherche und Plan, genehmigt vom Orchestrator im Auftrag des Menschen.
- [x] `lernapps create --archetype explainer` (app-templates 0.45.5), Plan in Phase `code`.
- [x] Baukasten in `src/components/`; `vp check`, `vp test`, `lernapps check` grün (noch ohne Seite, die ihn nutzt).
- [x] Inhaltsleitfaden `.agents/skills/app-content/SKILL.md`; `src/app.yaml` (de, en), Platzhalter entfernt.
- [x] Musterseite `gitter/ionengitter` gebaut (`lernapps check` grün; Hinweis `prerequisites-in-order` bis `ionenbindung`
      steht). Lernendenprüfung: 11 Funde (.vibe/pruefung/musterseite.md) behoben bzw. unter „Funde für den PR“. Offen: Fachprüfung.
- [x] C-02, C-01 (`kugel`), C-03 aus `vorgaben` aed363b nach `src/components/` kopiert (Herkunft im Dateikopf).
- [x] Kapitel 3 `molekuele` gebaut (C-03 aus `vorgaben` neu kopiert, `src/data/elemente.yaml`). Offen: Lernenden- und
      Fachprüfung; ungeprüft: Ballonmodell, Münztropfen. Hinweis `prerequisites-in-order` bis `lewis-formeln` steht.
- [x] Kapitel 1–4, zwei Schlussprüfungen (.vibe/pruefung/gesamt-*.md), Funde behoben, `selfAssessment` gesetzt.
- [x] Lernprüfung (.vibe/lernpruefung.md): Funde behoben (.vibe/lernpruefung-behoben.md). Offen: Nachprüfung der
      behobenen Stellen (Regeln, Nachtrag 3).
- [ ] PR `work` → `main`.
- [x] Auflagen der Fachabnahme umgesetzt (Chlor-Zeichen, zwei Nachkommastellen, Übergang zu Ionen, Vermutung bei
      Kochsalz, Übung zu Dipol-Dipol/Van-der-Waals, „Halbmetall“).
- [x] Kapitel 4 `eigenschaften` gebaut. Zweitquellen: Wikipedia „Chemische Bindung“, „Löslichkeit“, Wikibooks „Ionen,
      Salze“. Stoffwerte KCl, Stearinsäure, Saccharose (ohne GHS) aus Wikipedia. Ungeprüft: Beobachtungen der Versuche
      (Brenner, Hammer), Gefahren nach RiSU/SDB, Schmelztemperatur Kupfer (aus `stoffe.yaml`), Fachprüfung.

## Funde für den PR

Gemeinsame Laufzeit und Vorlage, nicht in der App behoben:

- `ordering`: nach dem Umstellen bleiben die Marken „×/am falschen Platz“ an nun richtigen Einträgen; bei 360 px sehr
  schmale Einträge („nebeneina-nder“).
- `ordering` und `matching` sagen bei Fehlern nur „Lies … noch einmal“.
- C-02 `VersuchAnzeige` (#418) kennt keinen Vermutungsschritt und zeigt kein Ergebnis verdeckt; hier über doppelte
  Schritte („Strom ist aus. Rate.“) gelöst.
- C-02 (Fachabnahme, lokal rückwärtskompatibel erweitert, am Ursprung nachziehen): Zeichen `ghs04`, `ghs06`, `ghs09`
  (SVG-Pfade aus `vorgaben`, konzepte/daten/piktogramme, gemeinfrei, Nachweis dort), `Pfad` mit `stroke`/`strokeWidth`.
- C-03 (ebenso lokal): Elektronegativität immer mit zwei Nachkommastellen. `elemente.yaml`: `art` von Se, Bi, Po, At
  geändert (Begründung im Dateikopf).
- `matching` kennt keine Rückmeldung je Ablenker; hier über `hint` und `explanation` gelöst.
- Versuchsbilder in `VersuchAnzeige`, die sich beim Weiterklicken nicht sichtbar ändern (`ionen-bilden` Schritt 3,
  Stoff X Schritte 1–5).
- C-03 bei 360 px: in der Sicht `en` steht unter der Tafel eine lange Liste aller Werte.
- Laufzeit: Text nach dem letzten Abschnitt steht unter jedem Schritt; hier in den Abschnitt `uebung` gelegt.
- Laufzeit: `recap` ohne `recapTitles` zeigt rohe IDs; hier überall gesetzt.
- C-03: Der Bau meldet, dass `elemente.hauptgruppe` nicht im Prop-Typ steht und abgeschnitten wird.
- C-01 `TeilchenAnzeige` war auf keiner Seite genutzt und ist vor dem PR entfernt (nichts Ungenutztes).
- Selbsteinschätzung: 22 Übungen in der ganzen App (2 je Seite), etwas über dem Richtwert 15–20 des Skills.

## Ungeprüft

- Versuchsbeobachtungen (nicht selbst ausgeführt): Salz bleibt im Reagenzglas über dem Brenner fest (801 °C, am ehesten
  am Gerät prüfen), Kupfer wird dunkel, Lampe bei 6 V, Hammer auf Salz, Kandis und Kupfer, Münztropfen, Ballons,
  Wasserstrahl am Hahn, Ballon zieht Alukügelchen an.
- Gefahren: RiSU nicht geöffnet; SDB Natrium zuletzt nicht erreichbar.
- Lizenz der Sicherheitszeichen außer GHS07 (Commons antwortete 429). GHS04, 06, 09: Nachweis aus `vorgaben`, Commons-Seite
  nicht selbst geöffnet.
- „Chips unter Stickstoff“ (ohne Quelle).
- Ob Seitentexte Sätze aus den CC-BY-SA-Quellen übernehmen, nicht systematisch verglichen.
- DOI 10.1021/ed077p1520 nur über Abstract (OpenAlex) und Titel (Crossref) geprüft.

## Auflagen des Orchestrators

1. Ende ist der PR `work` → `main`. Kein Veröffentlichen, kein Listing, kein Push auf `main`; die Commit-Aufgaben dazu
   mit `plan skip` überspringen. Genehmiger ist der Orchestrator (im Auftrag des Menschen), nicht ein „Creator“.
2. Vor dem PR zwei Prüfungen, je ein neuer Agent ohne Vorwissen: (a) als Kind der Zielstufe, Deutsch und Englisch;
   (b) Chemie, Sicherheit, Bildrechte.
3. Baukasten beim ersten Einsatz: kleine Geschichte, dann „Das siehst du, das bedienst du“.
4. Kapitel 2 und 4 (wie 1 und 3) beginnen mit Versuch oder Beobachtung. K2: Natrium und Chlor werden zu Kochsalz (nur
   zeigen, ohne Mengen und Anleitung). K4: drei Stoffe schlagen, erhitzen, in Wasser geben.
5. Kapitel 4: Löslichkeit ergänzen. Die Vorhersage zum unbekannten Stoff im Labor prüfen lassen: C-02 einer anderen
   Session, folgt in `vorgaben`. Nicht nachbauen; fehlt sie, Stelle offen lassen.
6. Vor dem PR belegen oder im PR „ungeprüft“ nennen: Zweitquellen für `bindungstypen-vergleichen` und
   `struktur-und-eigenschaften-verbinden`, Gefahren (Sicherheitsdatenblatt, ECHA oder RiSU; nie gestis-api.dguv.de oder
   fremde Token), Stoffwerte, Bindungswinkel, Wasserstrahl. „Kovalente Bindung“
   (Wikipedia) ist CC BY-SA.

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
| | `bindungstypen-vergleichen` | gleich | BB alle drei; Vergleichstabelle mit Löslichkeit |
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

Stand prüfen: `git fetch origin vorgaben; git show origin/vorgaben:konzepte/komponenten/README.md`.

| Was | Von | Stand | Wo gebraucht |
|---|---|---|---|
| C-02 `VersuchAnzeige` | #418 | kopiert | `ionengitter` (genutzt), `metallbindung`, K3/K4 |
| C-01 `TeilchenAnzeige`, Modell `kugel` | #418 | nicht in der App (ungenutzt, entfernt) | — |
| C-01 Modelle `atom`, `ion` | #420 | **offen** | `ionenbindung`, `ionen-bilden` (soweit nicht BB) |
| C-03 `PeriodensystemAnzeige` (Sicht `en`) | #420 | kopiert, genutzt | `partialladungen-und-dipole` |
| C-02 Labor (Vorhersage prüfen) | andere Session | **offen** | `struktur-und-eigenschaften-verbinden` |
| Atom-Lupe mit Schalen (falls nötig) | #420 | **offen** | K2 |

C-03 braucht `elemente.yaml`; erst mit der ersten Seite, die sie nutzt (ungenutzte Daten brechen den Bau):
`git show origin/vorgaben:konzepte/komponenten/C-03/data/elemente.yaml > src/data/elemente.yaml`, Herkunft als Kommentar.
Wer das Kapitel zuerst baut, meldet es (gemeinsame Datei). Bis Kapitel 4 Ungenutztes vor dem PR entfernen.
`PeriodensystemAnzeige.test.ts` importiert hier `vite-plus/test` statt `vitest` (einzige Abweichung).

C-02 kennt weder Wasserstrahl mit geladenem Stab noch Hammerschlag: Hammer zeigt der BB; der Wasserstrahl ist eine
eigene gezeichnete `figure` (SVG). Salzschmelze nur zeigen, keine Anleitung.

## Musterseite

`gitter/ionengitter`: Beobachtung (Salzkristall zerspringt), BB `gitter`/`schlag`, Deutung, Übungen. Fertig bauen, von
frischem Agenten als Lernender und fachlich prüfen lassen, erst dann die übrigen.

## So baut man hier

```bash
npm install                        # App ist erzeugt; create nie erneut
npx vp build                       # nach jeder Seite: file:line: Problem
npx vp test                        # Komponententests
npx vp check --fix                 # vor jedem Commit
npx --no -- lernapps check | tail -30
npx --no -- lernapps screenshots --desktop
npm run dev
```

Inhalt: `src/app.yaml` (`chapters`), `src/<kapitel>/chapter.yaml` (`pages`), `src/<kapitel>/<seite>.yaml`,
`src/data/<name>.yaml`. In `src/components/` nur `.vue`, `.ts`, `.test.ts`. Jede Datei und jeder Ordner muss gelistet sein.
Baukasten-Schnittstelle und Stände: `.vibe/baukasten/README.md`; Textvorlage de/en: `.vibe/baukasten/texte.mjs`.

### Kapitel parallel bauen, ohne Dateikonflikte

1. Erst allein: Inhaltsleitfaden, Musterseite (mit `app.yaml`-Kopf), committen, prüfen lassen.
2. Je Kapitel ein Agent in eigenem Worktree: `git worktree add ../bindung-<kapitel> -b <kapitel> work`, dort
   `npm ci` (ein Verweis auf `node_modules` ist ungeprüft).
3. Der Agent ändert nur `src/<kapitel>/`, eigene Daten `src/data/<kapitel>-<name>.yaml`, Bilder mit Präfix
   `<kapitel>-`, und in `src/app.yaml` genau seinen Eintrag in `chapters`.
4. Nicht ändern: `src/components/`, `PLAN.md`, `.vibe/plans/`, Leitfaden, fremde Kapitel. Wunsch an den Koordinator.
5. Glossar: ein Begriff wird nur in dem Kapitel definiert, das ihn nach der Seitentabelle zuerst braucht.
6. Koordinator holt die Commits mit `git cherry-pick` nach `work` (Konflikt nur in `chapters`; Reihenfolge `gitter`,
   `elektronen`, `molekuele`, `eigenschaften`), dann `lernapps check`, Plan abhaken, Worktree entfernen.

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
| Inhaltsleitfaden (vor Inhalt füllen) | `app-content/SKILL.md` |

Beispiel-App: `node_modules/@lernapps/app-templates/explainer/src/`. Karte: <https://lernapps.net/apps/map/chemie.json>.
Vorgaben: `git show origin/vorgaben:konzepte/…` mit `epic/regeln.md` (gilt vor dem Issue), `epic/issues/422.md`,
`C-0x-*.md`, `daten/{elemente,elementfarben,stoffe}.yaml` (nur Gebrauchtes nach `src/data/`, Stoffwerte prüfen).

## Regeln, die leicht fehlen

- Übungen nicht trivial; Generatoren exportieren `naiv(task)`, Test über 67 Seeds (≥70 % falsch, keine Antwort >30 %).
- Fehlvorstellungen als Ablenker; Rückmeldung nennt Fehler und Weg, nie das Ergebnis.
- Iod, Oxid, Calcium; Schmelztemperatur; „Wasser-Molekül“; Ausgangsstoffe, Produkte. Fachwort je Seite erklären, Glossar.
- Lernlandkarte nicht ändern; Funde in den PR. Unter „Fertig“ höchstens zehn Zeilen an den Koordinator.
