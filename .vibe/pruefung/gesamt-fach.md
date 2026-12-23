# Fachprüfung Gesamt: Chemie, Sicherheit, Bildrechte (2026-12-23, Commit fe0285f)

Geprüft: alle Seiten in `src/` (de, en), Baukasten-Geometrie, die fünf eigenen SVG, Quellen. `lernapps check`: ok, 23 Regeln.
Kein Code geändert.

## P1 · Sicherheit

1. **Chlor: Totenkopf (GHS06) fehlt, „giftig“ steht unter dem falschen Zeichen.**
   `src/elektronen/ionen-bilden.yaml` Z. 36 und 49: `ghs03` mit „Chlor: brandfördernd und giftig“. GHS03 heißt nur
   brandfördernd. Das im Dateikopf zitierte Air-Liquide-SDB (P1722, Stand 2023-05-26, geöffnet) nennt H330 „Lebensgefahr
   bei Einatmen“ und GHS03, GHS04, **GHS06**, GHS09. ECHA harmonisiert (über PubChem geprüft): H331, ebenfalls GHS06.
   Behebung: `ghs06` in `VersuchZeichen.ts` ergänzen (Kopie aus chemie-stoffe: dort zuerst, an den Orchestrator melden),
   dann `sicherheit: [..., ghs02, ghs05, ghs03, ghs06]` mit „Chlor: brandfördernd“ und „Chlor: Lebensgefahr beim
   Einatmen“. Bis dahin Gefahr im Satz nennen („Chlor einzuatmen ist lebensgefährlich“, statt nur „sehr giftig“) und das
   fehlende Zeichen im PR nennen. GHS04 und GHS09 ergänzen oder als weggelassen nennen.

## P2 · Fachliche Fehler und Verkürzungen

2. **„Nur Nichtmetalle bilden Moleküle“ ist als Regel falsch.**
   `eigenschaften/bindungstypen-vergleichen.yaml` Z. 283–289 und 323–325. Gegenbeispiele: Diamant und Quarz (nur
   Nichtmetalle, aber Gitter statt Moleküle; „Chemische Bindung“, Wikipedia, nennt Diamant als Ausnahme), Ammoniumsalze
   (nur Nichtmetalle, Ionen). Behebung: „Nur Nichtmetalle bilden **meist** Moleküle / Non-metals only **usually** form
   molecules“, auch in der Erklärung der Übung.
3. **Braunwerden des Zuckers bleibt unerklärt und widerspricht dem Merksatz.**
   `bindungstypen-vergleichen.yaml` Z. 76–81, 476–491; `struktur-und-eigenschaften-verbinden.yaml` Z. 48, 108–113.
   Wikipedia „Saccharose“: 185–186 °C unter Zersetzung ab ca. 160 °C; die braune Schmelze entsteht durch Teilzersetzung,
   also brechen Bindungen **im** Molekül. Behebung: ein Satz („Braun wird Zucker, weil dabei auch einige Moleküle
   zerfallen. / Sugar turns brown because some molecules break up as well.“) und im Steckbrief „185 (zersetzt sich)“.
4. **„Von schwach nach stark“ gilt nur bei ähnlich großen Molekülen.**
   `molekuele/wechselwirkungen-zwischen-teilchen.yaml` Z. 82–86 (de), 91–95 (en). Die App selbst zeigt Stearinsäure (69 °C)
   über Wasser (0 °C): Bei großen Molekülen wiegen Van-der-Waals-Kräfte viel. Behebung: „Bei ähnlich großen Molekülen von
   schwach nach stark; Van-der-Waals-Kräfte wachsen mit der Größe.“ (de und en). Dazu passend
   `struktur-…` Z. 154: „Größere Moleküle ziehen sich sogar stärker an“.

## P3 · Genauigkeit, Quellen, Lizenzen

5. `gitter/ionengitter.yaml` Z. 176/181: Bei 6 V **Wechsel**spannung wandern die Ionen nicht zu den Stäben, sie pendeln.
   Behebung: „die Ionen sind frei beweglich / the ions can move freely“. Ebenso ist der Ablenker „wandern zum Pluspol“
   (`metallbindung.yaml` Z. 306) bei Wechselspannung schief.
