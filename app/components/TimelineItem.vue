<script setup lang="ts">
import type { Position } from "#shared/types/resume";

/** One position: title, company line, then highlights and technologies that expand. */
const props = defineProps<{ item: Position; uid: string; lit: boolean; open: boolean }>();
defineEmits<{ toggle: [] }>();
const current = computed(() => !props.item.end);
</script>

<template>
  <li class="job reveal" :class="{ lit, open }">
    <div class="when">
      <time :datetime="item.start">{{ formatMonth(item.start) }}</time> –
      <time v-if="item.end" :datetime="item.end">{{ formatMonth(item.end) }}</time>
      <template v-else>Present</template>
    </div>
    <article class="what">
      <h3>
        <button class="job-toggle" type="button" :aria-expanded="open" :aria-controls="uid" @click="$emit('toggle')">
          <svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2l4 4-4 4" /></svg>
          <span><span class="role-t">{{ item.title }}</span><span v-if="current" class="badge">now</span></span>
        </button>
      </h3>
      <p class="sub">
        <span class="co">{{ item.org }}</span>
        <template v-if="item.location"> · {{ item.location }}</template>
        <template v-if="item.context"> · {{ item.context }}</template>
      </p>
      <div :id="uid" class="details">
        <div>
          <ul class="hl">
            <li v-for="highlight in item.highlights" :key="highlight"><RichText :source="highlight" /></li>
          </ul>
          <div v-if="item.tech?.length" class="tech">
            <span class="pi">Technologies: </span>
            <ul class="tags">
              <li v-for="t in item.tech" :key="t" :class="{ core: item.coreTech?.includes(t) }">{{ t }}</li>
            </ul>
          </div>
        </div>
      </div>
    </article>
  </li>
</template>
