# Lernprüfung „Chemische Bindung“ (#422)

Stand: Branch `work`, Commit 26167e6, 2026-12-23. Prüfer: neuer Agent (Fable), an der App nicht beteiligt. Nichts geändert.

So geprüft: Dev-Server auf eigenem Port, Chromium über Playwright, 360 px. Alle 15 Seiten auf Deutsch und Englisch gelesen,
jede Komponente durchgeklickt, jede der 52 prüfbaren Übungen auf Deutsch mindestens einmal richtig und mindestens einmal
absichtlich falsch gelöst (Zahlaufgaben mit mehreren typischen Fehlern), Rückmeldungen mitgelesen. Die Antworten habe ich als Lernender selbst
bestimmt; die App hat alle bestätigt. Quelldateien erst danach. `lernapps check`: 23 Regeln, keine Funde.

## Urteil je Kapitel

| Kapitel | Urteil |
|---|---|
| 1 Ionengitter und Metalle | Aufbereitung gut: Versuch mit Vorhersage, Modell, Merke mit „weil“, Fehlvorstellungen als Ablenker. **Zwei Mängel:** Die Wiederholung wiederholt nichts (Fund 1), und das Kapitel endet mit einer Division (Fund 3). |
| 2 Elektronen abgeben oder teilen | Das beste Kapitel. Steigt sauber von „ein Schritt“ bis „frei zeichnen“. Nur Kleinigkeiten (Funde 11, 13, 21). |
| 3 Moleküle im Raum und ihre Kräfte | Inhaltlich richtig und vorsichtig (Wasserstrahl). **Schwächste Übungsfolge:** Auf „Räumlicher Bau“ steht die erste Antwort wörtlich im Text und die letzte Übung wiederholt die ersten (Fund 4). „Ableiten“ aus der Formel wird nie geübt. |
| 4 Vom Bau zur Eigenschaft | Guter Bogen zurück zum Stoff, Vorhersage mit Laborprüfung gelungen. **Keine einzige schwere Übung**, obwohl hier alles zusammenläuft (Fund 5). Englisches „Merke“ sagt das Falsche (Fund 2). |

Für alle Kapitel gilt Fund 6: Zuordnungsaufgaben sagen bei einem Fehler nur „Lies dazu noch einmal auf dieser Seite nach.“

## Tabelle 1: Lernziel, Erklärung, Übung

| Lernziel (Ich kann …) | wo erklärt | wo geübt | Lücke |
|---|---|---|---|
| Ionenbindung beschreiben, sagen, welche Stoffe so gebunden sind | `ionenbindung`: Versuch, Baukasten, Text zu Salzen und Verhältnisformel | `salze-erkennen`, `formel-ausgleich`, `aluminiumoxid-zahl`, `ein-oder-viele`, `calciumfluorid-zahl` | Verlangt, nie erklärt: welche Elemente Metalle sind (Fund 1) |
| Ionengitter beschreiben, Sprödigkeit und Schmelztemperatur erklären | `ionengitter`: Versuch, zwei Baukasten-Bilder, Merke | `verschiebung-bricht`, `paare-zaehlen`, `bruch-kette`, `kaliumchlorid-leitet`, `beobachtung-teilchen` | Erklärt, nicht geübt: sechs Nachbarn (3D). Schmelze leitet: nur ein Satz, kein Versuch, aber gefragt |
| Metallbindung beschreiben, Eigenschaften der Metalle erklären | `metallbindung`: Versuch, zwei Baukasten-Bilder, Merke | `metall-leitet`, `blech-kette`, `metall-beobachtung`, `rumpf-zahl` | Verlangt, nie erklärt: flüssiges Metall leitet (`metall-leitet`) |
| Ionenbildung durch Abgeben und Aufnehmen beschreiben | `ionen-bilden`: Versuch, Edelgasregel, Baukasten, Rechnung Na/Cl | `magnesium-chlor`, `sauerstoff-elektronen`, `schwefel-ladung`, `natrium-ion` | keine |
| Elektronenpaarbindung beschreiben, erklären, warum Nichtmetalle teilen | `elektronenpaarbindung`: Versuch, Cl₂ und O₂ im Baukasten | `wer-teilt`, `phosphor-bindungen`, `stickstoff-paare`, `chlorwasserstoff` | keine |
| Lewis-Formeln zeichnen und lesen | `lewis-formeln`: Wasser mit Punkten, N₂ mit Strichen, Zeichenregel in vier Sätzen | `kohlenstoffdioxid`, `striche-chlor`, `formeln-lesen`, `wasserstoffperoxid-zeichnen` (Papier, Selbstkontrolle) | Zeichenregel ohne durchgerechnetes Beispiel (Fund 13) |
| Räumlichen Bau ableiten | `raeumliche-struktur`: Ballons, Methan, Wasser | `ammoniak-form`, `bereiche-zaehlen`, `kohlendioxid-form`, `form-zuordnen` | **Verlangt (ableiten), nicht geübt:** Alle Aufgaben geben Bindungen und freie Paare vor, keine geht von der Formel zur Form. „Bereich“ wird gefragt, aber erst in der Rückmeldung erklärt (Fund 4) |
| Partialladungen erklären, Dipole erkennen | `partialladungen`: Elektronegativität im Periodensystem, Wasser und CO₂ im Baukasten | `unterschied-nh`, `ammoniak-ladung`, `welche-dipole`, `strahl-beweis` | Das Wort „Partialladung“ steht nur im Titel (Fund 7) |
| Wechselwirkungen nennen, Stoffeigenschaften erklären | `wechselwirkungen`: Münze, Siedetabelle, Wasserstoffbrücke im Baukasten, drei Kräfte | `bruecke-bild`, `sieden-was-trennt`, `schwefelwasserstoff-kette`, `kraft-zuordnen` | Erklärt, nicht geübt: Dipol-Dipol-Kräfte, Van-der-Waals wächst mit der Größe. Ammoniak (−33 °C) steht in der Tabelle und wird nie erklärt (Fund 15) |
| Stoffe nach ihrer Bindung ordnen | `bindungstypen-vergleichen`: zwei Versuche, drei Baukasten-Bilder, Tabelle | `formel-ordnen`, `ionenstoffe-zaehlen`, `hoch-kein-salz`, `salz-schwer-loeslich`, `beobachtung-grund` | Verlangt, nie erklärt: Metalle erkennen (Fund 1). Löslichkeit ist als Menge definiert, wird aber nur als ja/nein gebraucht |
| Vom Bau auf Eigenschaften schließen | `struktur-und-eigenschaften`: Steckbriefe, drei Fragen, Wasser als Dipol | `schmelz-kette`, `vorhersage-x` mit Laborprüfung, `loeslich-vorhersagen`, `bau-profil` | keine; Schwierigkeit siehe Fund 5 |

