<script setup lang="ts">
// Department molecule of the Bindungsbaukasten. Views: teilen (atoms share pairs), punkte (dot formula, what counts to
// each atom), striche (dots become lines), raum (turnable, free pairs of the central atom), ladung (electronegativity,
// δ+ and δ−), bruecke (hydrogen bond between two water molecules). Display only.
import { computed, ref } from "vue";
import { an, ELEMENTE } from "./Baukasten.ts";
import BaukastenRahmen from "./BaukastenRahmen.vue";
import {
  anzahlSchritte,
  bruecke,
  elektronen,
  enText,
  flach,
  MOLEKUELE,
  raumbild,
  striche,
  teilladungen,
} from "./MolekuelAnzeige.ts";

const props = defineProps<{
  molekuel: "h2" | "cl2" | "hcl" | "o2" | "n2" | "h2o" | "nh3" | "ch4" | "co2";
  ansicht: "teilen" | "punkte" | "striche" | "raum" | "ladung" | "bruecke";
  /** The word of the level mark. */
  marke: string;
  /** The name of the picture for screen readers. */
  bild: string;
  /** One sentence per step (README: how many per view). */
  saetze: string[];
  /** The button to each next step: one less than saetze. */
  knoepfe: string[];
  zurueck: string;
  /** raum: the buttons turn left, turn right, tip up, tip down. */
  drehen?: string[];
  /** ladung: the decimal sign of the language. */
  dezimal?: string;
  /** bruecke: the label of the hydrogen bond. */
  brueckenName?: string;
}>();

const START = { dreh: 35, kipp: -15 };
const schritt = ref(0);
const dreh = ref(START.dreh);
const kipp = ref(START.kipp);

function setze(neu: number): void {
  schritt.value = neu;
  if (neu === 0) {
    dreh.value = START.dreh;
    kipp.value = START.kipp;
  }
}
function drehe(d: number, k: number): void {
  dreh.value += d;
  kipp.value += k;
}
function taste(e: KeyboardEvent): void {
  const richtung: Record<string, [number, number]> = {
    ArrowLeft: [-30, 0],
    ArrowRight: [30, 0],
    ArrowUp: [0, 30],
    ArrowDown: [0, -30],
  };
  const r = richtung[e.key];
  if (!r) return;
  e.preventDefault();
  drehe(...r);
}
let zuletzt: { x: number; y: number } | undefined;
function ziehe(e: PointerEvent): void {
  if (zuletzt && e.buttons > 0) drehe((e.clientX - zuletzt.x) / 2, (zuletzt.y - e.clientY) / 2);
  zuletzt = { x: e.clientX, y: e.clientY };
}

const getrennt = computed(() => props.ansicht === "teilen" && schritt.value === 0);
const atome = computed(() => flach(props.molekuel, getrennt.value));
const punkte = computed(() => elektronen(props.molekuel, getrennt.value));
const linien = computed(() => striche(props.molekuel));
const alsStriche = computed(() => props.ansicht === "striche" && schritt.value > 0);
const raum = computed(() => raumbild(props.molekuel, dreh.value, kipp.value));
// far things first, so near ones cover them
const szene = computed(() =>
  [
    ...raum.value.bindungen.map(([i, j]) => {
      const a = raum.value.atome[i]!;
      const b = raum.value.atome[j]!;
      return { art: "bindung" as const, id: `b${i}-${j}`, z: -100, a, b }; // bonds first: atoms cover their ends
    }),
    ...raum.value.atome.map((a, i) => ({ art: "atom" as const, id: `a${i}`, z: a.z, a, b: a })),
    ...(schritt.value > 0 ? raum.value.wolken : []).map((w, i) => ({
      art: "wolke" as const,
      id: `w${i}`,
      z: w.z,
      a: w,
      b: raum.value.atome[0]!,
    })),
  ].sort((x, y) => x.z - y.z),
);
const ladungen = computed(() => teilladungen(props.molekuel));
// where the number and δ of atom i stand: outside the molecule, seen from the central atom (two atoms: from the
// middle); beside a vertical bond; beside the central atom where a bond goes up
function beschriftung(i: number) {
  const alle = atome.value;
  const a = alle[i]!;
  const zwei = alle.length === 2;
  const m = zwei ? { x: (alle[0]!.x + alle[1]!.x) / 2, y: a.y } : alle[0]!;
  const dx = a.x - m.x;
  const dy = a.y - m.y;
  if (!zwei && i === 0) {
    const obenBesetzt = alle.some((b) => b !== a && Math.abs(b.x - a.x) < 10 && b.y < a.y);
    return obenBesetzt ? { x: a.x + 34, y: a.y - 42 } : { x: a.x, y: a.y - (schritt.value > 1 ? 58 : 44) };
  }
  if (Math.abs(dx) < 10) return { x: a.x + 46, y: a.y - 8 };
  const l = Math.hypot(dx, dy);
  return { x: a.x + (dx / l) * 48, y: a.y + (dy / l) * 48 };
}
// the stronger the electronegativity, the stronger the halo; the number stands beside it
const hof = (symbol: keyof typeof ELEMENTE) => (ELEMENTE[symbol].en - 1.8) / 2;
const wasser = computed(() => bruecke(schritt.value > 0));
const formel = computed(() => props.ansicht === "punkte" || props.ansicht === "striche");
</script>

