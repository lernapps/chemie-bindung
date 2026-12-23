# Fachabnahme, Nachprüfung der Punkte 4 und 5 (mit N3)

Stand: Branch `work`, Commit bacb991. Geprüft im Browser (Chromium, 360 px breit, Deutsch und Englisch) von einem Agenten,
der nicht mitgebaut hat. Nichts an der App geändert. Stoffwerte an de.wikipedia.org geöffnet. `gestis-api.dguv.de` und
fremde Token nicht benutzt.

## Ergebnis

| Punkt | Urteil |
|---|---|
| 4 `gitter/ionenbindung`: Vermutung wird nicht verraten | erfüllt |
| 5 neue Übung `kraefte-ohne-bruecke` | erfüllt (fachlich richtig, eindeutig, nicht verraten, passt zu Ziel und Stufe) |
| 5 gekürzte Rückmeldungen der Seite | erfüllt bis auf **einen Satz (muss vor dem Merge)** |
| N3 Se, Bi, Po, At | erfüllt, keine Übung auf `gitter/brauchst-du` ist falsch geworden |

## Muss vor dem Merge

1. **`molekuele/wechselwirkungen-zwischen-teilchen`, Übung `kraft-zuordnen`, Erklärung (de und en).**
   „Sieden trennt Moleküle, keine Bindungen.“ / „Boiling parts molecules, not bonds.“ Der gekürzte Satz lässt sich
   als „Sieden zerlegt Moleküle“ lesen, also genau als die Fehlvorstellung, gegen die die Seite arbeitet (im Englischen
   noch eher). Die alte Fassung war eindeutig. Behebung, ein Wort: „Sieden trennt Moleküle **voneinander**, keine
   Bindungen.“ / „Boiling separates molecules **from each other**; it breaks no bonds.“

Sonst nichts, was den Merge aufhält.

## Sollte (hält den Merge nicht auf)

- `bruecke-bild`, Erklärung „Prüfe H und Ziel.“ / „Check the H and the target.“: Nach „Richtig!“ steht nur dieser
  Satz. „Ziel“ kommt auf der Seite sonst nicht vor. Besser: „Prüfe: H an O, N oder F? Am Ziel ein freies Paar?“
- `kraefte-ohne-bruecke`, Erklärung „Prüfe Größe, Dipol und H an O, N oder F.“: eine Anweisung, keine Erklärung. Nach
  der richtigen Lösung zeigt die App die Sätze zu den Optionen nicht, nur diesen. Besser ein Satz mit Inhalt, z. B.
  „Größere Moleküle: stärkere Van-der-Waals-Kräfte. Dipole: zusätzlich Dipol-Dipol-Kräfte.“
- `kraefte-ohne-bruecke`, Aufgabentext: „(Dipol, alle H am C)“ nimmt der Option „zusätzlich Dipol-Dipol-Kräfte“ fast
  die Arbeit ab (der Text darüber sagt „zusätzlich bei Dipolen“). Anspruchsvoller wäre die Formel CH₃–CHO statt des
  Etiketts. Für die Stufe so vertretbar: Ethanal ist den Lernenden neu.
- `schwefelwasserstoff-kette`, Option 4, Rückmeldung „Auch unpolare Moleküle ziehen sich an.“: lässt stehen, dass sich
  Teilladungen in einem gewinkelten Molekül aufheben. War vor der Kürzung auch so. Besser: „Gewinkelt hebt sich
  nichts auf. Und auch unpolare Moleküle ziehen sich an.“
- `gitter/brauchst-du`, Astat angetippt: „Astat (At): Nummer 85, Periode 6, Hauptgruppe VII, unbekannt.“ Was unbekannt
  ist, sagt der Satz nicht. Besser der Text „Art unbekannt“ / „kind unknown“ (auch bei Nh bis Og).

## Was geprüft wurde

### 4 · `gitter/ionenbindung` (de, en)

- Vor dem ersten Tippen: Einleitung, Abschnitt „Das beobachtest du“ und Schritt 1 nennen weder 801 °C noch, dass Salz
  fest bleibt. Im sichtbaren Text steht „801“ nur weit unten in der Übung `ein-oder-viele`, nach dem Versuch.
- Schritt 1 „Was passiert? Rate.“, Schritt 2 Zucker schmilzt, Schritt 3 „Schmilzt es auch? Rate.“: kein Hinweis auf
  die Antwort, auch nicht im vorgelesenen Zusatz („Brenner aus“). Erst Schritt 4 von 4: „Das Salz bleibt fest und
  weiß. Es schmilzt erst bei 801 °C (Schmelztemperatur) …“. Danach ist „Nächster Schritt“ gesperrt.
- Die Sätze der späteren Schritte stehen nicht im sichtbaren oder vorgelesenen Teil der Seite, nur in den Daten des
  Bausteins. Der Ersatztext ohne JavaScript nennt das Ergebnis (dort gibt es keine Schritte): hinnehmbar.
- 360 px: kein Überlauf, alle Knöpfe erreichbar.

### 5 · Übung `kraefte-ohne-bruecke` (de, en)

