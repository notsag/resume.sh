<script setup lang="ts">
/** Text that scrambles through code glyphs for a moment on load, then settles. */
const props = defineProps<{ text: string }>();
const shown = ref(props.text);
const GLYPHS = "!<>-_\\/[]{}=+*^?#01";

onMounted(async () => {
  if (prefersReducedMotion()) return;
  const target = [...props.text];
  for (let frame = 0; frame <= target.length * 3; frame++) {
    shown.value = target
      .map((c, i) => (c === " " || i < frame / 3 ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
      .join("");
    await sleep(28);
  }
  shown.value = props.text;
});
</script>

<template>
  <span>{{ shown }}</span>
</template>
