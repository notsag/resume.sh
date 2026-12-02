<script setup lang="ts">
import { resume } from "#shared/resume";
import type { Position } from "#shared/types/resume";

/** The TUI's main pane content for one screen (renders itself for `about`). */
defineProps<{ screen: TuiScreenState }>();
const { current: theme, names: themeNames } = useTheme();
const years = useCareerYears();

const host = siteHost(resume);
const PALETTE = ["--t-bg", "--t-err", "--t-ok", "--t-user", "--t-host", "--t-acc", "--t-text", "--t-bold"];
const KEYS = "↑↓/jk move · 1-8 jump · : command · t theme · ? help · q quit · esc leave the command line";

interface Entry {
  key: string;
  range: string;
  title: string;
  org: string;
  highlights: string[];
}
const fromPositions = (list: Position[]): Entry[] =>
  list.map((p) => ({ key: `${p.org}-${p.start}`, range: formatRange(p.start, p.end), title: p.title, org: p.org, highlights: p.highlights }));
const ENTRIES: Partial<Record<TuiSection, Entry[]>> = {
  experience: fromPositions(resume.work),
  volunteering: fromPositions(resume.volunteer),
  education: resume.education.map((d) => ({
    key: d.school,
    range: formatRange(d.start, d.end, "year"),
    title: d.title,
    org: d.school,
    highlights: [],
  })),
};
const json = JSON.stringify(toJsonResume(resume), null, 2);
const shortUrl = (url: string) => url.replace(/^https:\/\/(www\.)?|\/$/g, "");
</script>

<template>
  <div v-if="screen.kind === 'section' && screen.section === 'whoami'" class="fetch">
    <pre>{{ resume.terminal.logo }}</pre>
    <div>
      <div><span class="t-u">{{ resume.terminal.user }}</span>@<span class="t-h">{{ host }}</span></div>
      <div class="t-m">────────────────────────</div>
      <div class="kv">
        <span class="k">Name</span><span class="t-b">{{ resume.name }}</span>
        <span class="k">Role</span><span>{{ resume.role }}</span>
        <template v-if="resume.team"><span class="k">Team</span><span>{{ resume.team }}</span></template>
        <span class="k">Company</span><span>{{ resume.company }}</span>
        <span class="k">Host</span><span>{{ resume.location.city }}, {{ resume.location.country }}</span>
        <span class="k">Uptime</span><span>{{ years }} years in production</span>
        <span class="k">Shell</span><span>{{ resume.terminal.shell }}</span>
        <span class="k">Langs</span><span>{{ resume.languages.map((l) => l.code).join(", ") }}</span>
        <span class="k">Theme</span><span>{{ theme }}</span>
        <span class="k">Contact</span><a :href="`mailto:${resume.email}`">{{ resume.email }}</a>
      </div>
      <div class="blocks"><i v-for="v in PALETTE" :key="v" :style="{ background: `var(${v})` }" /></div>
    </div>
  </div>

  <div v-else-if="screen.kind === 'section' && ENTRIES[screen.section]">
    <div v-for="e in ENTRIES[screen.section]" :key="e.key" class="job-t">
      <div class="t-m">{{ e.range }}</div>
      <div><span class="t-b">{{ e.title }}</span> <span class="t-a">@ {{ e.org }}</span></div>
      <div v-if="e.highlights.length" class="d">
        <div v-for="h in e.highlights" :key="h"><RichText :source="h" /></div>
      </div>
    </div>
  </div>

  <div v-else-if="screen.kind === 'section' && screen.section === 'skills'">
    <template v-for="group in resume.skills" :key="group.name">
      <div class="t-a">{{ group.short }} <span class="t-m">· {{ group.name }}</span></div>
      <div class="chips"><span v-for="k in group.keywords" :key="k" :class="{ core: group.core.includes(k) }">{{ k }}</span></div>
    </template>
  </div>

  <div v-else-if="screen.kind === 'section' && screen.section === 'languages'" class="kv">
    <template v-for="l in resume.languages" :key="l.code"><span class="k">{{ l.name }}</span><span>{{ l.level }}</span></template>
  </div>

  <div v-else-if="screen.kind === 'section' && screen.section === 'interests'" class="kv">
    <template v-for="i in resume.interests" :key="i.name">
      <span class="k">{{ i.name }}</span><span>{{ i.details.join(", ") || "yes" }}</span>
    </template>
  </div>

  <div v-else-if="screen.kind === 'section' && screen.section === 'contact'" class="kv">
    <span class="k">email</span><a :href="`mailto:${resume.email}`">{{ resume.email }}</a>
    <template v-for="p in resume.profiles" :key="p.network">
      <span class="k">{{ p.network.toLowerCase() }}</span><a :href="p.url" target="_blank" rel="me noopener">{{ shortUrl(p.url) }}</a>
    </template>
    <span class="k">json</span><a href="/resume.json">/resume.json</a>
    <span class="k">llms</span><a href="/llms.txt">/llms.txt</a>
  </div>

  <div v-else-if="screen.kind === 'about'">
    <template v-for="s in TUI_SECTIONS" :key="s">
      <div class="tui-h"># {{ s }}</div>
      <TuiScreen :screen="{ kind: 'section', section: s }" />
    </template>
  </div>

  <div v-else-if="screen.kind === 'help'">
    <div class="tui-h"># sections</div>
    <div class="kv">
      <template v-for="(s, i) in TUI_SECTIONS" :key="s"><span class="k">{{ s }}</span><span class="t-m">or press {{ i + 1 }}</span></template>
    </div>
    <div class="tui-h"># commands</div>
    <div class="kv">
      <template v-for="(text, name) in TUI_COMMANDS" :key="name"><span class="k">{{ name }}</span><span>{{ text }}</span></template>
    </div>
    <div class="tui-h"># keys</div>
    <div class="t-m">{{ KEYS }}</div>
  </div>

  <div v-else-if="screen.kind === 'themes'">
    <div v-for="name in themeNames" :key="name">
      <span :class="name === theme ? 't-g' : 't-m'">{{ name === theme ? "●" : "○" }}</span> {{ name }}
    </div>
    <div class="t-m" style="margin-top: 8px">theme &lt;name&gt; to switch, or press t</div>
  </div>

  <pre v-else-if="screen.kind === 'json'" class="tui-pre">{{ json }}</pre>

  <div v-else-if="screen.kind === 'message'" :class="{ 't-e': screen.tone === 'error', 't-g': screen.tone === 'ok' }">
    {{ screen.text }}
  </div>
</template>