Steht die Lösung auf derselben Seite? Wörtlich bei `ammoniak-form` und fast wörtlich bei `sieden-was-trennt`, `bruch-kette`,
`blech-kette` und `ein-oder-viele`. Die letzten vier haben glaubwürdige Ablenker und sind als Einstieg vertretbar.

## Tabelle 2: Schwierigkeit in Reihenfolge

| Kapitel · Seite | Übung | Stufe | Begründung |
|---|---|---|---|
| 1 · brauchst-du | `teilchenarten` | leicht | Protonen und Elektronen vergleichen; „darum“ führt in die Irre (Fund 1) |
| | `metalle` | leicht | reines Vorwissen, die Seite hilft nicht |
| 1 · ionenbindung | `salze-erkennen` | leicht bis mittel | Regel Metall + Nichtmetall auf sechs Stoffe, Falle Bronze |
| | `formel-ausgleich` | mittel | Ladungsbilanz für sechs Formeln |
| | `aluminiumoxid-zahl` | schwer | Verhältnis 2 : 3 selbst finden, dann hochrechnen |
| | `ein-oder-viele` | leicht | Satz der Seite wiedererkennen |
| | `calciumfluorid-zahl` | mittel | wie Aluminiumoxid, aber einfacheres Verhältnis |
| 1 · ionengitter | `verschiebung-bricht` | mittel | Regel auf neues Bild anwenden |
| | `paare-zaehlen` | mittel | verschieben und Rand beachten |
| | `bruch-kette` | leicht | Kette steht im Merke |
| | `kaliumchlorid-leitet` | mittel | neue Proben, zwei Fallen |
| | `beobachtung-teilchen` | mittel | vier Zuordnungen, drei Ablenker |
| 1 · metallbindung | `metall-leitet` | leicht bis mittel | Falle flüssiges Zinn |
| | `blech-kette` | leicht | Kette steht im Merke |
| | `metall-beobachtung` | mittel | Stoff und Teilchen, Vergleich mit Salz |
| | `rumpf-zahl` | **leicht** | eine Division; **Kapitelschluss** |
| 2 · brauchst-du | `aussenelektronen` | leicht | zwei kleine Rechnungen |
| 2 · ionen-bilden | `magnesium-chlor` | mittel | von 1 : 1 auf 1 : 2 übertragen |
| | `sauerstoff-elektronen` | mittel | zwei Schritte |
| | `schwefel-ladung` | leicht | ein Schritt, Vorzeichen |
| | `natrium-ion` | mittel | Stoff gegen Teilchen, Protonenzahl |
| 2 · elektronenpaarbindung | `wer-teilt` | leicht | Regel anwenden |
| | `phosphor-bindungen` | mittel | neuer Stoff |
| | `stickstoff-paare` | mittel | Dreifachbindung erschließen |
| | `chlorwasserstoff` | mittel | ungleiche Atome, Ionen-Falle |
| 2 · lewis-formeln | `kohlenstoffdioxid` | mittel | vier Zeichnungen an Summe und Oktett prüfen |
| | `striche-chlor` | mittel | bindende und freie Paare zählen |
| | `formeln-lesen` | schwer | vier Formeln selbst zeichnen und auswerten |
| | `wasserstoffperoxid-zeichnen` | schwer | neues Molekül frei zeichnen |
| 3 · brauchst-du | `gruppe-anziehung`, `periode-anziehung` | leicht | beide Ideen stehen im Satz darüber |
| 3 · raeumliche-struktur | `ammoniak-form` | **trivial** | Antwort steht wörtlich im Text |
| | `bereiche-zaehlen` | mittel | freie Paare aus Außenelektronen herleiten |
| | `kohlendioxid-form` | mittel | Doppelbindung als ein Bereich |
| | `form-zuordnen` | **leicht** | wiederholt Aufgaben 1 und 3 und die Sätze der Seite |
| 3 · partialladungen | `unterschied-nh` | leicht | ablesen und abziehen |
| | `ammoniak-ladung` | leicht bis mittel | Regel auf neues Molekül |
| | `welche-dipole` | schwer | Bindung und Form für fünf Moleküle |
| | `strahl-beweis` | mittel | Schluss beurteilen |
| 3 · wechselwirkungen | `bruecke-bild` | mittel | Definition auf vier Bilder |
| | `sieden-was-trennt` | leicht | steht fast wörtlich im Text |
| | `schwefelwasserstoff-kette` | schwer | vier Ketten, braucht Wissen der Vorseite |
| | `kraft-zuordnen` | mittel | drei Zuordnungen |
| 4 · brauchst-du | `stoff-oder-teilchen` | leicht | Stoff gegen Teilchen |
| 4 · bindungstypen | `formel-ordnen` | leicht bis mittel | Formeln sortieren |
| | `ionenstoffe-zaehlen` | mittel | acht Formeln einordnen |
| | `hoch-kein-salz` | leicht bis mittel | drei Hinweise, eine Falle |
| | `salz-schwer-loeslich` | mittel | Ausnahme begründen |
| | `beobachtung-grund` | mittel | vier Zuordnungen |
| 4 · struktur | `schmelz-kette` | mittel | zwei unbekannte Stoffe |
| | `vorhersage-x` | mittel | Vorhersage, dann Labor; Kaliumchlorid ist aus Kapitel 1 bekannt |
| | `loeslich-vorhersagen` | mittel | vier neue Stoffe |
| | `bau-profil` | mittel | drei Profile, ein Ablenker offensichtlich falsch |

