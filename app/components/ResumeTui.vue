<script setup lang="ts">
/**
 * The full-screen terminal: a section list (NORMAL mode, vim-like keys), the main pane,
 * a command line (COMMAND mode) and a status bar. Esc leaves the command line, then closes.
 */
import { resume } from "#shared/resume";

const open = defineModel<boolean>("open", { required: true });
const host = siteHost(resume);
const { cycle, setTheme, current: theme } = useTheme();

const dialog = ref<HTMLDialogElement>();
const input = ref<HTMLInputElement>();
const output = ref<HTMLElement>();
const navButtons: HTMLButtonElement[] = [];
const selected = ref(0);
const screen = ref<TuiScreenState>({ kind: "section", section: "whoami" });
const mode = ref<"NORMAL" | "COMMAND">("NORMAL");
const command = ref("");
const history: string[] = [];
let historyIndex = 0;
const clock = ref("");
let clockTimer: ReturnType<typeof setInterval> | undefined;

const paneTitle = computed(() => {
  const s = screen.value;
  if (s.kind === "section") return s.section;
  if (s.kind === "message") return s.title;
  return { help: "help", about: "about", themes: "theme", json: "resume.json", empty: "" }[s.kind];
});
const paneMeta = computed(() => (screen.value.kind === "section" ? `${selected.value + 1}/${TUI_SECTIONS.length}` : ""));
const hints = computed(() =>
  mode.value === "NORMAL"
    ? "↑↓/jk move · 1-8 jump · : command · t theme · ? help · q quit"
    : "⏎ run · tab complete · ↑↓ history · esc back",
);

function tick() {
  clock.value = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: resume.terminal.timeZone });
}

function show(next: TuiScreenState) {
  screen.value = next;
  output.value?.scrollTo({ top: 0 });
}

function select(index: number, focus = true) {
  selected.value = (index + TUI_SECTIONS.length) % TUI_SECTIONS.length;
  show({ kind: "section", section: TUI_SECTIONS[selected.value] ?? "whoami" });
  if (focus) navButtons[selected.value]?.focus();
}

function run() {
  const line = command.value.trim();
  command.value = "";
  if (line) {
    history.push(line);
    historyIndex = history.length;
  }
  const action = runCommand(line);
  if (!action) return;
  if (action.kind === "close") open.value = false;
  else if (action.kind === "select") select(action.index, false);
  else {
    if (action.kind === "theme") setTheme(action.theme, innerWidth / 2, innerHeight / 2);
    show(action.screen);
  }
}

function onCommandKey(event: KeyboardEvent) {
  if (event.key === "ArrowUp" && historyIndex > 0) {
    event.preventDefault();
    command.value = history[--historyIndex] ?? "";
  } else if (event.key === "ArrowDown") {
    event.preventDefault();
    historyIndex = Math.min(historyIndex + 1, history.length);
    command.value = history[historyIndex] ?? "";
  } else if (event.key === "Tab") {
    event.preventDefault();
    const matches = TUI_COMPLETIONS.filter((c) => c.startsWith(command.value.trim()));
    if (matches.length === 1) command.value = matches[0] ?? "";
    else if (matches.length > 1) show({ kind: "message", title: "completions", text: matches.join("   "), tone: "plain" });
  }
}

/** NORMAL-mode keys, anywhere in the dialog except the command line. */
function onKey(event: KeyboardEvent) {
  if (event.target === input.value || event.ctrlKey || event.metaKey || event.altKey) return;
  const page = (output.value?.clientHeight ?? 400) * 0.8;
  const scroll = (top: number) => output.value?.scrollBy({ top, behavior: "smooth" });
  const actions: Record<string, () => void> = {
    ArrowDown: () => select(selected.value + 1),
    j: () => select(selected.value + 1),
    ArrowUp: () => select(selected.value - 1),
    k: () => select(selected.value - 1),
    ":": () => input.value?.focus(),
    "/": () => input.value?.focus(),
    "?": () => show({ kind: "help" }),
    t: cycle,
    q: () => (open.value = false),
    PageDown: () => scroll(page),
    " ": () => scroll(page),
    PageUp: () => scroll(-page),
    g: () => output.value?.scrollTo({ top: 0 }),
    G: () => output.value?.scrollTo({ top: output.value.scrollHeight }),
  };
  const digit = Number(event.key);
  const action = actions[event.key] ?? (digit >= 1 && digit <= TUI_SECTIONS.length ? () => select(digit - 1) : undefined);
  if (action) {
    event.preventDefault();
    action();
  }
}

/** Esc in COMMAND mode returns to the section list instead of closing. */
function onCancel(event: Event) {
  if (document.activeElement !== input.value) return;
  event.preventDefault();
  command.value = "";
  navButtons[selected.value]?.focus();
}

watch(open, (isOpen) => {
  const el = dialog.value;
  if (!el) return;
  if (isOpen && !el.open) {
    el.showModal();
    tick();
    clockTimer = setInterval(tick, 30_000);
    nextTick(() => navButtons[selected.value]?.focus());
  } else if (!isOpen && el.open) {
    el.close();
  }
});

function onClose() {
  clearInterval(clockTimer);
  open.value = false;
}
onBeforeUnmount(() => clearInterval(clockTimer));
</script>

<template>
  <dialog ref="dialog" class="tui" aria-label="Interactive terminal" @close="onClose" @cancel="onCancel" @keydown="onKey">
    <div class="bar">
      <button class="dot r" type="button" aria-label="Close terminal" @click="open = false" />
      <span class="dot y" aria-hidden="true" /><span class="dot g" aria-hidden="true" />
      <span class="bar-title">{{ host }}: resume-tui</span>
    </div>
    <div class="tui-main">
      <nav class="pane" data-title="sections" aria-label="Resume sections">
        <ul class="tui-nav">
          <li v-for="(s, i) in TUI_SECTIONS" :key="s">
            <button
              :ref="(el) => { if (el) navButtons[i] = el as HTMLButtonElement; }"
              type="button"
              :aria-current="selected === i && screen.kind === 'section'"
              @click="select(i)"
            >
              <span class="n">{{ i + 1 }}</span>{{ s }}
            </button>
          </li>
        </ul>
      </nav>
      <div class="pane" :data-title="paneTitle" :data-meta="paneMeta">
        <div ref="output" class="tui-out" tabindex="0" aria-live="polite">
          <div :key="JSON.stringify(screen)" class="fade"><TuiScreen :screen="screen" /></div>
        </div>
      </div>
    </div>
    <label class="tui-cmd">
      <span class="p" aria-hidden="true">❯</span>
      <input
        ref="input"
        v-model="command"
        autocomplete="off"
        autocapitalize="off"
        spellcheck="false"
        aria-label="Command"
        placeholder="type a command (help, theme, roll…) or press : from anywhere"
        @focus="mode = 'COMMAND'"
        @blur="mode = 'NORMAL'"
        @keydown.enter="run"
        @keydown="onCommandKey"
      >
    </label>
    <div class="tui-status">
      <span class="mode" :class="{ cmd: mode === 'COMMAND' }">{{ mode }}</span>
      <span class="sec">{{ paneTitle || "~" }}</span>
      <span class="hints">{{ hints }}</span>
      <span class="right">{{ theme }} · {{ clock }}</span>
    </div>
  </dialog>
</template>
