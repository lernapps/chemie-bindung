---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer „Chemische Bindung“ (lernapps/apps#422). Chapter agents need only this file and `PLAN.md` (plus the
references named in PLAN.md "So baut man hier"). Pattern page: `src/gitter/ionengitter.yaml`. Copy its structure and
YAML notation.

## Curriculum

No single Lehrplan: the app follows the learning map <https://lernapps.net/apps/map/chemie.json>, strand
`chemie/stoffe-und-teilchen` (Sekundarstufe I). Name no school year, Land or Schulform in any learner text.

## Competencies

Page id = competency id = `competencies: [<id>]`. Exercise ids are unique within a page and never change once
published.

| Chapter (folder) | Page | Ich kann … | Exercise ids |
|---|---|---|---|
| `gitter` | `ionenbindung` | die Ionenbindung beschreiben und sagen, welche Stoffe so gebunden sind | open |
| | `ionengitter` (built) | den Aufbau eines Ionengitters beschreiben und Sprödigkeit und Schmelztemperatur erklären | `verschiebung-bricht`, `paare-zaehlen`, `bruch-kette`, `kaliumchlorid-leitet`, `beobachtung-teilchen` |
| | `metallbindung` | die Metallbindung beschreiben und damit Eigenschaften von Metallen erklären | open |
| `elektronen` | `ionen-bilden` | beschreiben, wie durch Abgeben oder Aufnehmen von Elektronen Ionen entstehen | open |
| | `elektronenpaarbindung` | die Elektronenpaarbindung beschreiben und erklären, warum Nichtmetall-Atome Paare teilen | open |
| | `lewis-formeln` | Lewis-Formeln einfacher Moleküle zeichnen und lesen | open |
| `molekuele` | `raeumliche-struktur-von-molekuelen` | den räumlichen Bau einfacher Moleküle beschreiben (Wasser, Methan) | `ammoniak-form`, `bereiche-zaehlen`, `kohlendioxid-form`, `form-zuordnen` |
| | `partialladungen-und-dipole` | erklären, wie Partialladungen entstehen, und Dipole erkennen | `unterschied-nh`, `ammoniak-ladung`, `welche-dipole`, `strahl-beweis` |
| | `wechselwirkungen-zwischen-teilchen` | Wechselwirkungen wie Wasserstoffbrücken nennen und Stoffeigenschaften erklären | `bruecke-bild`, `sieden-was-trennt`, `schwefelwasserstoff-kette`, `kraft-zuordnen`, `gleiche-formel`, `kraefte-ohne-bruecke` |
| `eigenschaften` | `bindungstypen-vergleichen` | Stoffe nach ihrer Bindung ordnen | open |
| | `struktur-und-eigenschaften-verbinden` | aus Bau und Bindung auf Eigenschaften eines Stoffs schließen | open |

Each chapter starts with a recap page `brauchst-du` (prerequisites: PLAN.md "Seiten"): no new content, names every
competency of its `recap` list, at most two exercises.