Sprünge: `ionenbindung` springt bei Aufgabe 3 auf schwer und fällt danach ab. Über der Zielstufe liegt nichts.
Triviale Übung: `ammoniak-form`. Kapitel ohne schwierigen Schluss: 1 und 4. Kapitel 3 endet mittel nach schwer.

## Funde: muss vor dem Merge

**1. Die erste Wiederholung wiederholt nichts, und „Metall oder Nichtmetall?“ wird überall verlangt.**
Datei: `src/gitter/brauchst-du.yaml`. Beleg: Die Seite zeigt nur „Kannst du das schon?“, zwei Ich-kann-Sätze und zwei
Aufgaben. Die drei anderen `brauchst-du` haben einen Absatz Stoff. Danach verlangen `salze-erkennen`, `metall-leitet`,
`wer-teilt`, `formel-ordnen`, `ionenstoffe-zaehlen` und `salz-schwer-loeslich`, Kalium, Calcium, Magnesium, Zink, Zinn und
Eisen als Metalle und Iod, Fluor, Schwefel und Phosphor als Nichtmetalle zu erkennen. Das steht nirgends in der App. Dazu
die erste Aufgabe der App: „Ein Atomkern mit 12 Protonen, darum 10 Elektronen“. „darum“ liest man als „deshalb“; gemeint ist
„um ihn herum“ (englisch richtig: „around it“).
Vorschlag: zwei kurze Absätze wie auf den anderen Wiederholungen (Atom ungeladen, Ion geladen, Molekül aus mehreren Atomen;
Metalle stehen links und in der Mitte des Periodensystems, glänzen und leiten). Am besten mit `PeriodensystemAnzeige`, die
es schon gibt und die Metall und Nichtmetall nennt. „darum“ ersetzen durch „um ihn herum“.

**2. Englisches „Merke“ sagt das Gegenteil.**
Datei: `src/eigenschaften/bindungstypen-vergleichen.yaml`, Block `erklaeren`, „Merke“. Beleg: „Metals only form a metal
lattice. Non-metals only usually form molecules.“ Das heißt: Metalle bilden nichts anderes als Metallgitter. Der Satz davor
sagt, dass Metall mit Nichtmetall Ionen bildet. Auch das Deutsche ist doppeldeutig: „Nur Metall bildet ein Metallgitter.“
Vorschlag: „Metall allein bildet ein Metallgitter. Nichtmetalle unter sich bilden meist Moleküle.“ / „A metal on its own
forms a metal lattice. Non-metals among themselves mostly form molecules.“

**3. Kapitel 1 endet mit einer Division.**
Datei: `src/gitter/metallbindung.yaml`, `rumpf-zahl`. Beleg: 1200 : 3. Davor steht die anspruchsvollere Zuordnung.
Vorschlag: `rumpf-zahl` an die zweite Stelle. Als Schluss eine Aufgabe, die Salz und Metall verbindet und begründen lässt,
zum Beispiel zwei unbekannte feste Stoffe mit je drei Befunden (leitet fest, leitet geschmolzen, Verhalten beim Schlag), zu
denen man die Teilchen-Erklärung wählt; Falle: „leitet geschmolzen“ gilt für beide.

