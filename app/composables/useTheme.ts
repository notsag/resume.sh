import { DEFAULT_THEME, THEMES, THEME_NAMES, isThemeName, type ThemeName } from "#shared/themes";

/**
 * Current colour theme. The boot script (nuxt.config.ts) applies the saved theme before
 * paint; `sync()` reads it back after hydration so the server-rendered markup stays
 * "classic" and hydrates without mismatches.
 */
export function useTheme() {
  const current = useState<ThemeName>("theme", () => DEFAULT_THEME);

  function apply(name: ThemeName) {
    document.documentElement.dataset.theme = name;
    current.value = name;
    try {
      localStorage.setItem("theme", name);
    } catch {
      // storage blocked (private mode): the choice lasts for this page only
    }
  }

  /** Switches theme, with a circular reveal from (x, y) when the browser supports it. */
  function setTheme(name: ThemeName, x = innerWidth - 60, y = 30) {
    if (name === current.value) return;
    if (!("startViewTransition" in document) || prefersReducedMotion()) return apply(name);
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document
      .startViewTransition(() => apply(name))
      .ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 550, easing: "cubic-bezier(.4, 0, .2, 1)", pseudoElement: "::view-transition-new(root)" },
        );
      })
      .catch(() => {
        // transition skipped: the theme is applied anyway
      });
  }

  /** Next theme in the list, revealed from the centre (the TUI's `t` key). */
  function cycle() {
    const next = THEME_NAMES[(THEME_NAMES.indexOf(current.value) + 1) % THEME_NAMES.length] ?? DEFAULT_THEME;
    setTheme(next, innerWidth / 2, innerHeight / 2);
  }

  function sync() {
    const saved = document.documentElement.dataset.theme;
    if (isThemeName(saved)) current.value = saved;
  }

  return { themes: THEMES, names: THEME_NAMES, current, setTheme, cycle, sync };
}
