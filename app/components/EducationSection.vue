<script setup lang="ts">
import { resume } from "#shared/resume";

const list = ref<HTMLElement>();
const { progress, lit } = useTimeline(list, resume.education.length);
const interests = interestsText(resume);
</script>

<template>
  <section id="education" aria-labelledby="h-education">
    <div class="two-col">
      <div>
        <h2 id="h-education">Education</h2>
        <ol ref="list" class="timeline" reversed :style="{ '--p': progress }">
          <li v-for="(degree, i) in resume.education" :key="degree.school" class="reveal" :class="{ lit: lit[i] }">
            <div class="when">
              <time :datetime="degree.start">{{ formatYear(degree.start) }}</time> –
              <time :datetime="degree.end">{{ formatYear(degree.end) }}</time>
            </div>
            <div class="what">
              <h3>{{ degree.title }}</h3>
              <p class="sub"><span class="co">{{ degree.school }}</span> · {{ degree.location }} · {{ degree.note }}</p>
            </div>
          </li>
        </ol>
      </div>
      <div>
        <h2 id="h-languages">Languages &amp; Interests</h2>
        <ul class="kvlist reveal">
          <li v-for="language in resume.languages" :key="language.code">
            <span class="k">{{ language.name }}</span> <span class="v">{{ language.level }}</span>
          </li>
          <li><span class="k">Interests</span> <span class="v">{{ interests }}</span></li>
        </ul>
      </div>
    </div>
  </section>
</template>