**4. „Räumlicher Bau“: erste Aufgabe trivial, letzte wiederholt, „ableiten“ fehlt.**
Datei: `src/molekuele/raeumliche-struktur-von-molekuelen.yaml`. Beleg: Text: „Bei 3 Bindungen und 1 freien Paar bilden die
Atome eine flache Pyramide“. Aufgabe 1: „In PH₃ trägt das P-Atom drei Bindungen und ein freies Paar. Welche Form hat das
Molekül?“ `form-zuordnen` fragt dann dieselbe Zeile noch einmal, dazu CO₂ aus Aufgabe 3 und Methan und Wasser von der Seite.
Keine Aufgabe geht von der Formel aus. „Bereich“ fällt im Text nebenbei („zählt wie ein Bereich“) und wird erst im Hinweis
von `bereiche-zaehlen` erklärt; dieselbe Aufgabe steht in der Selbsteinschätzung.
Vorschlag: „Bereich“ im Text in einem Satz erklären (eine Bindung, auch eine doppelte, oder ein freies Paar). Den Satz zur
Pyramide aus dem Text nehmen oder Aufgabe 1 auf Ammoniak im Bild umstellen (drehbares Molekül, Form benennen). Den Schluss
neu bauen: neue Moleküle nur mit Formel und Außenelektronen (etwa SiH₄, H₂S, PH₃, CS₂), zuzuordnen ist die Form. Das sind
zwei Schritte und übt „ableiten“. Der überflüssige Halbsatz „Phosphor steht unter Stickstoff“ kann weg.

**5. Kapitel 4 hat keine schwere Übung.**
Datei: `src/eigenschaften/struktur-und-eigenschaften-verbinden.yaml`. Beleg: Alle zehn Übungen des Kapitels sind leicht bis
mittel. Der Schluss `bau-profil` hat drei Zeilen; „weich, leitet fest, schmilzt bei 0 °C“ scheidet sofort aus, „Atomrümpfe
mit Elektronengas“ ist ohne Nachdenken „glänzt, leitet fest“. Das ist mein Urteil, keine verletzte Zählregel.
Vorschlag: Schluss mit mehreren Schritten und Fallen aus dem ganzen Kurs, zum Beispiel vier Stoffe nur über ihren Bau
(Gitter aus Mg²⁺ und O²⁻; kleine Dipol-Moleküle mit O-H-Gruppe; lange unpolare Ketten; Atomrümpfe mit Elektronengas) und je
Stoff ein Profil aus drei Eigenschaften, mit den Fallen „löst sich, leitet aber nicht“ und „Salz, löst sich aber kaum“.
Den Ablenker mit 0 °C ersetzen.

**6. Zuordnungen sagen nicht, welcher Gedanke falsch war.**
Dateien: `beobachtung-teilchen`, `metall-beobachtung`, `formeln-lesen`, `form-zuordnen`, `kraft-zuordnen`,
`beobachtung-grund`, `bau-profil`. Beleg: Wer bei „Salzwasser leitet“ die Fehlvorstellung „Die Ionen entstehen erst durch
das Wasser“ wählt, liest: „Lies dazu noch einmal auf dieser Seite nach. Richtig zugeordnet: 3 von 4.“ Die `explanation`
erscheint erst nach der Lösung und ist allgemein („Was du am Stoff siehst, erklärst du mit Anordnung und Beweglichkeit der
Teilchen.“). Gerade hier stecken die Fehlvorstellungen als Ablenker, und fünf der sieben stehen am Seitenende.
Vorschlag: Jede dieser Aufgaben bekommt einen eigenen `hint`, der die Prüffrage zu den Ablenkern stellt („Waren die Ionen
schon vor dem Lösen da?“), und eine `explanation`, die jeden Ablenker in einem Halbsatz widerlegt. An der Plattform liegt,
dass `matching` keine Rückmeldung je Ablenker kennt: als Fund für die Vorlage in den PR.

**7. „Partialladung“ steht nur im Titel.**
Datei: `src/molekuele/partialladungen-und-dipole.yaml`. Beleg: Der deutsche Text sagt durchweg „Teilladung“; das Wort des
Titels und des Lernziels wird nie erklärt und steht nicht im Glossar.
Vorschlag: beim ersten Vorkommen „eine kleine **Teilladung** (Fachwort: Partialladung) δ−“.

## Funde: kann später

8. `src/gitter/ionenbindung.yaml`: Reihenfolge. `aluminiumoxid-zahl` (schwer) steht vor `ein-oder-viele` (leicht) und
   `calciumfluorid-zahl` (mittel). Vorschlag: `ein-oder-viele` an Stelle 2, Aluminiumoxid ans Ende.
