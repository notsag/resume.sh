<script setup lang="ts">
import { resume } from "#shared/resume";

/** Moves the card's glow under the pointer. */
function spotlight(event: PointerEvent) {
  const card = event.currentTarget as HTMLElement;
  const box = card.getBoundingClientRect();
  card.style.setProperty("--x", `${event.clientX - box.left}px`);
  card.style.setProperty("--y", `${event.clientY - box.top}px`);
}
</script>

<template>
  <section id="skills" aria-labelledby="h-skills">
    <h2 id="h-skills">Skills</h2>
    <div class="grid">
      <div v-for="group in resume.skills" :key="group.name" class="card reveal" @pointermove="spotlight">
        <h3>{{ group.name }}</h3>
        <ul class="tags">
          <li v-for="k in group.keywords" :key="k" :class="{ core: group.core.includes(k) }">{{ k }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>
