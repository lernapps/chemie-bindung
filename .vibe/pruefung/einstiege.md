# Prüfung der Einstiege (2026-12-23)

Regel: `konzepte/epic/einstieg.md` (Branch `vorgaben`) mit „Satzbau“. Geprüft: nur die Anfänge aller Lernseiten im
Browser (360 px, de und en, jede Seite einzeln in neuer Sitzung, gemischte Reihenfolge), Stand 2c03a78. Fachinhalt und
Übungen nicht geprüft. Vorschläge gelten für beide Sprachen.

## App-Einleitung („Worum geht es?“, über dem Einstieg von `ionenbindung` und auf der Startseite)

**muss:** Sie steht vor der Welt und widerspricht der Regel: „Bindungsbaukasten“ und „Teilchen“ sind nicht eingeführt,
der letzte Satz ist lang, und direkt darunter folgt eine zweite Frage.
- de: „Salz zerspringt bei einem Schlag. Kupfer lässt sich biegen. Wasser fließt. Warum ist das so? Das findest du hier heraus.“
- en: “Salt shatters when you hit it. Copper bends. Water flows. Why is that? Here you find out.”

## Gitter

### ionenbindung (erste Lernseite)
Erster Absatz: ok (Welt, Rolle, Ding, Frage; „Stell dir vor“ nur hier).
- **muss:** „Metalle und Nichtmetalle kennst du schon.“ stimmt für zufällige Gäste nicht und wird hier nicht gebraucht.
  Streichen; die Wörter stehen weiter unten bei „Salze“.
- kann: Zielabsatz kürzen und „Formel“ weglassen: „Am Ende kannst du sagen, was Ionen zusammenhält. Du weißt auch,
  welche Stoffe so aufgebaut sind.“
  en: “By the end you can say what holds ions together. You also know which substances are built like this.”

### ionengitter
ok.

### metallbindung
ok.
- kann: „wie Metalle sich bei Strom und Hammerschlag verhalten“ einfacher: „ob Metalle Strom leiten und was ein
  Hammerschlag bewirkt“. en: “whether metals conduct electricity and what a hammer blow does”.
- kann: Versuchstext ohne Vorwissen: „Alex prüft, ob Strom durch feste Stoffe fließt“ statt „prüft wieder die
  Leitfähigkeit … Diesmal“. en: “Alex tests whether electricity flows through solids”.

## Elektronen

### ionen-bilden
ok.
- kann: „Ionen“ erst erklären, dann benutzen: „Am Ende kannst du erklären, wie solche Teilchen aus Atomen entstehen.
  Sie heißen **Ionen**.“ en: “By the end you can explain how such particles form from atoms. They are called **ions**.”

### elektronenpaarbindung
- **muss:** „Hält er auch so zusammen?“ setzt voraus, dass man weiß, wie Salz zusammenhält. Vorschlag: „Er sieht aus
  wie Salz. Was hält seine kleinsten Teile zusammen?“ en: “It looks like salt. What holds its tiniest parts together?”
- **muss:** „Elektronenpaare“ und „Nichtmetall-Atome“ stehen unerklärt im Ziel. Vorschlag: „Am Ende kannst du erklären,
  wie sich Atome Elektronen teilen.“ en: “By the end you can explain how atoms share electrons.”
- kann: „prüft wie beim Salz: Leitet das?“ setzt den Salzversuch voraus. „Alex löst Zucker in reinem Wasser. Fließt
  jetzt Strom hindurch?“ en: “Alex dissolves sugar in pure water. Does electricity flow through it now?”

### lewis-formeln
- **muss:** „ihre kleinsten Teilchen“ und „die Atome“: Welche? „Moleküle“ kommt erst nach der Frage; „ihr ihre“ liest
  sich schwer. Vorschlag: „Im Chemielabor untersuchst du mit Alex Stoffe. Viele bestehen aus **Molekülen**. Das sind
  Teilchen aus fest verbundenen Atomen. Heute zeichnet ihr solche Moleküle. Wie zeigt man, was die Atome verbindet?“
  Danach: „Am Ende kannst du **Lewis-Formeln** zeichnen und lesen.“
  en: “In the chemistry lab you study substances with Alex. Many are made of **molecules**. These are particles of
  firmly joined atoms. Today you draw such molecules. How do you show what joins the atoms?” / “By the end you can draw
  and read **Lewis structures**.”

