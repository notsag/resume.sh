<script setup lang="ts">
/** A highlight string with its `[text](https://…)` links rendered as links (no v-html). */
const props = defineProps<{ source: string }>();
const segments = computed(() => parseRichText(props.source));
</script>

<template>
  <template v-for="(segment, i) in segments" :key="i">
    <a v-if="segment.href" :href="segment.href">{{ segment.text }}</a>
    <template v-else>{{ segment.text }}</template>
  </template>
</template>
