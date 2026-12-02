<script setup lang="ts">
import { resume } from "#shared/resume";

defineEmits<{ openTerminal: [] }>();
const host = siteHost(resume);

const SECTIONS = ["experience", "skills", "volunteering", "education"] as const;
const { label: terminalKey } = useTerminalKey();
const active = ref<string>();

/** The last section whose top went under the sticky nav. */
function spy() {
  active.value = SECTIONS.findLast((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 120);
}

const print = () => window.print();

onMounted(() => {
  addEventListener("scroll", spy, { passive: true });
  spy();
});
onBeforeUnmount(() => removeEventListener("scroll", spy));
</script>

<template>
  <header class="nav">
    <div class="wrap">
      <a class="logo" href="#top"><b>~/</b>{{ host }}</a>
      <nav class="links" aria-label="Sections">
        <a v-for="id in SECTIONS" :key="id" :href="`#${id}`" :class="{ active: active === id }">{{ id }}</a>
      </nav>
      <ThemeMenu />
      <button class="icon-btn" type="button" aria-label="Save as PDF" @click="print">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="ICONS.printer" /></svg>
        <span class="label">pdf</span>
      </button>
      <button class="icon-btn" type="button" aria-label="Open terminal" @click="$emit('openTerminal')">
        &gt;_<span class="label">terminal</span> <kbd>{{ terminalKey }}</kbd>
      </button>
    </div>
  </header>
</template>
