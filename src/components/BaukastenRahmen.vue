<script setup lang="ts">
// The frame of each picture of the Bindungsbaukasten: the level mark (Teilchen or Formel, word and colour), the
// picture, the buttons for the next step and the reset, and the sentence below, which screen readers announce.
import { computed } from "vue";
import { klemme, knopfText } from "./BaukastenRahmen.ts";

const props = defineProps<{
  /** The level of the picture: decides the colour of the mark. */
  ebene: "teilchen" | "formel";
  /** The word of the mark. */
  marke: string;
  /** One sentence per step, the first for the start. */
  saetze: string[];
  /** The label of the button to each next step (one less than the steps). */
  knoepfe: string[];
  /** The label of the reset button. */
  zurueck: string;
  schritt: number;
  anzahl: number;
}>();
const emit = defineEmits<{ schritt: [number] }>();

const ende = computed(() => props.schritt >= props.anzahl - 1);
function weiter(): void {
  if (!ende.value) emit("schritt", props.schritt + 1);
}
</script>

<template>
  <div class="baukasten">
    <span class="baukasten-marke" :class="`baukasten-${ebene}`">{{ marke }}</span>
    <div class="baukasten-bild"><slot /></div>
    <div class="baukasten-knoepfe">
      <button v-if="anzahl > 1" type="button" class="baukasten-weiter" :aria-disabled="ende" @click="weiter">
        {{ knopfText(knoepfe, schritt, anzahl) }}
      </button>
      <slot name="knoepfe" />
      <button type="button" @click="emit('schritt', 0)">{{ zurueck }}</button>
    </div>
    <p class="baukasten-satz" aria-live="polite">{{ saetze[klemme(schritt, saetze.length)] }}</p>
  </div>
</template>

<style scoped>
.baukasten {
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  padding: 0.75rem;
}
.baukasten-marke {
  display: inline-block;
  padding: 0 0.6rem;
  border: 2px solid currentColor;
  border-radius: 1rem;
  font-size: 0.85rem;
  font-weight: 700;
}
.baukasten-teilchen {
  color: #1d4ed8;
  background: #dbeafe;
}
.baukasten-formel {
  color: #7e22ce;
  background: #f3e8ff;
}
@media (prefers-color-scheme: dark) {
  .baukasten-teilchen {
    color: #bfdbfe;
    background: #1e3a8a;
  }
  .baukasten-formel {
    color: #e9d5ff;
    background: #581c87;
  }
}
.baukasten-bild :deep(svg) {
  display: block;
  width: 100%;
  max-width: 32rem;
  height: auto;
  margin: 0.5rem auto;
  color: var(--page-text);
}
.baukasten-knoepfe {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.baukasten-knoepfe :deep(button) {
  min-width: 44px;
  min-height: 44px;
  padding: 0.4rem 0.9rem;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
  cursor: pointer;
}
.baukasten-knoepfe .baukasten-weiter {
  border-color: var(--page-accent);
  background: var(--page-accent);
  color: var(--page-on-accent);
}
.baukasten-knoepfe .baukasten-weiter[aria-disabled="true"] {
  border-style: dashed;
  border-color: var(--page-border);
  background: transparent;
  color: var(--page-muted);
  cursor: default;
}
.baukasten-satz {
  min-height: 3em;
  margin: 0.5rem 0 0;
}
.baukasten-bild :deep(g) {
  transition:
    transform 0.6s ease,
    opacity 0.6s ease;
}
@media (prefers-reduced-motion: reduce) {
  .baukasten-bild :deep(g) {
    transition: none;
  }
}
</style>