<template>
  <BaukastenRahmen
    :ebene="formel ? 'formel' : 'teilchen'"
    :marke="marke"
    :saetze="saetze"
    :knoepfe="knoepfe"
    :zurueck="zurueck"
    :schritt="schritt"
    :anzahl="anzahlSchritte(ansicht, molekuel)"
    @schritt="setze"
  >
    <svg
      v-if="ansicht === 'raum'"
      class="molekuel-raum"
      viewBox="0 0 340 230"
      role="img"
      :aria-label="bild"
      tabindex="0"
      @keydown="taste"
      @pointerdown="zuletzt = { x: $event.clientX, y: $event.clientY }"
      @pointermove="ziehe"
      @pointerup="zuletzt = undefined"
    >
      <template v-for="s in szene" :key="s.id">
        <line
          v-if="s.art === 'bindung'"
          :x1="s.a.x"
          :y1="s.a.y"
          :x2="s.b.x"
          :y2="s.b.y"
          stroke="currentColor"
          stroke-width="7"
        />
        <g v-else-if="s.art === 'wolke'">
          <line :x1="s.b.x" :y1="s.b.y" :x2="s.a.x" :y2="s.a.y" stroke="currentColor" stroke-dasharray="3 3" />
          <circle
            :cx="s.a.x"
            :cy="s.a.y"
            r="17"
            fill="#60a5fa"
            fill-opacity="0.35"
            stroke="currentColor"
            stroke-dasharray="4 3"
          />
          <circle :cx="s.a.x - 5" :cy="s.a.y" r="3.5" fill="currentColor" />
          <circle :cx="s.a.x + 5" :cy="s.a.y" r="3.5" fill="currentColor" />
        </g>
        <g v-else>
          <circle
            :cx="s.a.x"
            :cy="s.a.y"
            :r="ELEMENTE[raum.atome[+s.id.slice(1)]!.symbol].r + 4"
            :fill="ELEMENTE[raum.atome[+s.id.slice(1)]!.symbol].farbe"
            stroke="currentColor"
            stroke-width="1.5"
          />
          <text
            :x="s.a.x"
            :y="s.a.y"
            :fill="ELEMENTE[raum.atome[+s.id.slice(1)]!.symbol].schrift"
            text-anchor="middle"
            dominant-baseline="central"
            font-size="16"
            font-weight="700"
          >
            {{ raum.atome[+s.id.slice(1)]!.symbol }}
          </text>
        </g>
      </template>
    </svg>

    <svg v-else-if="ansicht === 'bruecke'" viewBox="0 0 340 230" role="img" :aria-label="bild">
      <line
        v-for="[i, j] in wasser.bindungen"
        :key="`${i}-${j}`"
        :x1="wasser.atome[i]!.x"
        :y1="wasser.atome[i]!.y"
        :x2="wasser.atome[j]!.x"
        :y2="wasser.atome[j]!.y"
        stroke="currentColor"
        stroke-width="4"
      />
      <g v-for="a in wasser.atome" :key="a.id" :style="an(a)">
        <circle :r="ELEMENTE[a.symbol].r" :fill="ELEMENTE[a.symbol].farbe" stroke="currentColor" stroke-width="1.5" />
        <text
          :fill="ELEMENTE[a.symbol].schrift"
          text-anchor="middle"
          dominant-baseline="central"
          font-size="14"
          font-weight="700"
        >
          {{ a.symbol }}
        </text>
        <text fill="currentColor" text-anchor="middle" :y="a.y > 120 ? 32 : -23" font-size="15">{{ a.ladung }}</text>
      </g>
      <circle v-for="(p, i) in wasser.frei" :key="i" :cx="p.x" :cy="p.y" r="3.5" fill="currentColor" />
      <g v-if="schritt > 0">
        <line
          :x1="wasser.von.x"
          :y1="wasser.von.y"
          :x2="wasser.bis.x"
          :y2="wasser.bis.y"
          stroke="currentColor"
          stroke-width="4"
          stroke-dasharray="4 5"
        />
        <path :d="`M${(wasser.von.x + wasser.bis.x) / 2} 112V185`" stroke="currentColor" fill="none" />
        <text :x="(wasser.von.x + wasser.bis.x) / 2" y="205" fill="currentColor" text-anchor="middle" font-size="15">
          {{ brueckenName }}
        </text>
      </g>
    </svg>

    <svg v-else viewBox="0 0 340 230" role="img" :aria-label="bild">
      <template v-if="ansicht === 'ladung'">
        <template v-for="[i, j, ordnung] in MOLEKUELE[molekuel].bindungen" :key="`${i}-${j}`">
          <line
            v-for="o in ordnung"
            :key="o"
            :x1="atome[i]!.x"
            :y1="atome[i]!.y + (o - (ordnung + 1) / 2) * 8"
            :x2="atome[j]!.x"
            :y2="atome[j]!.y + (o - (ordnung + 1) / 2) * 8"
            stroke="currentColor"
            stroke-width="4"
          />
        </template>
      </template>
      <g v-for="(a, i) in atome" :key="i" :style="an(a)">
        <circle
          v-if="ansicht === 'ladung' && schritt > 0"
          :r="ELEMENTE[a.symbol].r + 11"
          fill="#f59e0b"
          :fill-opacity="hof(a.symbol)"
          stroke="#b45309"
        />
        <!-- punkte: what counts to this atom (its free and shared pairs) -->
        <circle
          v-if="ansicht === 'punkte' && schritt > 0"
          :r="a.symbol === 'H' ? 36 : 42"
          fill="none"
          stroke="currentColor"
          stroke-dasharray="5 4"
        />
        <circle :r="ELEMENTE[a.symbol].r" :fill="ELEMENTE[a.symbol].farbe" stroke="currentColor" stroke-width="1.5" />
        <text
          :fill="ELEMENTE[a.symbol].schrift"
          text-anchor="middle"
          dominant-baseline="central"
          font-size="15"
          font-weight="700"
        >
          {{ a.symbol }}
        </text>
      </g>
      <template v-if="ansicht === 'ladung'">
        <g v-for="(a, i) in atome" :key="`t${i}`" :style="an(beschriftung(i))">
          <text v-if="schritt > 0" fill="currentColor" text-anchor="middle" dominant-baseline="central" font-size="16">
            {{ enText(a.symbol, dezimal ?? ".") }}
            <tspan v-if="schritt > 1 && ladungen[i]" x="0" dy="1.2em" font-weight="700">{{ ladungen[i] }}</tspan>
          </text>
        </g>
      </template>
      <template v-else-if="!alsStriche">
        <g v-for="e in punkte" :key="e.id" :style="an(e)">
          <circle r="3.5" fill="currentColor" />
        </g>
      </template>
      <template v-else>
        <line
          v-for="s in linien"
          :key="s.id"
          :x1="s.a.x"
          :y1="s.a.y"
          :x2="s.b.x"
          :y2="s.b.y"
          stroke="currentColor"
          stroke-width="3"
        />
      </template>
    </svg>

    <template v-if="ansicht === 'raum'" #knoepfe>
      <button type="button" :aria-label="drehen?.[0]" :title="drehen?.[0]" @click="drehe(-30, 0)">←</button>
      <button type="button" :aria-label="drehen?.[1]" :title="drehen?.[1]" @click="drehe(30, 0)">→</button>
      <button type="button" :aria-label="drehen?.[2]" :title="drehen?.[2]" @click="drehe(0, 30)">↑</button>
      <button type="button" :aria-label="drehen?.[3]" :title="drehen?.[3]" @click="drehe(0, -30)">↓</button>
    </template>
  </BaukastenRahmen>
</template>

<style scoped>
.molekuel-raum {
  touch-action: pan-y;
  cursor: grab;
}
</style>