9. `src/elektronen/ionen-bilden.yaml`: `schwefel-ladung` (ein Schritt) vor `sauerstoff-elektronen` (zwei Schritte) setzen.
10. `src/molekuele/wechselwirkungen-zwischen-teilchen.yaml`: `schwefelwasserstoff-kette` ans Ende, damit das Kapitel mit
    der schwersten Aufgabe schließt. Die richtige Kette braucht die Elektronegativität von Schwefel; sie steht nur im
    Periodensystem der Vorseite. Den Wert in die Aufgabe schreiben (S 2,58; H 2,2).
11. Zahlenfeld und Vorzeichen (`schwefel-ladung`): „2−“ und „2-“, so wie Ladungen auf der Seite stehen (O²⁻), werden
    abgewiesen mit „Schreibe nur die Zahl mit Ziffern, zum Beispiel 12.“ „−2“, „-2“, „+2“ und Komma gehen. Vorschlag:
    im Aufgabentext „Vorzeichen zuerst, zum Beispiel +1“. Die Meldung selbst ist Sache der Vorlage.
12. Versuchsbilder, die sich beim Klick nicht ändern: `ionen-bilden` Schritt 3 („verbrennt mit leuchtend gelber Flamme“,
    Bild wie Schritt 2); `struktur-und-eigenschaften-verbinden`, Versuch zu Stoff X, Schritte 1 bis 5 zeigen dasselbe Bild
    mit Stäben im Glas, während der Satz vom Hammerschlag spricht. Fund für die Komponente `VersuchAnzeige`.
13. `src/elektronen/lewis-formeln.yaml`: Die Zeichenregel steht in vier dichten Sätzen ohne durchgeführtes Beispiel; N₂
    entsteht im Bild aus Punkten, nicht nach der Regel. Vorschlag: die Regel einmal an NH₃ oder CO₂ Schritt für Schritt.
    „Merke“ bringt Neues („starke Dreifachbindung … schwer zu trennen“), das im Text davor nicht steht. Die Beobachtung
    (Chipstüte) fragt keine Vermutung ab.
14. `src/molekuele/partialladungen-und-dipole.yaml`: Der Wasserstrahl wird gezeigt und sofort als Nicht-Beweis erklärt;
    danach heißt es: „Ob Moleküle Ladungen tragen, prüfst du im Modell.“ Ein Modell prüft nichts, und der Seite fehlt damit
    der Befund, den das neue Modell erklärt (Regeln, Abschnitt 3). Vorschlag: als Befund die Siedetemperaturen der Folgeseite
    ankündigen oder einen Befund nehmen, den der Dipol trägt. In `strahl-beweis` beginnen beide falschen Optionen mit
    „Stimmt:“, die richtige ist die längste: an der Form erratbar. Das Periodensystem zeigt 3,44, der Baukasten 3,4.
15. `src/molekuele/wechselwirkungen-zwischen-teilchen.yaml`: Ammoniak (−33 °C) steht in der Tabelle und wird nie erklärt;
    Dipol-Dipol-Kräfte und „Van-der-Waals wächst mit der Größe“ werden erklärt, aber nicht geübt. `kraft-zuordnen` verlangt
    „mehrere Brücken“, die Seite zeigt eine. Vorschlag: eine Zeile der letzten Aufgabe auf Ammoniak umstellen.
16. `src/gitter/metallbindung.yaml`, `metall-leitet`: Dass flüssiges Metall leitet, steht nicht auf der Seite. Wer es
    weglässt, liest nur den allgemeinen Satz „Vielleicht ist eine Wahl falsch, vielleicht fehlt eine.“ Vorschlag: ein Satz
    im Text („auch in der Schmelze bleiben die Elektronen frei“).
17. `src/gitter/ionengitter.yaml`: Das Issue nennt einen Versuch zur Salzschmelze; die Seite hat dazu nur einen Satz. Die
    sechs Nachbarn werden gezeigt und nie gefragt.
18. `src/eigenschaften/struktur-und-eigenschaften-verbinden.yaml`: „leitet nur beweglich“ / „conducts only when mobile“ ist
    unklar; besser „leitet nur geschmolzen oder gelöst“. Die Fehlvorstellung dieser Seite laut `app-content` (Teilchen
    haben die Eigenschaften des Stoffs) kommt nur auf der Wiederholung vor. Stoff X ist Kaliumchlorid und aus
    `kaliumchlorid-leitet` bekannt.
19. Englisch, sonst vollständig und richtig: „non-metal“ und „nonmetal“ wechseln zwischen den Kapiteln; „6 volts
    alternating current“ für Wechselspannung (`ionengitter`); „Alex rubs a balloon on their hair“ (laut `app-content` kein
    Pronomen); „after setting“ für Erstarren (`schmelz-kette`); `ionengitter` hat englisch den Zusatz „And the experiment?“,
    deutsch nicht.
20. Selbsteinschätzung: Auswahl passt; im Lauf für Kapitel 3 war jede Aufgabe ohne Seite lesbar und das Bild kam mit. `partialladungen` und
    `wechselwirkungen` werden nur mit Auswahlaufgaben abgefragt; `bereiche-zaehlen` nutzt dort das unerklärte „Bereiche“.
