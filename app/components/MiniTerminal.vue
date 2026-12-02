<script setup lang="ts">
import { resume } from "#shared/resume";

/** Decorative terminal in the hero that types a few commands on its own. */
interface Span {
  text: string;
  cls?: string;
}
interface Step {
  command: string;
  output: Span[][];
}

const years = useCareerYears();
const host = siteHost(resume);
const { label: terminalKey } = useTerminalKey();
/** "Kubernetes (K8s)" → "Kubernetes", but "Amazon Web Services (AWS)" → "AWS". */
function short(keyword: string): string {
  const [name = keyword, alias] = keyword.split(" (");
  return alias && name.includes(" ") ? alias.replace(")", "") : name;
}

const script = computed<Step[]>(() => [
  {
    command: "whoami",
    output: [
      [{ text: resume.name, cls: "t-b" }],
      [{ text: `${resume.role} @ ${resume.company}` }],
      ...(resume.team ? [[{ text: resume.team, cls: "t-m" }]] : []),
    ],
  },
  {
    command: "cat stack.txt",
    output: resume.skills.slice(0, 3).map((group) => [
      { text: group.short.padEnd(7), cls: "t-a" },
      { text: group.core.slice(0, 3).map(short).join(" · ") },
    ]),
  },
  {
    command: "uptime",
    output: [[{ text: `up ${years.value} years`, cls: "t-g" }, { text: ", 0 pages ignored, load average: coffee" }]],
  },
]);

const done = ref<Step[]>([]);
const typing = ref<string | null>(null);
const finished = ref(false);
const hintShown = ref(false);

onMounted(async () => {
  if (prefersReducedMotion()) {
    done.value = script.value;
    finished.value = hintShown.value = true;
    return;
  }
  for (const step of script.value) {
    for (let i = 0; i <= step.command.length; i++) {
      typing.value = step.command.slice(0, i);
      await sleep(55 + Math.random() * 60);
    }
    await sleep(250);
    typing.value = null;
    done.value.push(step);
    await sleep(500);
  }
  finished.value = true;
  requestAnimationFrame(() => (hintShown.value = true));
});
</script>

<template>
  <div class="mini" aria-hidden="true">
    <div class="bar">
      <span class="dot r" /><span class="dot y" /><span class="dot g" />
      <span class="bar-title">{{ resume.terminal.user }}@{{ host }}: ~</span>
    </div>
    <div class="mini-body">
      <template v-for="step in done" :key="step.command">
        <div><span class="t-u">{{ resume.terminal.user }}</span>@<span class="t-h">{{ host }}</span> <span class="t-m">~ $</span> {{ step.command }}</div>
        <div v-for="(line, i) in step.output" :key="i"><span v-for="(s, j) in line" :key="j" :class="s.cls">{{ s.text }}</span></div>
      </template>
      <div v-if="typing !== null || finished">
        <span class="t-u">{{ resume.terminal.user }}</span>@<span class="t-h">{{ host }}</span> <span class="t-m">~ $</span> {{ typing ?? "" }}<span class="t-cur" />
      </div>
      <span v-if="finished" class="mini-hint" :class="{ show: hintShown }">
        press {{ terminalKey }} or click &gt;_ terminal to open the full TUI
      </span>
    </div>
  </div>
</template>
