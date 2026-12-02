<script setup lang="ts">
import { resume } from "#shared/resume";

const site = resume.url.replace(/^https:\/\/|\/$/g, "");
const contactLine = [resume.email, site, ...resume.profiles.map((p) => p.url.replace(/^https:\/\/(www\.)?|\/$/g, ""))].join(" · ");
</script>

<template>
  <header class="hero">
    <div class="wrap">
      <div>
        <div class="kicker" aria-hidden="true"><b>$</b> whoami</div>
        <h1 :aria-label="resume.name"><DecodeText :text="resume.name" /></h1>
        <p class="role">
          <strong>{{ resume.role }}</strong><template v-if="resume.team"> · {{ resume.team }}</template> at
          <strong>{{ resume.company }}</strong> ·
          {{ resume.location.city }}, {{ resume.location.country }}
        </p>
        <p class="contact print-only">{{ contactLine }}</p>
        <h2 class="print-only">Summary</h2>
        <p class="pitch">{{ resume.summary }}</p>
        <ul class="pitch-list">
          <li v-for="point in resume.summaryPoints" :key="point.label"><strong>{{ point.label }}:</strong> {{ point.text }}</li>
        </ul>
        <div class="cta">
          <a class="btn primary" :href="`mailto:${resume.email}`">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="ICONS.mail" /></svg>
            Get in touch
          </a>
          <a v-for="profile in resume.profiles" :key="profile.network" class="btn" :href="profile.url" rel="me">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="ICONS[profile.network]" /></svg>
            {{ profile.network }}
          </a>
        </div>
      </div>
      <MiniTerminal />
    </div>
  </header>
</template>
