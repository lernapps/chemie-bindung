// One block of props per component and view, German and English: the preview, and the model for the pages' YAML.
const t = (de, en) => ({ de, en });
const teilchen = t("Teilchen", "Particles");
const formel = t("Formel", "Formula");
const zurueck = t("Zurücksetzen", "Reset");
const b = (komponente, ansicht, marke, bild, saetze, knoepfe, mehr = {}) => ({
  komponente,
  props: { ansicht, marke, bild, saetze, knoepfe, zurueck, ...mehr },
});
const drehen = [
  t("Nach links drehen", "Turn left"),
  t("Nach rechts drehen", "Turn right"),
  t("Nach oben kippen", "Tip up"),
  t("Nach unten kippen", "Tip down"),
];
const I = "IonengitterAnzeige";
const M = "MetallgitterAnzeige";
const K = "MolekuelAnzeige";

export const BLOECKE = [
  b(
    I,
    "anziehung",
    teilchen,
    t("Vier Ionen: oben Na⁺ und Cl⁻, unten zwei Na⁺.", "Four ions: Na⁺ and Cl⁻ above, two Na⁺ below."),
    [
      t(
        "Oben zwei verschiedene Ladungen, unten zwei gleiche. Was passiert?",
        "Two different charges above, two equal ones below. What happens?",
      ),
      t(
        "Verschiedene Ladungen ziehen sich an. Gleiche Ladungen stoßen sich ab.",
        "Opposite charges attract. Equal charges repel.",
      ),
    ],
    [t("Loslassen", "Let go")],
  ),
  b(
    I,
    "gitter",
    teilchen,
    t(
      "Natrium-Ionen und Chlorid-Ionen, erst durcheinander, dann im Gitter.",
      "Sodium ions and chloride ions, first mixed up, then in a lattice.",
    ),
    [
      t("Zehn Natrium-Ionen (+) und zehn Chlorid-Ionen (−).", "Ten sodium ions (+) and ten chloride ions (−)."),
      t(
        "Jedes Ion hat nur Nachbarn mit der anderen Ladung: ein Ionengitter.",
        "Each ion has only neighbours of the other charge: an ionic lattice.",
      ),
      t(
        "Vier Nachbarn sah man, je einer liegt davor und dahinter: Ein Na⁺ hat sechs Cl⁻ als Nachbarn.",
        "You saw four neighbours; one more lies in front and one behind: an Na⁺ has six Cl⁻ neighbours.",
      ),
    ],
    [t("Ordnen", "Order them"), t("Weiterdenken in 3D", "Think in 3D")],
  ),
  b(
    I,
    "schlag",
    teilchen,
    t(
      "Ein Hammer trifft die oberen Schichten eines Ionengitters.",
      "A hammer hits the upper layers of an ionic lattice.",
    ),
    [
      t(
        "Ein Ionengitter. Gleich trifft der Hammer die oberen Schichten.",
        "An ionic lattice. The hammer is about to hit the upper layers.",
      ),
      t(
        "Die oberen Schichten sind verschoben. Gleiche Ladungen liegen sich gegenüber, die gelben Pfeile zeigen ihre Abstoßung.",
        "The upper layers have shifted. Equal charges face each other; the yellow arrows show their repulsion.",
      ),
      t("Gleiche Ladungen stoßen sich ab: Der Kristall bricht.", "Equal charges repel: the crystal breaks."),
    ],
    [t("Zuschlagen", "Strike"), t("Und dann?", "And then?")],
  ),
  b(
    I,
    "uebergabe",
    teilchen,
    t(
      "Ein Natrium-Atom und ein Chlor-Atom mit ihren Außenelektronen.",
      "A sodium atom and a chlorine atom with their outer electrons.",
    ),
    [
      t("Natrium hat ein Außenelektron, Chlor hat sieben.", "Sodium has one outer electron, chlorine has seven."),
      t(
        "Das Elektron ist gewandert. Na⁺ ist positiv, Cl⁻ ist negativ.",
        "The electron has moved. Na⁺ is positive, Cl⁻ is negative.",
      ),
      t("Die beiden Ionen ziehen sich an.", "The two ions attract each other."),
    ],
    [t("Elektron abgeben", "Pass the electron"), t("Anziehen", "Attract")],
  ),
  b(
    M,
    "gitter",
    teilchen,
    t(
      "Metallatome geben ihre Außenelektronen in ein Elektronengas.",
      "Metal atoms release their outer electrons into an electron gas.",
    ),
    [
      t("Metallatome mit je einem Außenelektron.", "Metal atoms with one outer electron each."),
      t(
        "Die Elektronen (−) bewegen sich frei zwischen den Atomrümpfen (+): das Elektronengas. Es hält sie zusammen.",
        "The electrons (−) move freely between the atom cores (+): the electron gas. It holds them together.",
      ),
    ],
    [t("Elektronen lösen", "Release the electrons")],
  ),
  b(
    M,
    "schlag",
    teilchen,
    t(
      "Ein Hammer trifft die oberen Schichten eines Metallgitters.",
      "A hammer hits the upper layers of a metal lattice.",
    ),
    [
      t(
        "Ein Metallgitter. Gleich trifft der Hammer die oberen Schichten.",
        "A metal lattice. The hammer is about to hit the upper layers.",
      ),
      t(
        "Die Schichten sind verschoben. Das Elektronengas ist noch überall: Das Metall hält.",
        "The layers have shifted. The electron gas is still everywhere: the metal holds.",
      ),
    ],
    [t("Zuschlagen", "Strike")],
  ),
  b(
    K,
    "teilen",
    teilchen,
    t("Zwei Chlor-Atome teilen ein Elektronenpaar.", "Two chlorine atoms share a pair of electrons."),
    [
      t(
        "Jedes Chlor-Atom hat sieben Außenelektronen. Eines fehlt jedem.",
        "Each chlorine atom has seven outer electrons. Each is one short.",
      ),
      t(
        "Sie teilen ein Elektronenpaar. Jetzt zählt jedes Atom acht.",
        "They share one pair of electrons. Now each atom counts eight.",
      ),
    ],
    [t("Teilen", "Share")],
    { molekuel: "cl2" },
  ),
  b(
    K,
    "punkte",
    formel,
    t("Wasser-Molekül in der Punktschreibweise.", "Water molecule in dot notation."),
    [
      t("Jeder Punkt ist ein Außenelektron.", "Each dot is one outer electron."),
      t(
        "Der Sauerstoff zählt acht Elektronen, jeder Wasserstoff zwei.",
        "Oxygen counts eight electrons, each hydrogen two.",
      ),
    ],
    [t("Wer zählt was?", "Who counts what?")],
    { molekuel: "h2o" },
  ),
  b(
    K,
    "striche",
    formel,
    t("Aus den Punkten eines Stickstoff-Moleküls werden Striche.", "The dots of a nitrogen molecule become lines."),
    [
      t("Je zwei Punkte bilden ein Elektronenpaar.", "Two dots make one electron pair."),
      t("Ein Strich steht für ein Paar: die Lewis-Formel.", "One line stands for one pair: the Lewis formula."),
    ],
    [t("Striche zeichnen", "Draw lines")],
    { molekuel: "n2" },
  ),
  b(
    K,
    "raum",
    teilchen,
    t("Wasser-Molekül im Raum, drehbar mit den Pfeiltasten.", "Water molecule in space, turn it with the arrow keys."),
    [
      t("Das Wasser-Molekül ist gewinkelt. Dreh es.", "The water molecule is bent. Turn it."),
      t(
        "Zwei freie Elektronenpaare brauchen Platz und drängen die H-Atome zusammen.",
        "Two lone pairs need room and push the H atoms together.",
      ),
    ],
    [t("Freie Paare zeigen", "Show lone pairs")],
    { molekuel: "h2o", drehen },
  ),
  b(
    K,
    "ladung",
    teilchen,
    t(
      "Wasser-Molekül mit Elektronegativität und Teilladungen.",
      "Water molecule with electronegativity and partial charges.",
    ),
    [
      t("Ein Wasser-Molekül.", "A water molecule."),
      t(
        "Sauerstoff zieht Elektronen stärker an als Wasserstoff: größere Zahl, kräftigerer Ring.",
        "Oxygen attracts electrons more strongly than hydrogen: bigger number, stronger ring.",
      ),
      t(
        "Der Sauerstoff ist etwas negativ (δ−), die H-Atome etwas positiv (δ+).",
        "The oxygen is slightly negative (δ−), the H atoms slightly positive (δ+).",
      ),
    ],
    [t("Elektronegativität", "Electronegativity"), t("Teilladungen", "Partial charges")],
    { molekuel: "h2o", dezimal: t(",", ".") },
  ),
  b(
    K,
    "bruecke",
    teilchen,
    t("Zwei Wasser-Moleküle nähern sich.", "Two water molecules come closer."),
    [
      t("Zwei Wasser-Moleküle mit Teilladungen.", "Two water molecules with partial charges."),
      t(
        "Ein δ+ H-Atom zieht ein freies Elektronenpaar des anderen Sauerstoffs an.",
        "A δ+ H atom attracts a lone pair of the other oxygen.",
      ),
    ],
    [t("Annähern", "Bring closer")],
    { molekuel: "h2o", brueckenName: t("Wasserstoffbrücke", "hydrogen bond") },
  ),
];

export const inSprache = (wert, sprache) =>
  Array.isArray(wert)
    ? wert.map((w) => inSprache(w, sprache))
    : wert && typeof wert === "object"
      ? wert[sprache]
      : wert;
