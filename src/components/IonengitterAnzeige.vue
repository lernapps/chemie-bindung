<script setup lang="ts">
// Department ionic lattice of the Bindungsbaukasten. Views: anziehung (charges attract and repel), gitter (ions order),
// schlag (a blow shifts a layer, the crystal breaks), uebergabe (an outer electron goes from Na to Cl). Display only.
import { computed, ref } from "vue";
import { an, ELEMENTE } from "./Baukasten.ts";
import BaukastenRahmen from "./BaukastenRahmen.vue";
import { elektronen, gleicheNachbarn, HOEHE, SCHRITTE, teile } from "./IonengitterAnzeige.ts";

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
}>();

const schritt = ref(0);
const ionen = computed(() => teile(props.ansicht, schritt.value));
const punkte = computed(() => (props.ansicht === "uebergabe" ? elektronen(schritt.value) : []));
const gleiche = computed(() => (props.ansicht === "schlag" && schritt.value > 0 ? gleicheNachbarn(schritt.value) : []));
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
      <g v-for="t in ionen" :key="t.id" :style="an(t)">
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
