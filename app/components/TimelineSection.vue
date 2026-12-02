<script setup lang="ts">
import type { Position } from "#shared/types/resume";

/** A section of positions (experience, volunteering) on a scroll-driven timeline. */
const props = defineProps<{ id: string; title: string; items: Position[] }>();
const list = ref<HTMLElement>();
const { progress, lit, open, toggle } = useTimeline(list, props.items.length, true);
</script>

<template>
  <section :id="id" :aria-labelledby="`h-${id}`">
    <h2 :id="`h-${id}`">{{ title }}</h2>
    <ol ref="list" class="timeline" reversed :style="{ '--p': progress }">
      <TimelineItem
        v-for="(item, i) in items"
        :key="`${item.org}-${item.start}`"
        :item="item"
        :uid="`${id}-${i}`"
        :lit="lit[i] ?? false"
        :open="open[i] ?? false"
        @toggle="toggle(i)"
      />
    </ol>
  </section>
</template>
