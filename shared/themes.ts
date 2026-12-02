/**
 * Colour themes. Each name matches a `[data-theme]` block in app/assets/css/tokens.css;
 * the swatch is what the theme picker shows.
 */
export const THEMES = {
  classic: { label: "classic", swatch: ["#fbfaf7", "#1f3a68", "#1c1c1c"] },
  "solarized-dark": { label: "solarized dark", swatch: ["#002b36", "#b58900", "#2aa198"] },
  "solarized-light": { label: "solarized light", swatch: ["#fdf6e3", "#8a6900", "#1f6fa8"] },
  nord: { label: "nord", swatch: ["#2e3440", "#88c0d0", "#b48ead"] },
} as const;

export type ThemeName = keyof typeof THEMES;

export const THEME_NAMES = Object.keys(THEMES) as ThemeName[];

export const DEFAULT_THEME: ThemeName = "classic";

export function isThemeName(value: unknown): value is ThemeName {
  return typeof value === "string" && value in THEMES;
}