Scope. In: Na⁺, Mg²⁺, Al³⁺, F⁻, Cl⁻, O²⁻ and their salts; H₂, Cl₂, O₂, N₂, HCl, H₂O, NH₃, CH₄, CO₂. Out: building
the atom (#420), organic classes (#423), how dissolving works (#426), orbitals, lattice energy, resonance.

Misconception each page must catch (as distractor and feedback):

| Page | Misconception |
|---|---|
| ionenbindung | NaCl is a molecule; an ion attracts only one partner |
| ionengitter | salt breaks because its bonds are weak; crushing frees the ions |
| metallbindung | each electron belongs to one atom; the atom itself is soft |
| ionen-bilden | sign swapped; the number of protons changes |
| elektronenpaarbindung | electrons move across as with ions |
| lewis-formeln | lone pairs forgotten; a line is one electron |
| räumliche Struktur | water is linear; lone pairs do not count |
| Partialladungen | polar bond always means dipole; δ is an ion charge |
| Wechselwirkungen | boiling breaks the bonds inside the molecule |
| Bindungstypen | every solid that melts high is a salt |
| Struktur und Eigenschaften | particles have the properties of the substance (a red atom) |

## Content structure

Openings (regeln.md Nachtrag 4; applies to every learning page, de and en): pick the learner up before the topic,
written for someone who opens this page by chance and knows nothing. Known → new in small steps: **world** (where are
we), **role** (who am I, what do I do), **thing** (what the new object or word is for), **question** (what I want to
find out). New words are introduced before they are used.
- First learning page (`ionenbindung`): all four steps, 3–5 short sentences ("Stell dir vor …").
- Other learning pages: a few short sentences that stand alone. No refrain: each page starts with its own concrete
  thing or process (a copper wire, a spoonful of sugar, a glass of water), no two alike. Everyday things need no lab.
  Then what is new and the question. Alex: see Story.
- App intro (`src/app.yaml`): 2–3 short sentences that also say what one does in the app.
- `recap` pages: no world, no role.
- The learning goal („Am Ende kannst du …“) comes after the world. Hazard notes stay with the experiment.
- The opening never gives away a result the learner is asked to guess.
- Sentences: one thought each, at most about 15 words. A new word is explained in its own sentence, never as an
  insertion (no commas or brackets around it). Introduce only what the opening needs, at most two new words.
- „Stell dir vor“ / "Imagine" appears once, on the first learning page. Other pages just name the place.
- An explanation cut from an opening moves to where it is needed further down.
- Check: read only the first paragraph; ask "which one?" for every noun; delete what is not missed.

Order on a page:
1. `text`: the opening (above), then what the learner can do at the end, plus terms needed from before (explain each,
   do not assume).
2. Section `beobachten` („Das beobachtest du“ / "What you observe"): first an experiment (`VersuchAnzeige`, C-02) or
   an observation in words, **before any model**. The experiment's sentences say only what is seen.
3. Section `erklaeren` („So erklärst du es“ / "How to explain it"): `definition`, then model (Bindungsbaukasten), then
   a `note` „Merke“ that adds nothing new.
4. Section `uebung` („Übung“ / "Practice"): 4–5 exercises, at least three kinds, easy → transfer.
5. `text`, last block inside `uebung`: the answer is linked to the next page (outlook). The chapter's last page answers its substance question
   (salt brittle, metal formable, water liquid).

Limits: 350 words to read, 350 in tasks and feedback per page; at most 4 text blocks in a row.

Story: the learner works in a chemistry lab together with Alex (no pronoun, no age), who is curious and tries things.
At the first mention on a page add only „aus deiner Laborgruppe“ / "from your lab group", then just „Alex“. No sentence
that only introduces or describes Alex. Where Alex contributes nothing, leave Alex out.
No humanizing of particles or substances (no „Atome wollen …“, „nimmt gern“): say what is stable, attracts or happens.
One or two sentences per page (first learning page: see Openings). The first time a
component appears, tell a small story, then **„Das siehst du:“** and **„Das bedienst du:“** naming every button and
what to watch. The pattern page does this for the Baukasten; `ionenbindung` then needs only the buttons.

Components (props: see the pattern page and `.vibe/baukasten/README.md`, texts de/en: `.vibe/baukasten/texte.mjs`):

| Component | For | Note |
|---|---|---|
| `IonengitterAnzeige`, `MetallgitterAnzeige`, `MolekuelAnzeige` | model | number of `saetze` must fit the view; no check does it |
| `VersuchAnzeige` | experiment | `sicherheit` as the real experiment needs it; only pass the `texte` in use |
| `PeriodensystemAnzeige` | periodic table, view `en` | copy `elemente.yaml` first, see PLAN.md |

Do not edit `src/components/` in a chapter task and do not rebuild what is missing (C-01 `atom`, `ion`): leave the
spot open and report it. Every `vue-component` has `nojs` in both languages.

## Terminology

- `du` / `you`. German is the source, English complete. Every learner text is `{ de: …, en: … }`; in flow style
  (`{ … }`) quote texts containing a comma or `: `.
- Iod, Oxid, Calcium; Schmelztemperatur and Siedetemperatur (not -punkt); „Wasser-Molekül“ (water is the substance);
  Ausgangsstoffe, Produkte; alkalisch; „Kochsalz (Natriumchlorid)“ once, then „Salz“ or „Kochsalz“.
- Ionengitter / ionic lattice; Ionenbindung / ionic bonding; Metallgitter; Atomrumpf / atomic core; Elektronengas /
  sea of electrons; Elektronenpaarbindung / covalent bond; Lewis-Formel / Lewis structure; spröde / brittle; Stoff /
  substance; Teilchen / particle; Bindungsbaukasten / bonding kit.
- Explain a term at first use on each page. `definition` (glossary) only in the chapter that needs the term first:
  `Ionengitter` is defined on `ionengitter`.
- Na⁺, Cl⁻, O²⁻ as Unicode. Say Chlorid-Ion, not Chlor-Ion. NaCl is a ratio formula, never a molecule.
- Never switch level silently: „Kupfer ist rot“ is about the substance, not the atom.

## Exercise patterns

| Name | Block | Example | Use |
|---|---|---|---|
| Bild deuten | `multiple-choice` / `single-choice` with `material` figure | `ionengitter`: `verschiebung-bricht` | judge a new picture, not the one shown before |
| Zählen im Modell | `number` with `mistakes` | `paare-zaehlen` | values the page did not show |
| Ursachenkette | `single-choice` between chains, or `ordering` if language does not give the order | `bruch-kette` | cause → effect |
| Übertragen | `multiple-choice` | `kaliumchlorid-leitet` | another substance, a trap from the misconceptions |
| Stoff ↔ Teilchen | `matching` with one distractor | `beobachtung-teilchen` | observation to explanation |
| Unbekannter Stoff | `single-choice` + `matching` | chapter 4 | clues → kind of bonding |
| Ionen verrechnen, Elektronenbilanz | `number` or `generated` | chapters 1, 2 | ratio, electrons given and taken |

No trivial tasks (found on the pattern page). Before you keep one, solve it as a child who has not read the page:
- `matching`: no shared words or everyday logic between left and right („leitet“ – „wandern“, „fest“ – „feste
  Plätze“); distractors are misconceptions that sound like explanations, never obvious nonsense.
- `ordering`: if language alone gives the order (hammer first, split last), use `single-choice` between whole causal
  chains, the wrong ones built from misconceptions (`ionengitter`: `bruch-kette`). `ordering` has no distractors.
- Never ask what „Merke“ or a sentence on the page says verbatim: give new samples with traps (liquid but not
  conducting, was molten and is solid again).
- Figures must not hand over the answer: label only part (first ion of each row) so the pattern must be applied.
- `number`: a `mistakes` entry for each likely wrong count, not only the hint again.

Also: every mark in a picture (arrows) is named in the sentence; a button must visibly change the picture; ask for a
guess before an experiment shows its result; „Merke“ gives the reason („weil“), not just two facts.

Rules: a task solvable without the page is rebuilt. Feedback names the mistake and the way, never the result. Every
option has `info`; correct answers stand at changing places. `generated`: 67 seeds, a naive solver wrong on ≥ 70 %, no
fixed answer right on > 30 %; where YAML cannot export `naiv(task)`, use `number` with fixed values instead. The app
checks no drawn formula and no free text: drawing Lewis formulas happens on paper.

## Figures

- Own SVG in `src/images/<chapter>-<name>.svg` (`source: eigene Zeichnung`, `licence: CC0-1.0`), or freely licensed
  with credit. White background (dark mode), readable at 360 px, about 340 units wide; leave room at the bottom right
  for the licence badge. Words inside an image need one file per language, so prefer letters and signs.
- Level mark with word on every picture: **Stoff** (green), **Teilchen** (blue), **Formel** (violet). Components show
  it themselves; for a `figure` start the caption with it (`**Teilchen:** …`).
- Never colour alone: ions carry + and −. Atom colours as in `src/components/Baukasten.ts` (Na violet, Cl green).
- `alt` says what is drawn, not the answer.

## Sources

Facts only, no copied sentences. Opened 2026-12-23:
- serlo „Salze“ <https://de.serlo.org/chemie/77125/salze> (CC BY-SA 4.0): lattice, brittle with smooth faces, shift →
  repulsion, conducts only dissolved or molten.
- Wikipedia „Natriumchlorid“ <https://de.wikipedia.org/wiki/Natriumchlorid>: 6 neighbours, 801 °C, solid does not
  conduct, no GHS pictogram.

For other pages see `.vibe/plans/01-chemie-bindung.md` "Quellen" and open each source before use. Material values:
`git show origin/vorgaben:konzepte/daten/stoffe.yaml`, check each value you use. Hazards from safety data sheets, ECHA or
RiSU; drop what you cannot back, or list it in PLAN.md as „im PR nennen“. Never use gestis-api.dguv.de or any token
nobody gave us. Unverified:
hazards of the experiment on `ionengitter`; second sources for chapter 4; balloon model and drop on a coin (chapter 3). Water jet: deflection is mainly induced charge on the
drops, not turning dipoles (doi:10.1021/ed077p1520); never present it as proof of dipoles.
Name global sources in `sources` of `src/app.yaml` only by asking the coordinator.

## Adding a chapter or round

1. Read PLAN.md "Kapitel parallel bauen": change only your chapter's files and its entry in `chapters`.
2. `src/<chapter>/chapter.yaml` (`title`, `pages`), recap page, one page per competency after the pattern.
3. Put 2 of each new page's exercises into `selfAssessment` of `chapter.yaml` (clear without the page; skill
   `lernapps-explainer-self-assessment`).
4. `npx vp build` after each page; before each commit `npx vp check --fix` and `npx --no -- lernapps check`.
5. Look at each page: `npx --no -- lernapps screenshots --desktop` (writes `screenshots/`, do not commit it), and
   click through components and exercises.
6. The closing `text` of a page belongs at the end of the section `uebung`: outside a section it shows under every step.
   A result the learner should guess first stands in a later section or experiment step.

## Rules learned from mistakes

- In `{ de: …, en: … }` a comma ends the value: quote it (build failed on the pattern page).
- Option texts like „A“ still need a `{ de, en }` map.
- A file in `src/data/` that no page uses fails the build: add data only with the page that uses it.