6. **Zweitquellen Kapitel 4 nur teilweise.** „Chemische Bindung“ belegt: Ionen spröde/hoch schmelzend, Metalle
   duktil/leitend, Molekülstoffe oft niedrig schmelzend. „Löslichkeit“ belegt nur den Begriff. Nicht belegt dort: warum
   Wasser Salz und Zucker löst, Stearinsäure nicht. Zucker leitet nicht: steht in Wikibooks „Ionen, Salze“ (geöffnet),
   das auf den Kapitel-4-Seiten nicht verlinkt ist. Behebung: Wikibooks und Serlo „Intermolekulare Kräfte“ dort verlinken.
7. `elektronenpaarbindung.yaml` Z. 183: „CC BY-SA“ ohne Version, sonst „CC BY-SA 4.0“. „4.0“ ergänzen (Seite geöffnet:
   4.0 stimmt).
8. `app.yaml` Z. 48: Titel unvollständig, richtig „… Polar Liquid Streams: A Misunderstood Demonstration“ (Crossref).
   Der DOI antwortet Werkzeugen mit 403 (nicht frei); die Aussage der Seite deckt das Abstract (OpenAlex): Ablenkung durch
   geladene Tropfen, nicht durch Kraft auf Dipole.
9. `README.md` nennt nur MIT. Ergänzen: eigene Zeichnungen CC0-1.0, Sicherheitszeichen Wikimedia Commons (gemeinfrei),
   Herkunft `elemente.yaml`.

## P4 · Klein

- `ionengitter.yaml` Übung `kaliumchlorid-leitet`: „Zuckerlösung“ ist keine Kaliumchlorid-Probe. Frage: „In welchen
  dieser Proben …“ ohne Bezug nur auf KCl, oder Zusatz „zum Vergleich“.
- `struktur-…` Tabelle: „Stearic“ als Stoffname ist kein Englisch; „Stearic acid“.
- Hammer auf Salzkristall/Kandis (`ionengitter.yaml` Z. 83, `bindungstypen…` Z. 24): Splitter. „mit Schutzbrille“ ergänzen.

## Stimmt (geprüft)

- de/en: keine inhaltlichen Abweichungen (nur kleine Zusätze im Englischen).
- Stoffwerte an Wikipedia: NaCl 801, KCl 773, Cu 1084,6, Ni 1455 (unbenannter Stoff), Stearinsäure 69, Saccharose
  185–186, CH4 −162, NH3 −33, H2S −60; EN-Werte und Differenzen (0,84; 0,35).
- Winkel: 109,5°, Wasser ca. 104°, NH3 107° (VSEPR-Modell); Koordinaten im Code passen. δ+/δ−-Logik, H-Brücken-Bild.
- Übungsbilder (Schichtverschiebung A–D, CO2 A–D, Brücken A–D) passen zu den Lösungen.
- Natrium H260, H314 (ECHA über PubChem); Chlor wie oben. Versuch Na + Cl2 ohne Mengen und Anleitung.
- `gestis-api.dguv.de` und fremde Token nicht benutzt.

## Unbelegt geblieben (im PR „ungeprüft“ nennen)

- Versuchsbeobachtungen: Salz schmilzt nicht im Reagenzglas über dem Brenner (801 °C liegt nah an dem, was Brenner und
  Glas schaffen: am ehesten am Gerät prüfen), Kupfer wird dunkel, Lampe bei 6 V in Salzlösung, Hammer auf Salz, Kandis,
  Kupfer, Münztropfen, Ballonmodell, Wasserstrahl am Hahn (nur Literatur, nicht ausprobiert).
- RiSU nicht geöffnet. SDB Natrium (bl.physik.uni-muenchen.de) von hier nicht erreichbar.
- Lizenz der Sicherheitszeichen: nur GHS07 auf Commons bestätigt (gemeinfrei), M004, M009, GHS02/03/05 nicht (429).
- Magnesiumoxid „kaum löslich“: Quelle nicht geöffnet (429). Chips unter Stickstoff: ohne Quelle.
- Ob Seitentexte Sätze aus den CC-BY-SA-Quellen übernehmen, wurde nicht systematisch verglichen.
