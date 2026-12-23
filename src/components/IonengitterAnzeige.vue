<script setup lang="ts">
// Department ionic lattice of the Bindungsbaukasten. Views: anziehung (charges attract and repel), gitter (ions order),
// schlag (a blow shifts a layer, the crystal breaks), uebergabe (an outer electron goes from Na to Cl). Display only.
import { computed, ref } from "vue";
import { an, ELEMENTE } from "./Baukasten.ts";
import BaukastenRahmen from "./BaukastenRahmen.vue";
import {
  ebenenNachbarn,
  elektronen,
  gleicheNachbarn,
  HOEHE,
  MITTE,
  raumNachbarn,
  SCHRITTE,
  teile,
} from "./IonengitterAnzeige.ts";

const props = defineProps<{
  ansicht: "anziehung" | "gitter" | "schlag" | "uebergabe";
  /** The word of the level mark. */
  marke: string;
  /** The name of the picture for screen readers. */
  bild: string;
  /** One sentence per step: anziehung 2, the other views 3. */
  saetze: string[];
  /** The button to each next step: one less than saetze. */
  knoepfe: string[];
  zurueck: string;
  /** Only view gitter: the words at the neighbour in front of and behind the picture (last step). */
  davor?: string;
  dahinter?: string;
}>();

const schritt = ref(0);
const ionen = computed(() => teile(props.ansicht, schritt.value));
const punkte = computed(() => (props.ansicht === "uebergabe" ? elektronen(schritt.value) : []));
const gleiche = computed(() => (props.ansicht === "schlag" && schritt.value > 0 ? gleicheNachbarn(schritt.value) : []));
// last step of gitter: one Na⁺, its four neighbours in the picture and one in front and behind; the rest fades
const raum = computed(() => props.ansicht === "gitter" && schritt.value === 2);
const nah = [MITTE, ...ebenenNachbarn().map((t) => t.id)];
const [vorn, hinten] = raumNachbarn();
const mitte = teile("gitter", 1).find((t) => t.id === MITTE)!;
const alleIonen = computed(() => (raum.value ? [hinten, ...ionen.value, vorn] : ionen.value));
const sechs = [...ebenenNachbarn(), vorn, hinten];
const blass = (id: string): number =>
  raum.value && !nah.includes(id) && id !== "davor" && id !== "dahinter" ? 0.2 : 1;
const zeichen = (ladung: number): string => (ladung > 0 ? "+" : ladung < 0 ? "−" : "");
</script>

<template>
  <BaukastenRahmen
    ebene="teilchen"
    :marke="marke"
    :saetze="saetze"
    :knoepfe="knoepfe"
    :zurueck="zurueck"
    :schritt="schritt"
    :anzahl="SCHRITTE[ansicht]"
    @schritt="schritt = $event"
  >
    <svg :viewBox="`0 0 340 ${HOEHE[ansicht]}`" role="img" :aria-label="bild">
      <!-- the hammer: above the upper layers, at the step of the blow beside them -->
      <g
        v-if="ansicht === 'schlag'"
        :style="an(schritt === 0 ? { x: 30, y: 20 } : { x: 63, y: schritt === 1 ? 107 : 82 })"
      >
        <g :transform="schritt === 0 ? 'rotate(-35)' : 'rotate(90)'">
          <rect x="-24" y="-16" width="30" height="32" rx="4" fill="#8a8f98" stroke="currentColor" />
          <rect x="-13" y="16" width="8" height="42" fill="#a9713f" stroke="currentColor" />
        </g>
      </g>
      <g v-if="raum">
        <path
          v-for="t in sechs"
          :key="t.id"
          :d="`M${mitte.x} ${mitte.y}L${t.x} ${t.y}`"
          stroke="currentColor"
          stroke-width="3"
          stroke-dasharray="5 3"
        />
      </g>
      <g v-for="t in alleIonen" :key="t.id" :style="{ ...an(t), opacity: blass(t.id) }">
        <circle :r="ELEMENTE[t.symbol].r" :fill="ELEMENTE[t.symbol].farbe" stroke="currentColor" stroke-width="1.5" />
        <text
          :fill="ELEMENTE[t.symbol].schrift"
          text-anchor="middle"
          dominant-baseline="central"
          font-size="14"
          font-weight="700"
        >
          {{ t.symbol }}
          <tspan v-if="t.ladung" dy="-5" font-size="16">{{ zeichen(t.ladung) }}</tspan>
        </text>
      </g>
      <!-- the six neighbours of the marked sodium ion -->
      <g v-if="raum">
        <circle :cx="mitte.x" :cy="mitte.y" :r="ELEMENTE.Na.r + 3" fill="none" stroke="#f2d230" stroke-width="4" />
        <text class="raum" :x="vorn.x - 24" :y="vorn.y + 33" text-anchor="middle">{{ davor }}</text>
        <text class="raum" :x="hinten.x + 24" :y="hinten.y - 27" text-anchor="middle">{{ dahinter }}</text>
      </g>
      <g v-for="e in punkte" :key="e.id" :style="an(e)">
        <circle :r="e.wandert ? 5 : 3.5" fill="currentColor" />
        <circle v-if="e.wandert" r="8" fill="none" stroke="currentColor" />
      </g>
      <!-- equal charges facing each other: a double arrow, pushing apart -->
      <path
        v-for="[o, u] in gleiche"
        :key="o.id + u.id"
        :d="`M${o.x} ${(o.y + u.y) / 2 - 9}l-6 8h4v2h-4l6 8 6-8h-4v-2h4z`"
        fill="#f2d230"
        stroke="#111111"
      />
    </svg>
  </BaukastenRahmen>
</template>

<style scoped>
/* a halo in the page colour keeps the words readable on top of the lattice */
.raum {
  fill: var(--page-text);
  stroke: var(--page-background);
  stroke-width: 5;
  paint-order: stroke;
  font-size: 15px;
  font-weight: 700;
}
</style>