21. `PeriodensystemAnzeige` bei 360 px: Unter der Tafel steht eine Liste aller 50 Werte, die Aufgabe dazu liegt viele
    Bildschirme tiefer. Der Dev-Server warnt: „PeriodensystemAnzeige gets no elemente.hauptgruppe … the build cuts it“; die
    Anzeige nennt die Hauptgruppe trotzdem. Beides für den PR unter Werkzeug.

## Was gut ist und bleiben soll

- Jede Lernseite: Ziel im ersten Satz, Versuch oder Beobachtung vor dem Modell, fast immer mit „Rate“, Merke mit Grund,
  Ausblick als Frage. Stoff, Teilchen und Formel sind an jedem Bild markiert.
- Rückmeldungen bei Auswahl- und Zahlaufgaben nennen den Denkfehler und eine Prüffrage, nie das Ergebnis.
- Die Fehlvorstellungen aus `app-content` sind auf zehn von elf Seiten Ablenker.
- Keine Klassenstufe, Schreibweisen nach den Regeln (Iod, Schmelztemperatur, Wasser-Molekül, Ausgangsstoffe).

## Nicht geprüft

- Fachliche Richtigkeit der Stoffwerte, Gefahrenhinweise und Bildrechte: Aufgabe der Fachprüfung. Keine Quelle geöffnet,
  `gestis-api.dguv.de` nicht berührt.
- Übungen auf Englisch nur gelesen, nicht gelöst. Englische Rückmeldungen nur stichprobenweise in der Quelle.
- 1280 px und die schrittweise Ansicht: nur Text, keine Bilder angesehen. Kein Lauf ohne JavaScript, kein Screenreader.
- Glossar, Medienübersicht und Tutor-Seiten nicht geöffnet.
- Selbsteinschätzung: ein Lauf für Kapitel 3 bis zur Auswertung; die übrigen nur in `chapter.yaml` gelesen.
- `wasserstoffperoxid-zeichnen`: Aufgabe und Abhakliste gelesen, den Ablauf mit Foto nicht bedient.
- Drehen der Moleküle per Ziehen und Pfeiltasten nicht ausprobiert, nur „Freie Paare zeigen“.

## Nachprüfung

Stand: Branch `work`, Commit 3bb6b9d, 2026-12-23. Geprüft sind nur die sieben Funde „muss vor dem Merge“ gegen
`.vibe/lernpruefung-behoben.md`. Dev-Server auf eigenem Port, Chromium über Playwright, 360 px, Deutsch und Englisch.
Jede betroffene Aufgabe in beiden Sprachen einmal falsch und einmal richtig gelöst, Rückmeldungen mitgelesen; die
Selbsteinschätzungen der Kapitel 1 und 3 in beiden Sprachen bis zur Auswertung durchlaufen. Keine Seitenfehler in der
Konsole, kein waagrechtes Scrollen, `lernapps check`: 23 Regeln, keine Funde. Nichts am Code geändert.

| Fund | Urteil | Beleg im Browser |
|---|---|---|
| 1 Wiederholung, Metall oder Nichtmetall | **behoben** | Zwei Absätze (Atom, Ion, Molekül; Metall oder Nichtmetall) und das Periodensystem stehen vor den Aufgaben, de und en. Tippen auf Sn, I, Si nennt „Metall“, „Nichtmetall“, „Halbmetall“. Alle später verlangten Elemente stehen in der Tafel oder im Text (Eisen, Kupfer, Zink). Option heißt „um ihn herum 10 Elektronen“. |
| 2 Englisches „Merke“ | **behoben** | „Metall allein bildet ein Metallgitter. Nichtmetalle unter sich bilden meist Moleküle.“ / „A metal on its own forms a metal lattice. Non-metals among themselves mostly form molecules.“ |
| 3 Schluss von Kapitel 1 | **behoben** | `rumpf-zahl` steht an zweiter Stelle. Neuer Schluss `zwei-unbekannte`: vier etwa gleich lange Erklärungen, jede falsche bekommt eine eigene Prüffrage, die Falle „beide leiten geschmolzen, also beide Ionen“ ist dabei. Die Selbsteinschätzung fragt sie statt `rumpf-zahl`. |
| 4 Räumlicher Bau | **behoben** | „Bereich“ ist im Text erklärt, der Satz zur Pyramide und der Halbsatz zu Phosphor sind weg; `ammoniak-form` ist nicht mehr abzulesen. `form-zuordnen` geht von Formel und Außenelektronen aus (SiH₄, NF₃, SCl₂, CS₂) und übt „ableiten“; alle vier Lösungen nachgerechnet, sie stimmen. Die Selbsteinschätzung zeigt die Aufgabe vollständig. |
| 5 Schwerer Schluss in Kapitel 4 | **teilweise** | `bau-profil` hat jetzt vier Bauweisen, vier Profile und zwei Fallen und verlangt mehrere Schritte. Aber ein Ablenker ist fachlich richtig, siehe neuer Fehler N1. |
| 6 Rückmeldung der Zuordnungen | **behoben** (soweit die Vorlage es zulässt) | Alle sieben Zuordnungen zeigen bei einem Fehler eine eigene Prüffrage statt „Lies dazu noch einmal …“, de und en, und nach der Lösung eine Erklärung, die die Ablenker widerlegt. Weiter offen und Sache der Vorlage: Die Prüffrage ist für jeden Fehler dieselbe, eine Rückmeldung je Ablenker gibt es nicht. |
| 7 „Partialladung“ | **behoben** | Text: „eine kleine Teilladung (Fachwort: Partialladung) δ−“; Eintrag „Partialladung“ auf der Seite und im Glossar. Englisch heißt es durchweg „partial charge“, Eintrag im Glossar vorhanden. |