## Moleküle

### raeumliche-struktur-von-molekuelen
ok.
- kann: „Ihr zeichnet ihre Teilchen“ liest sich schwer: „Ihr zeichnet die Teilchen auf flaches Papier.“
  en: “You draw the particles on flat paper.”

### partialladungen-und-dipole
ok.
- kann: „die Elektronen darin“ anbinden: „In den Atomen stecken Elektronen. Wie sind sie im Molekül verteilt?“
  en: “Atoms contain electrons. How are they spread in a molecule?”

### wechselwirkungen-zwischen-teilchen
ok.

## Eigenschaften

### bindungstypen-vergleichen
ok.

### struktur-und-eigenschaften-verbinden
- **muss:** „Bindung“ im Ziel ist nicht eingeführt. Davor setzen: „Eine **Bindung** hält Teilchen zusammen.“
  en: “A **bond** holds particles together.”

## Wiederholungsseiten (`brauchst-du`, alle vier Kapitel)
ok: keine Welt, keine Rolle.

## Alle Folgeseiten
- kann: „Alex“ wird nur auf der ersten Lernseite vorgestellt. Für Gäste über einen Link: „Im Chemielabor untersuchst du
  Stoffe. Alex forscht mit dir.“ en: “In the chemistry lab you study substances. Alex does research with you.”
- kann: Die Einstiege haben drei bis fünf Sätze; die Regel nennt für Folgeseiten ein bis zwei. Die zusätzlichen Sätze
  tragen Gegenstand und Frage, daher kein Muss.

## Nachprüfung 17ed43b (de, en, 360 px)

Einstiege und App-Einleitung: ok. Die Anfänge sind verschieden (kein Kehrvers), die Einleitung sagt, was man tut, die
früheren „muss“ sind behoben. Kein Überlauf bei 360 px.
- kann: `raeumliche-struktur-von-molekuelen`: „Moleküle“ erst erklären, dann fragen: „**Moleküle** sind Teilchen aus
  fest verbundenen Atomen. Welche Form haben sie wirklich?“ en: “**Molecules** are particles of firmly joined atoms.
  What shape do they really have?”

### „Alex“ ohne Vorstellung
Vorgestellt ist Alex auf `ionenbindung`, `ionen-bilden`, `elektronenpaarbindung` und `metallbindung`: ok.

**muss:** Auf diesen Seiten erfährt nicht, wer Alex ist, wer sie zuerst öffnet. Vorschlag jeweils für die erste
Nennung (verschieden formuliert, damit kein Kehrvers entsteht):

| Seite | Erste Nennung | Vorschlag de / en |
|---|---|---|
| `ionengitter` | „Dann schlägt Alex …“ | „Dann schlägt Alex, mit dir im Labor, …“ / “Then Alex, in the lab with you, …” |
| `raeumliche-struktur-von-molekuelen` | „Alex knotet …“ | „Alex forscht mit dir. Alex knotet …“ / “Alex does research with you. Alex ties …” |
| `partialladungen-und-dipole` | „Alex reibt …“ | „Alex aus deinem Team reibt …“ / “Your teammate Alex rubs …” |
| `wechselwirkungen-zwischen-teilchen` | „Alex tropft …“ | „Im Labor tropft Alex, mit dir im Team, …“ / “In the lab your teammate Alex drips …” |
| `lewis-formeln` | „In Alex' Chipstüte …“ | „Alex lernt mit dir. In Alex' Chipstüte …“ / “Alex is learning with you. …” |
| `bindungstypen-vergleichen` | „Alex nimmt …“ | „Im Labor nimmt Alex, mit dir im Team, …“ / “In the lab your teammate Alex takes …” |
| `struktur-und-eigenschaften-verbinden` | „Alex legt …“ | „Alex, mit dir im Labor, legt …“ / “Alex, in the lab with you, puts …” |

- kann: `eigenschaften/brauchst-du` (Wiederholung, Aufgabe „Alex beschreibt Kupfer“): „Jemand beschreibt Kupfer.“ /
  “Someone describes copper.” So braucht die Seite keine Rolle.
