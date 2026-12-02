<script setup lang="ts">
import { resume } from "#shared/resume";

/**
 * Four headline numbers, each a link to the section that backs it. Numeric ones count up
 * when the strip scrolls into view. "Years since" values use the render time, carried to
 * the client in the payload so hydration matches.
 */
const now = useState("render-now", () => Date.now());
const stats = computed(() =>
  resume.stats.map((s) => ({
    label: s.label,
    suffix: s.suffix ?? "",
    href: s.href,
    value: "yearsSince" in s ? fullYearsSince(s.yearsSince, new Date(now.value)) : s.value,
  })),
);
const shown = ref<(number | string)[]>(stats.value.map((s) => s.value));
const root = ref<HTMLElement>();

function countUp() {
  const start = performance.now();
  const step = (time: number) => {
    const p = Math.min(1, (time - start) / 1400);
    shown.value = stats.value.map((s) => (typeof s.value === "number" ? Math.round(s.value * (1 - (1 - p) ** 3)) : s.value));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

onMounted(() => {
  if (prefersReducedMotion() || !root.value) return;
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return;
    observer.disconnect();
    countUp();
  }, { threshold: 0.4 });
  observer.observe(root.value);
});
</script>

<template>
  <ul ref="root" class="stats reveal" aria-label="Key figures">
    <li v-for="(stat, i) in stats" :key="stat.label">
      <a class="stat" :href="stat.href">
        <span class="n">{{ shown[i] }}{{ stat.suffix }}</span>
        <span class="l">{{ stat.label }}<span class="go" aria-hidden="true"> →</span></span>
      </a>
    </li>
  </ul>
</template>