### Neue Fehler durch die Behebungen

**N1 (muss vor dem Merge). `bau-profil`: Der Ablenker „schmilzt heiß, leitet fest“ stimmt für das Metall.**
Datei: `src/eigenschaften/struktur-und-eigenschaften-verbinden.yaml`. Beleg: Wer zu „Atomrümpfe in einem Elektronengas“
„schmilzt heiß, leitet fest“ / „melts hot, conducts solid“ wählt und die anderen drei richtig, liest „Leider nicht
richtig … Richtig zugeordnet: 3 von 4.“ Die Aussage trifft auf Eisen oder Kupfer zu (die Seite davor nennt selbst
1085 °C für Kupfer), und die Zuordnung ist in sich stimmig, weil das Profil „leitet fest, lässt sich walzen“ dann
einfach übrig bleibt. Weder Prüffrage noch Erklärung sagen, warum das falsch sein soll. Die alte Fassung hatte hier
„schmilzt sehr heiß, leitet fest, spröde“, das zu keinem Bau passte.
Vorschlag: Ablenker wieder widersprüchlich machen, zum Beispiel „leitet fest, zerspringt“ / „conducts solid,
shatters“; dazu passt der letzte Satz der Erklärung schon.

**N2 (kann später). Die flache Pyramide wird nicht mehr gezeigt.** `raeumliche-struktur-von-molekuelen`: Text und
Bilder zeigen nur Methan und Wasser. Die Form für drei Bindungen und ein freies Paar steht erstmals in den Optionen
von `ammoniak-form` und in `form-zuordnen`. Als Ableitung vertretbar, weil die Option die Form beschreibt („Das P sitzt
über den drei H-Atomen“). Besser wäre ein drehbares Ammoniak-Molekül nach der ersten Aufgabe.

**N3 (für die Fachprüfung).** Das neue Periodensystem auf `gitter/brauchst-du` zeigt Bismut, Polonium, Astat und Selen
als „Halbmetall“ (Feld `art` in `src/data/elemente.yaml`, bisher in keiner Sicht zu sehen). Bismut und Polonium gelten
üblich als Metalle, Selen meist als Nichtmetall. Der Text sagt „Metalle stehen links und in der Mitte“; Al, Sn und Pb
stehen in der Tafel rechts davon als Metalle. Kein Widerspruch in den Aufgaben, die nur eindeutige Elemente fragen.

**N4 (Vorlage, klein).** Bei 360 px schneidet das geschlossene Auswahlfeld in `bau-profil` den längsten Eintrag ab
(„flüssig, mischbar, leitet kaun“). Das trifft die älteren Zuordnungen mit langen Sätzen ebenso und ist nicht neu.

Nicht nachgeprüft: die miterledigten Funde aus „kann später“ (8 bis 20), 1280 px, Lauf ohne JavaScript, die neu
kopierte Komponente C-02 und die fachliche Richtigkeit von Magnesiumoxid „kaum löslich“ (Quelle nicht geöffnet).

### Nachprüfung von N1 (Commit 96ea862)

Nur `bau-profil`, Browser, 360 px, Deutsch und Englisch. Je Sprache alle 24 Kombinationen geprüft (jede der vier
Bauweisen mit jedem der sechs Profile, die anderen drei richtig).

- **N1 behoben.** Der Ablenker heißt jetzt „leitet fest, zerspringt“ / „conducts solid, shatters“; das Profil zum
  Ionengitter heißt „schmilzt heiß, spröde, kaum löslich“ / „melts hot, brittle, barely dissolves“. Die App nimmt je
  Bauweise genau ein Profil an, und keine der 20 abgewiesenen Kombinationen trifft fachlich zu: Jedes falsche Profil
  enthält für die Bauweise mindestens eine falsche Angabe. Die Erklärung („… ein solches Metall zerspringt nicht“)
  widerlegt den neuen Ablenker. Damit ist Fund 5 **behoben**.
- Keine neuen Fehler. Keine Seitenfehler, kein waagrechtes Scrollen, de und en gleich.
- Zu N4 (Vorlage, klein): Das geschlossene Auswahlfeld zeigt vom längeren Profil bei 360 px nur „schmilzt heiß,
  spröde, kaum“; in der offenen Liste steht es ganz.

### Nachprüfung der Abnahme (Commit 9edee96)

Geprüft sind nur die Stellen aus `.vibe/pruefung/abnahme.md`. Browser, 360 px, Deutsch und Englisch. Jede neue oder
geänderte Aufgabe in beiden Sprachen mit jeder falschen Auswahl (bei Mehrfachwahl: zu wenig, eine falsche dazu, alle)
und einmal richtig gelöst; beide Versuche (Stoff X, Natrium und Chlor) Schritt für Schritt durchgeklickt; die offene
Aufgabe bis zur Abhakliste bedient. Keine Seitenfehler, kein waagrechtes Scrollen, `lernapps check` ohne Funde.

