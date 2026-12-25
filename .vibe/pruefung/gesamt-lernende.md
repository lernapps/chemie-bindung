# Lernenden-Check, ganze App (Klasse 9), DE + EN

Geprüft am Stand `fe0285f`: alle 15 Seiten bei 360 und 1280 px, Komponenten durchgeklickt, Aufgaben teils richtig und
falsch beantwortet, Rückmeldungen aller Optionen gelesen, Tastatur stichprobenweise. Kein seitlicher Überlauf,
Komponenten reagieren sichtbar, Feedback verrät beim ersten Fehlversuch keine Lösung.

## P1: vor dem Veröffentlichen

1. **Desktop: Schlusstext steht schon unter Schritt 1** (Stepper „Das beobachtest du“; so auch unter Übung). Auf
   „Struktur und Eigenschaften“ stehen dort alle drei Antworten der App, auf „Partialladungen“ δ−/δ+ vor der Erklärung.
   → Den letzten `text`-Block jeder Seite in den Abschnitt `uebung` legen.
2. **Wiederholungsseiten Kap. 2–4 zeigen rohe IDs** („chemie/reaktionen-mit-atommodell-vorhersagen“,
   „chemie/eigenschaften-im-periodensystem“, „chemie/stoffeigenschaften-beschreiben“), DE und EN. → `recapTitles` wie
   in `gitter/brauchst-du.yaml`.
3. **Zwischenmolekulare WW: Tabellenüberschrift zeigt „\*\*Stoff:\*\*“** wörtlich (DE, yaml Z. 34). → Sternchen weg.
4. **Stoff X: Versuch verrät die Vorhersage.** Unter `vorhersage-x` steht sofort „Schritt 1 von 4: … Er zerspringt.“
   → Schritt 1 als Frage („Alex schlägt darauf. Was passiert?“), Ergebnis erst im nächsten Schritt.

## P2: stört das Lernen

5. **„Rate zuerst“, Ergebnis steht direkt darunter:** Ballonbild (räumlicher Bau) und Wasserstrahlbild (Partialladungen)
   samt Unterschrift. → Ergebnis in `VersuchAnzeige`-Schritte oder ein Aufklappfeld; Unterschrift neutral.
6. **„Dreiseitige Pyramide“ wird nie erklärt** (`form-zuordnen`); `ammoniak-form` sagt „flache Pyramide“, und der Text
   nennt das Tetraeder „Pyramide aus vier Dreiecken“ (also auch dreiseitig). → Auf der Seite einen Satz: „3 Bindungen,
   1 freies Paar: flache Pyramide mit dreieckigem Boden“; überall denselben Namen.
7. **Partialladungen: „Tippe zweimal weiter“** (EN „Step on twice“): einen Knopf „weiter“ gibt es nicht. → „Tippe auf
   *Elektronegativität*, dann auf *Teilladungen*.“
8. **Antwort steht wörtlich auf der Seite:** `strahl-beweis` (Absatz „Vorsicht mit der Deutung“), `schmelz-kette`
   (Merke: „reicht dafür oft wenig Wärme“; die falschen Ketten sind zudem leicht auszuschließen). → Neuer Fall, z. B.
   Strahl aus Öl bzw. geladene Seifenblase; Schmelzfrage mit unbekanntem Stoffpaar.
9. **Steckbrief-Tabelle „Stearin“, EN „Stearic“** (kein Wort). → „Stearinsäure“ / „Stearic acid“ ausschreiben, den
   Satz „… steht für …“ streichen.
10. **360 px, Periodensystem:** „die Zahl ist die Elektronegativität“, in den Feldern steht aber keine Zahl; darunter
    eine sehr lange Liste aller Elemente. → Satz: „Tippe auf ein Element, darunter steht die Zahl“.
11. **H₂O₂ (offene Aufgabe): „Prüfe dann mit den Punkten“**, zu H₂O₂ gibt es keine Punkte. → „Zähle danach an jedem
    Atom die Elektronen.“

## P3: Feinschliff

12. Triviale Aufgaben: `bereiche-zaehlen` (2 + 2 steht in der Frage), `teilchenarten` (einziges Ladungszeichen),
    `formeln-lesen` (Zahl der Einfachbindungen = Zahl der H). Bei `schwefelwasserstoff-kette` ist die richtige Kette
    deutlich die längste. → Falsche Ketten gleich lang; in `bereiche-zaehlen` nur Außenelektronen vorgeben.
13. `unterschied-nh`: „0,8“ bekommt „Ziehe den kleineren Wert vom größeren ab“. → `mistakes`-Eintrag 0.8 (Rundung);
    „zwei Nachkommastellen“.
14. Vergleichstabelle (DE): Zeile „flüssig“ ist unklar. → „Strom flüssig“.
15. Vor der Erklärung benutzt: „Elektronenhülle … Schale“ (Ionengitter, Kap. 1); „O-H-Gruppen“ (Kap. 4, „Gruppe“ war
    bisher die Spalte im Periodensystem); „Van-der-Waals-Kräfte“ ohne Ursache. → Je ein Halbsatz oder streichen.
