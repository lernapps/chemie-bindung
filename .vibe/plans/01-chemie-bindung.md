---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: code
prePushFailures: 0
failedChecks: { checks-pass: 10 }
---

# Plan: chemie-bindung, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-23. Explore, Plan, Code, Commit.*

## Goal

Lernende erklären mit einem wachsenden Bindungsbaukasten, wie Ionen, Metallatome und Moleküle zusammenhalten, und
begründen aus diesem Bau Eigenschaften von Stoffen (Leitidee aus Issue #422).

## Key decisions

- Kein `scope`: keine `open-task`, kein Material eines Creators.
- Archetyp `explainer`: Issue #422 verlangt ihn; die Bausteine brauchen Erklärseiten mit Figuren vor dem Üben.
- `format: 2`, `strand: chemie/stoffe-und-teilchen`, `languages: [de, en]` (Issue #422, regeln.md §2).
- 4 Kapitel wie im Issue, 11 Seiten mit je einem Baustein, dazu je Kapitel eine Sammel-Wiederholung.
- Eigene Komponente Bindungsbaukasten (3 Anzeigen, kein `answer`): kein Block zeigt ein veränderbares Gitter oder
  drehbares Molekül (`prefer-built-in-block`). Geübt wird nur mit Blöcken.
- Fremde Bausteine C-01 bis C-03 nie nachbauen; fehlt einer, trägt eine eigene `figure` oder die Stelle bleibt offen.
- Musterseite `gitter/ionengitter` (PLAN.md): einzige Seite, die Beobachtung, Komponente und Deutung am stärksten fordert.
- Räumlicher Bau mit Elektronenpaar-Abstoßung, Moleküle bis 4 Bindungspartner (guess).
- Zwischenmolekulare Kräfte: Van-der-Waals, Dipol-Dipol, Wasserstoffbrücken (guess).
- Jedes Kapitel beginnt mit Versuch oder Beobachtung (regeln.md §3) und endet mit einer Frage zur Stoffebene.
- Der Bindungsbaukasten bekommt beim ersten Einsatz eine kleine Geschichte, dann „Das siehst du, das bedienst du“
  (regeln.md §4); sonst keine durchgehende Figurengeschichte (guess).
- Genehmiger ist der Orchestrator im Auftrag des Menschen (regeln.md Nachtrag 1), nicht ein „Creator“.
- Ende ist der PR `work` → `main`. Veröffentlichen, Listing und jeder Push auf `main` sind gestrichen (regeln.md §6);
  Merge und Katalogeintrag machen Mensch und Orchestrator. Die betreffenden Commit-Aufgaben werden übersprungen.
- Selbsteinschätzung: 22 Übungen (2 je Seite) statt etwa 15–20: mit nur einer Übung je Seite gäbe es nie „Kannst du
  wahrscheinlich schon“.

## Notes

Stand 2026-12-23. Grundlagen: Issue #422 und `epic/regeln.md` mit Nachtrag 1 (Branch `origin/vorgaben`).

**Auflagen des Orchestrators zur Genehmigung (2026-12-23)**
1. Commit-Phase: Veröffentlichen, Listing, Push auf `main` gestrichen; Ende ist der PR.
2. Zwei Schlussprüfungen vor dem PR, je ein neuer Agent ohne Vorwissen: (a) als Kind der Zielstufe, Deutsch und
   Englisch; (b) fachlich: Chemie, Sicherheit, Bildrechte.
3. Baukasten: beim ersten Einsatz kleine Geschichte, dann „Das siehst du, das bedienst du“.
4. Kapitel 2 und 4 beginnen mit Versuch oder Beobachtung.
5. Kapitel 4: Löslichkeit ergänzen; die Vorhersage zum unbekannten Stoff im Labor prüfen lassen (Komponente C-02 einer
   anderen Session, folgt in `vorgaben`; nicht nachbauen).
6. Vor dem PR belegen oder im PR als ungeprüft nennen: Zweitquellen der zwei Kapitel-4-Bausteine, GESTIS, Stoffwerte,
   Bindungswinkel, Wasserstrahl. Lizenz „Kovalente Bindung“: CC BY-SA.

**Karte** <https://lernapps.net/apps/map/chemie.json> (gelesen; `status: draft`, `explainerFocus: strand`). Alle 11
Bausteine liegen im Strang `stoffe-und-teilchen`; laut `practisedBy` übt noch keine App einen davon.

| Kapitel | Seite = Baustein-ID | `requires` laut Karte |
|---|---|---|
| 1 `gitter` | `ionenbindung` | atome-ionen-und-molekuele-unterscheiden, metalle-und-nichtmetalle |
| | `ionengitter` | ionenbindung |
| | `metallbindung` | metalle-und-nichtmetalle, atome-ionen-und-molekuele-unterscheiden |
| 2 `elektronen` | `ionen-bilden` | reaktionen-mit-atommodell-vorhersagen |
| | `elektronenpaarbindung` | reaktionen-mit-atommodell-vorhersagen |
| | `lewis-formeln` | elektronenpaarbindung |
| 3 `molekuele` | `raeumliche-struktur-von-molekuelen` | lewis-formeln |
| | `partialladungen-und-dipole` | raeumliche-struktur-von-molekuelen |
| | `wechselwirkungen-zwischen-teilchen` | partialladungen-und-dipole |
| 4 `eigenschaften` | `bindungstypen-vergleichen` | ionenbindung, elektronenpaarbindung, metallbindung |
| | `struktur-und-eigenschaften-verbinden` | bindungstypen-vergleichen, wechselwirkungen-zwischen-teilchen |

**Voraussetzungen von außen** (Wiederholung am Kapitelanfang): K1 `atome-ionen-und-molekuele-unterscheiden`,
`metalle-und-nichtmetalle`; K2 `reaktionen-mit-atommodell-vorhersagen`; K3 `eigenschaften-im-periodensystem`
(für die Elektronegativität; keine `requires`-Kante der Karte, unsere Ergänzung); K4 `stoffeigenschaften-beschreiben`
(ebenso). Ob `check` Wiederholungen ohne Kante annimmt, ist ungeprüft.

**Didaktik:** erst Beobachtung, dann Modell; Marken Stoff / Teilchen / Formel; jedes Kapitel endet mit der Frage zur
Stoffebene (Salz spröde, Metall verformbar, Wasser flüssig).

**Weg und Fehlvorstellung je Baustein** (die Fehlvorstellungen sind eigene Annahmen oder aus regeln.md §3, nicht belegt):

| Baustein | Weg (selbst herleiten) | Rückmeldung fängt |
|---|---|---|
| ionenbindung | Ladungen paaren, Verhältnis aus Ladungen bestimmen | „NaCl ist ein Molekül“; Paar statt Anziehung nach allen Seiten |
| ionengitter | Schicht im Modell verschieben, Nachbarn prüfen | „Salz bricht, weil die Bindung schwach ist“ |
| metallbindung | Schicht verschieben und mit dem Salz vergleichen | Elektronen gehören zu einem Atom; Atom ist selbst verformbar |
| ionen-bilden | Außenelektronen zählen, bis die Edelgasschale passt | Vorzeichen vertauscht; Protonenzahl ändert sich |
| elektronenpaarbindung | fehlende Elektronen zählen, Paare teilen | Elektronen wandern wie beim Ion |
| lewis-formeln | Außenelektronen verteilen, Punkte zu Strichen | freie Paare vergessen; Strich = ein Elektron |
| räumliche Struktur | Elektronenpaare möglichst weit auseinander | Wasser ist linear; freie Paare zählen nicht |
| Partialladungen | EN vergleichen, dann Form prüfen | polare Bindung heißt immer Dipol; δ ist eine Ionenladung |
| Wechselwirkungen | Kräfte zwischen Molekülen vergleichen, Siedetemperatur begründen | beim Sieden brechen die Bindungen im Molekül |
| Bindungstypen | aus Metall/Nichtmetall die Art, dann Belege | jeder Feststoff mit hoher Schmelztemperatur ist ein Salz |
| Struktur und Eigenschaften | unbekannten Stoff aus Hinweisen (auch Löslichkeit) einordnen, Vorhersage im Labor prüfen | Teilchen haben die Eigenschaft des Stoffs |

**Umfang.** Drin: Na⁺, Mg²⁺, Al³⁺, F⁻, Cl⁻, O²⁻ und ihre Salze; Moleküle H₂, Cl₂, O₂, N₂, HCl, H₂O, NH₃, CH₄, CO₂;
Hauptgruppen; Deutsch und Englisch. Nicht drin: Atombau selbst (#420), organische Stoffklassen (#423), Lösevorgang
(#426), Orbitale, Gitterenergie, Mesomerie, Komplexe.

**Üben:** Zahlen (Ionenladung, Elektronen, Paare) als `generated`/`number`, Zuordnen (`matching`), Reihenfolge
(`ordering` ohne Zahlen), Deutung (`single-choice`, `multiple-choice`). Zeichnen prüft die App nicht: Lewis-Formeln
werden gelesen, gezählt und ausgewählt; das Zeichnen geschieht auf Papier.

**Quellen (am 2026-12-23 geöffnet).** Fakten, keine Sätze übernehmen.

| Baustein | Quelle | Lizenz |
|---|---|---|
| ionenbindung, ionen-bilden | serlo „Ionenbindung“ <https://de.serlo.org/chemie/157270/ionenbindung> | CC BY-SA 4.0 |
| ionengitter | serlo „Salze“ <https://de.serlo.org/chemie/77125/salze>; Wikipedia „Ionengitter“ | CC BY-SA 4.0 |
| metallbindung | serlo „Metalle“ (Kurs) <https://de.serlo.org/chemie/151914/metallbindung> | CC BY-SA 4.0 |
| elektronenpaarbindung | Wikipedia „Kovalente Bindung“ <https://de.wikipedia.org/wiki/Kovalente_Bindung> | CC BY-SA 4.0 |
| lewis-formeln | Studyflix „Lewis Formel“ <https://studyflix.de/chemie/lewis-formel-1875> | keine freie Lizenz: nur Fakten |
| räumliche Struktur | Wikipedia „VSEPR-Modell“ <https://de.wikipedia.org/wiki/VSEPR-Modell> | wie oben |
| Partialladungen und Dipole | serlo „Intermolekulare Kräfte“ <https://de.serlo.org/chemie/128636/intermolekulare-kraefte> | CC BY-SA 4.0 |
| Wechselwirkungen | dieselbe; Wikipedia „Wasserstoffbrückenbindung“ | wie oben |

Gelesen außerdem: `.vibe/research-chemie.md` in lernapps/apps (erreichbar; behandelt vor allem `requires`, nennt die
Lehrpläne KMK, Hessen, Bayern, NRW; diese habe ich nicht selbst geöffnet).

**Ungeprüft / offen**
- Für `bindungstypen-vergleichen` und `struktur-und-eigenschaften-verbinden` noch keine eigene Zweitquelle (Wikipedia
  antwortete mit HTTP 429; nicht erneut versucht). Vor Kapitel 4 nachholen.
- Ablenkung des Wasserstrahls, Bindungswinkel, Versuchsbeschreibungen, Gefahren (GESTIS) und Stoffwerte aus
  `daten/stoffe.yaml`: ungeprüft. Vor dem PR belegen oder dort als ungeprüft nennen (Auflage 6).
- Kein Video ausgewählt.
- `naiv(task)` und 67 Seeds (regeln.md §4) für `generated`-Blöcke in YAML: Weg noch ungeklärt; sonst Test in `src/components/`.
**Prüfungen** (.vibe/pruefung/): Musterseite, ganze App als Kind der Zielstufe, Fach/Sicherheit/Bildrechte. Funde
behoben (Commit „Funde der beiden Gesamtprüfungen behoben“); offen: GHS06/04/09 bei Chlor (Komponente C-02). Die
Behebungen wurden nicht von einem frischen Agenten nachgeprüft.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] (skipped: kein Gespräch mit dem Creator: Auftrag ist Issue #422, der Orchestrator genehmigt (regeln.md Nachtrag 1)) Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] (skipped: kein Interview: Ziel und Lernende stehen im Issue #422, unter Answers zitiert) Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] (skipped: kein Interview: offene Themen aus Issue #422 und regeln.md oder als (guess) unter Answers) Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Genehmigt vom Orchestrator im Auftrag des Menschen (epic/regeln.md Nachtrag 1), mit sechs Auflagen, siehe Notes.

### Answers

Kein Interview: Antworten stehen wörtlich aus Issue #422 und regeln.md, sonst als Annahme „(guess)“.

- Goal: what learners do in the app, what they learn.
  → Issue: „Ich verstehe, wie Ionen, Metallatome und Moleküle zusammenhalten, wie Moleküle räumlich gebaut sind und wie sie aufeinander wirken, und kann so Eigenschaften von Stoffen aus ihrem Bau erklären.“
- Learners: subject, school year, prior knowledge.
  → Issue: Stufen „7-8, 9-10“, Fach Chemie (Stufe erscheint in keinem Text). Vorwissen: die Wiederholungen je Kapitel.
- Model and focus: an app of the catalog (https://lernapps.net/apps/llms.txt) as model; what matters most (exercises,
  visualisations, game feel).
  → Issue: „Ein Bindungsbaukasten in drei Abteilungen (Ionengitter, Metallgitter, Molekül), der von Kapitel zu Kapitel wächst“. Vorbild-App: keine (guess).
- Hurdles: misconceptions and mistakes of the learners; the creator's examples and experiments.
  → regeln.md §3: „Fehlvorstellungen sind die Ablenker“; Tabelle unter Notes (ergänzt, guess).
- Content: who writes it (creator, you, from sources); own material (worksheets, tests).
  → Issue: „Er ist fertig entworfen und kann ohne Rückfrage umgesetzt werden.“ Texte schreibe ich aus den Quellen.
- Amount: how much content in the first version; what comes later.
  → Issue: „4 · 11“ (Kapitel · Bausteine), alle in der ersten Fassung.
- Languages: German only, or German and English. Never English only.
  → regeln.md §2: „Deutsch und Englisch.“
- Look and feel: calm like a worksheet, or like a game (colours, praise, effects); dark mode.
  → fixed by the archetype
- Terms: the creator's words for the main things in the app, used everywhere.
  → Issue und regeln.md §2: Bindungsbaukasten, Ionengitter, Metallgitter, Elektronengas, Elektronenpaarbindung, Lewis-Formel; Iod, Oxid, Schmelztemperatur, „Wasser-Molekül“.
- Finding the app: what teachers and parents would search for.
  → Ionenbindung, Metallbindung, Lewis-Formel, Dipol, Wasserstoffbrücken, Chemie Bindungsarten üben (guess).

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Plan und Inhaltsmethode genehmigt vom Orchestrator im Auftrag des Menschen (epic/regeln.md Nachtrag 1), mit sechs Auflagen, siehe Notes.

### Content method

**Seitenbau.** Abschnitte `beobachten` („Das siehst du“), `erklaeren` („So erklärst du es“), `uebung`; Ziel und Anschluss
am Anfang, Ausblick am Ende. Höchstens 350 Wörter Lesetext, mindestens 4 Übungen aus mindestens 2 Arten, höchstens
drei Viertel Auswahlfragen; Übungsfolge je Seite verschieden. Jedes Bild mit Marke Stoff, Teilchen oder Formel.

**Muster** (leicht → anwenden → neue Lage):

| Name | Form | Fest / wechselt | Beispiel | Daten |
|---|---|---|---|---|
| Ionen verrechnen | `generated`, `number` | Frage / Ionenpaar | Wie viele Cl⁻ je Mg²⁺? | `ionen.yaml` |
| Elektronenbilanz | `generated`, `number` | Frage / Element, Molekül | Wie viele Elektronen gibt Al ab? | `elemente.yaml`, `molekuele.yaml` |
| Bild deuten | `single-choice` mit `figure` | Ablenker = Fehlvorstellungen / Bild | Welches Gitter nach dem Schlag? | SVG |
| Zuordnen | `matching` | 3–5 Paare / Stoffe | Teilchen ↔ Zusammenhalt | `stoffe.yaml` |
| Ursachenkette | `ordering` (ohne Zahlen) | Schritte / Stoff | Schlag → Verschiebung → Abstoßung → Bruch | |
| Aussagen prüfen | `multiple-choice`, `true-false` mit Begründung | | Was davon ist eine Beobachtung? | |
| Unbekannter Stoff | `single-choice` + `matching` | Hinweise / Stoff | hart, spröde, leitet nur geschmolzen | `stoffe.yaml` |

**Je Seite** (Muster; Einstieg = erste Aufgabe oder Beobachtung; Ertrag):

| Seite | Muster | Einstieg | Wechsel und Ertrag |
|---|---|---|---|
| ionenbindung | Zuordnen, Ionen verrechnen, Aussagen | Welche Ionen ziehen sich an? | ansehen, rechnen; Verhältnisformel selbst bestimmt |
| ionengitter | Bild deuten, Ursachenkette, Aussagen, Zuordnen | Was passiert mit dem Kristall beim Schlag? | vermuten, Schlag im Modell; Sprödigkeit erklärt |
| metallbindung | Bild deuten, Aussagen, Zuordnen, Ursachenkette | Kupferdraht biegen: bricht er? | vergleichen mit Salz; beide Befunde erklärt |
| ionen-bilden | Elektronenbilanz, Zuordnen, Aussagen | Wohin geht das Außenelektron? | Übergang ansehen, rechnen; Ionenladung vorhersagen |
| elektronenpaarbindung | Elektronenbilanz, Bild deuten, Aussagen | Zwei Cl-Atome: wer gibt ab? | teilen, zählen; Bindung begründet |
| lewis-formeln | Elektronenbilanz, Bild deuten, Zuordnen | Punkte oder Striche zählen | auf Papier zeichnen, dann vergleichen; Formeln lesen |
| räumliche Struktur | Bild deuten, Zuordnen, Ursachenkette, Elektronenbilanz | Ist Wasser gerade? | drehen; Form vorhersagen |
| Partialladungen | Zuordnen, Bild deuten, Aussagen, Ursachenkette | Stab lenkt Wasserstrahl ab: warum? | EN-Farben; Dipol erkennen |
| Wechselwirkungen | Ursachenkette, Zuordnen, Aussagen, Bild deuten | Warum ist Wasser flüssig, Methan Gas? | Brücke ansehen; Siedetemperatur begründen |
| Bindungstypen | Zuordnen, Unbekannter Stoff, Aussagen, Elektronenbilanz | Beobachtung: drei Stoffe schlagen, erhitzen, in Wasser geben | Tabelle mit Löslichkeit; Stoffe nach Bindung ordnen |
| Struktur und Eigenschaften | Unbekannter Stoff, Ursachenkette, Zuordnen, Aussagen | Steckbrief ohne Namen | vorhersagen (auch Löslichkeit), im Labor (C-02) prüfen; Rückblick über alle Kapitel |

**Kapitelanfang** (Auflage 4, regeln.md §3; die erste Seite nach der Wiederholung öffnet damit): K1 Salzkristall
unter dem Hammer und Kupferdraht; K2 Natrium reagiert mit Chlor zu Kochsalz (nur gezeigt, ohne Mengen und Anleitung;
vor `ionen-bilden`); K3 abgelenkter Wasserstrahl oder Siedevergleich; K4 Beobachtung an drei Stoffen (schlagen,
erhitzen, in Wasser geben).

**Baukasten, erster Einsatz** (`ionenbindung`; die Musterseite `ionengitter` trägt Geschichte und Anleitung, bis
`ionenbindung` steht): kleine Geschichte, dann „Das siehst du, das bedienst du“.

**Schlussprüfungen** (Auflage 2): je ein neuer Agent ohne Vorwissen, (a) Kind der Zielstufe in Deutsch und Englisch,
(b) Chemie, Sicherheit, Bildrechte. Funde, Änderungen und Ungeprüftes stehen im PR.

**Komponenten** (nur Anzeige; prüfen nichts, erkennen keine Zeichnung). Schnittstelle: PLAN.md „Bindungsbaukasten“.
- `IonengitterAnzeige`: Die Lernenden schalten von Anziehung zum Gitter und lösen den Schlag aus. Sie sehen, dass dann
  gleiche Ladungen nebeneinander liegen und das Gitter bricht. In K2 lassen sie das Außenelektron von Na zu Cl wandern.
- `MetallgitterAnzeige`: Die Lernenden lösen denselben Schlag am Metallgitter aus. Die Atomrümpfe rutschen, das
  Elektronengas bleibt dazwischen, nichts bricht; sie vergleichen mit dem Salz.
- `MolekuelAnzeige`: Die Lernenden wählen die Ansicht (teilen, Punkte, Striche, Raum, Ladung, Brücke) und drehen das
  Molekül. Sie lesen ab, wo Paare, Teilladungen und Wasserstoffbrücken liegen.
- C-01 bis C-03 (PLAN.md „Fremde Komponenten“) zeigen Teilchen, Versuche, Periodensystem.

**Voraussetzungen je Seite:** wie in der Tabelle unter Notes; alles von außen steht in der Wiederholung am
Kapitelanfang (`recap`, höchstens zwei Übungen), kein Link nötig.

**Figuren und Daten:** eigene SVG; Wasserstrahl als eigene `figure`. `src/data/{elemente,ionen,molekuele,stoffe}.yaml`,
nur Gebrauchtes, Stoffwerte vor Nutzung an der Quelle prüfen. Versuche nur zeigen, Salzschmelze ohne Anleitung.

**Grenzen:** Die App prüft keine gezeichneten Formeln und keine freien Erklärungen; die Modelle sind nicht maßstäblich.

**Kapitel ergänzen:** Ordner mit `chapter.yaml`, Wiederholung, je Baustein eine Seite nach den Mustern, `app.yaml`
ergänzen, `npx vp build`, `lernapps check`, Inhaltsleitfaden nachziehen.

**Skizzen:** `.vibe/sketches/`.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Baukasten IonengitterAnzeige (Ansichten gitter, schlag) mit Test nach src/components/ bringen und die Musterseite gitter/ionengitter bauen: zeigt Beobachtung, Modell und vier Übungen aus mindestens zwei Arten.
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [ ] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
- [ ] Kapitel 1 fertig: MetallgitterAnzeige, Ansicht anziehung, Wiederholung, Seiten ionenbindung und metallbindung; zeigt Ionengitter und Metallgitter im Vergleich.
- [ ] Kapitel 2: Wiederholung, Ansicht uebergabe, MolekuelAnzeige (teilen, punkte, striche), Seiten ionen-bilden, elektronenpaarbindung, lewis-formeln.
- [ ] Kapitel 3: Wiederholung, Ansichten raum, ladung, bruecke, figure Wasserstrahl, Seiten räumlicher Bau, Partialladungen und Dipole, Wechselwirkungen.
- [ ] Kapitel 4: fehlende Zweitquellen nachholen, Wiederholung, Seiten bindungstypen-vergleichen und struktur-und-eigenschaften-verbinden mit Vergleichstabelle und Steckbrief.
- [ ] Offene Stellen für C-01 bis C-03 prüfen, vorhandene Komponenten mit Herkunft kopieren, übrige Lücken in PLAN.md und im PR nennen.
- [ ] Zwei Schlussprüfungen vor dem PR, je ein neuer Agent ohne Vorwissen: als Kind der Zielstufe (Deutsch und Englisch) und für Chemie, Sicherheit, Bildrechte; Funde beheben oder im PR nennen, Unbelegtes als ungeprüft.
<!-- tasks: pages (6 added): the other pages or screens, after the pattern -->
- [ ] Update the content guide so that it describes the app as built (`app-content-matches`).
- [ ] Run `npx --no -- lernapps check` until it passes.
- [ ] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [ ] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [ ] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [ ] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [ ] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
