<script setup lang="ts">
import { resume } from "#shared/resume";

const { label: terminalKey } = useTerminalKey();
</script>

<template>
  <footer>
    <div class="wrap">
      <span class="mono">{{ resume.email }}</span>
      <span>machine-readable: <a href="/resume.json">resume.json</a> · <a href="/llms.txt">llms.txt</a></span>
      <span>press <kbd>{{ terminalKey }}</kbd> for the terminal</span>
    </div>
  </footer>
</template>
