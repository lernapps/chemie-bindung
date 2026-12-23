<script setup lang="ts">
// Department metal lattice of the Bindungsbaukasten. Views: gitter (the outer electrons leave their atoms: atom cores
// in an electron gas), schlag (a blow shifts a layer, the metal holds). Display only.
import { computed, ref } from "vue";
import { an } from "./Baukasten.ts";
import BaukastenRahmen from "./BaukastenRahmen.vue";
import { gas, HOEHE, ruempfe, SCHRITTE } from "./MetallgitterAnzeige.ts";

const props = defineProps<{
  ansicht: "gitter" | "schlag";
  /** The word of the level mark. */
  marke: string;
  /** The name of the picture for screen readers. */
  bild: string;
  /** Two sentences: start and after. */
  saetze: string[];
  /** One button. */
  knoepfe: string[];
  zurueck: string;
}>();

const schritt = ref(0);
const atome = computed(() => ruempfe(props.ansicht, schritt.value));
const elektronen = computed(() => gas(props.ansicht, schritt.value));
// before the electrons leave, the atoms are neutral: no charge sign
const geladen = computed(() => props.ansicht === "schlag" || schritt.value > 0);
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
      <g v-if="ansicht === 'schlag'" :style="an(schritt === 0 ? { x: 34, y: 34 } : { x: 63, y: 77 })">
        <g :transform="schritt === 0 ? 'rotate(-35)' : 'rotate(90)'">
          <rect x="-24" y="-16" width="30" height="32" rx="4" fill="#8a8f98" stroke="currentColor" />
          <rect x="-13" y="16" width="8" height="42" fill="#a9713f" stroke="currentColor" />
        </g>
      </g>
      <g v-for="a in atome" :key="a.id" :style="an(a)">
        <circle r="17" fill="#d08850" stroke="currentColor" stroke-width="1.5" />
        <text
          v-if="geladen"
          fill="#111111"
          text-anchor="middle"
          dominant-baseline="central"
          font-size="20"
          font-weight="700"
        >
          +
        </text>
      </g>
      <g v-for="e in elektronen" :key="e.id" :style="an(e)">
        <circle r="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.5" />
        <path d="M-3 0H3" stroke="#111111" stroke-width="1.8" />
      </g>
    </svg>
  </BaukastenRahmen>
</template>