**Muss vor dem Merge: nichts.** Kein fachlicher Fehler, keine mehrdeutige Aufgabe, keine falsch gewertete Antwort.

| Aufgabe | fachlich | eindeutig | verrät nichts | Stufe, Anmerkung |
|---|---|---|---|---|
| `ein-oder-viele` (K1) | ja | ja | **knapp** | leicht. Die richtige Option „Kochsalz schmilzt erst bei 801 °C.“ steht wörtlich im ersten Satz der Seite, samt Deutung („halten also sehr fest zusammen“). Siehe A1. |
| `bruch-kette` (K1) | ja | ja | knapp | leicht bis mittel. Neu ist nur die Ebene; die Kette selbst steht im „Merke“. Als Aufgabe in der Mitte vertretbar. |
| `blech-kette` (K1) | ja | ja | ja | mittel. Gedankenversuch, nicht abzulesen; jede falsche Wahl bekommt eine Prüffrage. In der Selbsteinschätzung ohne Seite lesbar. |
| `zwei-unbekannte` (K1, Schluss) | ja | ja | ja | schwer, unverändert. |
| `natrium-ion` (K2, jetzt Mg²⁺) | ja | ja | ja | mittel. 12 − 2 = 10 Elektronen, 12 Protonen, volle Schale darunter. |
| `ameisensaeure-zeichnen` (K2, Schluss) | ja | ja | ja | schwer. 18 Außenelektronen, 9 Striche, H−C(=O)−O−H nachgerechnet. Die Doppelbindung nennt erst die Abhakliste nach der Antwort. |
| `welche-dipole` (K3, CCl₄ statt CO₂) | ja | ja | ja | schwer. C–Cl ist polar (2,55 gegen 3,16), der Tetraeder hebt es auf; CO₂ bleibt das Beispiel im Text. |
| `sieden-was-trennt` (K3) | ja | ja | ja | leicht bis mittel. Der Satz im Text ist weg, das „Merke“ trägt die Antwort nur mittelbar. |
| `gleiche-formel` (K3, Schluss) | ja | ja | ja | schwer. 78 °C und −25 °C stimmen; alle drei Ablenker sind echte Fehlvorstellungen mit eigener Prüffrage. Die Schreibweise CH₃–CH₂–O–H ist nirgends eingeführt, aber lesbar. |
| `schmelz-kette` (K4) | ja | ja | ja | mittel. Das neue „Merke“ nennt die Antwort nicht mehr. |
| Stoff X, Versuch (K4) | ja | – | ja | Vermutung auf Papier, kein „Richtig“ vor dem Befund. Acht Schritte, Frage und Befund getrennt. |
| `vorhersage-x` (K4, jetzt Stoff Y) | ja | ja | ja | mittel. „Geschmolzen leitet er“ zeigt der Versuch mit X nicht, das ist Übertragung. Falle „schmilzt in warmem Wasser“ (Lösen gegen Schmelzen) ist gut. |
| `pulver-plan` (K4, Schluss) | ja | ja | ja | schwer. Nur Wasser und danach Lampe trennt alle drei; nachgeprüft gegen die Befunde der App. Siehe A2. |

Schwerer Schluss je Kapitel: 1 `zwei-unbekannte`, 2 `ameisensaeure-zeichnen`, 3 `gleiche-formel`, 4 `pulver-plan`:
erfüllt.

Kann später:

- **A1.** `ein-oder-viele`: eine Beobachtung nehmen, die nicht im Einstieg der Seite steht, zum Beispiel „Ein
  Salzkristall lässt sich nicht mit den Fingern zerreiben“ oder die Schmelztemperatur eines anderen Salzes.
- **A2.** `pulver-plan`: „stark erhitzen“ ist in der App eindeutig (Kaliumchlorid mit 773 °C bleibt im Versuch über dem
  Brenner fest, also auch Kochsalz mit 801 °C). Ein kräftiger Brenner kann Kochsalz aber schmelzen, dann würden die
  Pläne mit Erhitzen alle drei trennen. Sicherer: „über dem Brenner erhitzen“ / „heat each over the burner“.
- **A3.** Die IDs `natrium-ion` und `vorhersage-x` passen nicht mehr zum Inhalt (Mg²⁺, Stoff Y). Für Lernende
  unsichtbar.
- **A4 (C-02).** Stoff X, Schritt 5: Der Text sagt „Jetzt heizt der Brenner“, die Anzeige darunter „Brenner aus“; erst
  Schritt 6 zeigt „Brenner an“. Englisch ebenso.

Nicht geprüft: Quellen zu den Stoffwerten (nicht geöffnet), 1280 px, der Weg „Auf Papier, dann Foto“ der offenen
Aufgabe, die Selbsteinschätzungen (seit der letzten Nachprüfung nur `blech-kette` und `welche-dipole` inhaltlich neu).