- Werte (de.wikipedia): Chlor −34,6 °C (gerundet −35), Brom 58,5 °C (59), Propan −42,1 °C, 44,10 g/mol, 0,084 D
  (unpolar), Acetaldehyd 20 °C, 44,1 g/mol, 2,75 D. Stimmt, „gleich schwer“ stimmt.
- Richtig sind genau „Br₂ ist größer: stärkere Van-der-Waals-Kräfte“ und „Bei Ethanal wirken zusätzlich
  Dipol-Dipol-Kräfte“. Die Ablenker sind auch als Tatsachen falsch: Br–Br (193 kJ/mol) ist schwächer als Cl–Cl
  (242 kJ/mol), und Ethanal hat kein H an O, N oder F. Keine zweite Lesart.
- Im Browser: (1 und 4), (2), (1 allein) werden abgelehnt, (1 und 3) angenommen. Die Rückmeldungen zu den falschen
  Optionen sind Fragen („Was trennt sich beim Sieden?“, „Woran hängen seine H?“) und nennen die Lösung nicht.
- Lernziel: Die Übung fragt Van-der-Waals- und Dipol-Dipol-Kräfte als richtige Antworten ab, das hat der Seite
  gefehlt (Abnahme Punkt 3). Sie wendet zwei Sätze des Textes auf vier neue Stoffe an: passend zur Stufe.
- Übrige gekürzte Rückmeldungen (`sieden-was-trennt`, `schwefelwasserstoff-kette`, `gleiche-formel`, Hinweis in
  `kraft-zuordnen`): fachlich richtig und verständlich, bis auf den Satz unter „Muss“.
- 360 px: kein Überlauf, de und en inhaltsgleich.

### N3 · Se, Bi, Po, At (`gitter/brauchst-du`, de und en)

- Angetippt: Selen „Nichtmetall“, Bismut „Metall“, Polonium „Metall“, Astat „unbekannt“. Halbmetall heißen nur noch
  B, Si, Ge, As, Sb, Te. Die Legende zeigt Metall, Nichtmetall, Halbmetall, unbekannt.
- Beleg: de.wikipedia führt Bismut und Polonium in der Serie Metalle. Selen steht dort in der Infobox als Halbmetall,
  im Text „je nach Modifikation Nicht- oder Halbmetall“, in der Liste der Halbmetalle „eher ein Nichtmetall“:
  Nichtmetall ist vertretbar. Astat führt de.wikipedia als Halogen; „unbekannt“ ist vorsichtig, nicht falsch.
- Übungen der Seite: `teilchenarten` (ein Kern mit 12 Protonen und 10 Elektronen) und `metalle` (Calcium, Aluminium,
  Kalium; nicht Schwefel, Chlor) fragen keines der vier Elemente ab und sind im Browser richtig lösbar. Der Text
  „Metalle links und in der Mitte, Nichtmetalle rechts oben“ war schon vorher eine Vereinfachung (Zinn, Blei) und ist
  nicht falscher geworden.
- Die Karte auf `molekuele/partialladungen-und-dipole` nutzt dieselben Daten: Dort steht die Art nur im vorgelesenen
  Text; keine Übung hängt daran. Im Quelltext nennt keine weitere Seite Se, Bi, Po oder At.

## Nicht geprüft

- Ob Salz im Reagenzglas über dem Brenner wirklich fest bleibt (nur Literaturwert 801 °C, kein Versuch).
- Andere Seiten und andere Punkte der Fachabnahme.

## Nachprüfung der Behebung (Commit d42d78a)

Im Browser, 360 px, Deutsch und Englisch, nur die geänderten Stellen. Nichts an der App geändert.

| Stelle | Jetzt | Urteil |
|---|---|---|
| `kraft-zuordnen`, Erklärung (**war „muss vor dem Merge“**) | „Sieden trennt Moleküle voneinander, keine Bindungen. …“ / „Boiling separates molecules from each other; it breaks no bonds. …“ | behoben, eindeutig |
| `bruecke-bild`, Erklärung | „Nötig: H an O, N oder F, gegenüber ein freies Paar.“ / „Needed: H on O, N or F, facing a lone pair.“ | behoben, fachlich richtig |
| `kraefte-ohne-bruecke`, Erklärung | „Größere Moleküle: stärkere Van-der-Waals-Kräfte. Dipole: zusätzlich Dipol-Dipol-Kräfte.“ (en gleich) | behoben, erscheint nach „Richtig!“ |
| `schwefelwasserstoff-kette`, Option 4 | „Gewinkelt hebt sich nichts auf. Auch unpolare Moleküle ziehen sich an.“ / „Bent, nothing cancels. …“ | behoben, richtig (H₂S ist ein schwacher Dipol) |
| Astat auf `gitter/brauchst-du` und `molekuele/partialladungen-und-dipole` | „Astat (At): …, Hauptgruppe VII, Art unbekannt.“ / „kind unknown“; Legende „Art unbekannt“ | behoben |

Alle vier Übungen im Browser gelöst: Die richtigen Antworten werden weiter angenommen, kein Überlauf bei 360 px.
Offen bleibt nur der Vorschlag, bei Ethanal die Formel statt des Etiketts „(Dipol, alle H am C)“ zu zeigen (kein
Fehler). **Muss vor dem Merge: nichts mehr.**
