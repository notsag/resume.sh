interface KeyboardLayoutApi {
  keyboard?: { getLayoutMap?: () => Promise<Map<string, string>> };
}

/**
 * The terminal opens with the key under Esc, whatever the layout: matched by its physical
 * code ("Backquote"), because "`" is a dead key on AZERTY (where that key is "²").
 * `label` is what that key shows on the visitor's keyboard, when the browser can tell.
 */
export function useTerminalKey() {
  const label = useState("terminal-key", () => "`");

  async function detect() {
    try {
      const map = await (navigator as Navigator & KeyboardLayoutApi).keyboard?.getLayoutMap?.();
      const key = map?.get("Backquote");
      if (key) label.value = key;
    } catch {
      // no Keyboard API (Firefox, Safari): keep "`"
    }
  }

  function isShortcut(event: KeyboardEvent): boolean {
    if (event.ctrlKey || event.metaKey || event.altKey) return false;
    const target = event.target as HTMLElement | null;
    if (target?.closest("input, textarea, select, [contenteditable]")) return false;
    return event.code === "Backquote" || event.key === "`";
  }

  return { label, detect, isShortcut };
}
