<script setup lang="ts">
import type { ThemeName } from "#shared/themes";

/** Theme button + native popover menu, placed right under the button. */
const { themes, names, current, setTheme } = useTheme();
const button = ref<HTMLButtonElement>();
const menu = ref<HTMLElement>();
const position = ref({ top: 0, right: 0 });

function place() {
  const box = button.value?.getBoundingClientRect();
  if (box) position.value = { top: box.bottom + 6, right: document.documentElement.clientWidth - box.right };
}

function choose(name: ThemeName, event: MouseEvent) {
  menu.value?.hidePopover();
  setTheme(name, event.clientX, event.clientY);
}
</script>

<template>
  <button ref="button" class="icon-btn" type="button" popovertarget="theme-menu" :aria-label="`Colour theme: ${themes[current].label}`">
    <span class="swatch" aria-hidden="true"><i v-for="c in themes[current].swatch" :key="c" :style="{ background: c }" /></span>
    <span class="label">{{ themes[current].label }}</span>
  </button>
  <div
    id="theme-menu"
    ref="menu"
    popover
    role="menu"
    aria-label="Themes"
    :style="{ top: `${position.top}px`, right: `${position.right}px` }"
    @beforetoggle="place"
  >
    <button
      v-for="name in names"
      :key="name"
      type="button"
      role="menuitemradio"
      :aria-checked="name === current"
      @click="choose(name, $event)"
    >
      <span class="swatch" aria-hidden="true"><i v-for="c in themes[name].swatch" :key="c" :style="{ background: c }" /></span>
      {{ themes[name].label }}
    </button>
  </div>
</template>
