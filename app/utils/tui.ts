import { THEME_NAMES, isThemeName, type ThemeName } from "../../shared/themes";

/** Sections of the terminal's left pane, in order (keys 1 to 8). */
export const TUI_SECTIONS = ["whoami", "experience", "skills", "volunteering", "education", "languages", "interests", "contact"] as const;
export type TuiSection = (typeof TUI_SECTIONS)[number];

/** What the main pane shows. */
export type TuiScreenState =
  | { kind: "section"; section: TuiSection }
  | { kind: "help" }
  | { kind: "about" }
  | { kind: "themes" }
  | { kind: "json" }
  | { kind: "message"; title: string; text: string; tone: "plain" | "ok" | "error" }
  | { kind: "empty" };

/** What a command line asks for. */
export type TuiAction =
  | { kind: "select"; index: number }
  | { kind: "show"; screen: TuiScreenState }
  | { kind: "theme"; theme: ThemeName; screen: TuiScreenState }
  | { kind: "close" };

/** Commands listed by `help`, besides the section names. */
export const TUI_COMMANDS: Record<string, string> = {
  help: "this screen",
  about: "every section at once",
  "theme [name]": "list or switch colour themes",
  "cat resume.json": "the raw JSON Resume",
  clear: "clear the pane",
  roll: "roll a d20",
  exit: "close the terminal",
};

/** Candidates for Tab completion. */
export const TUI_COMPLETIONS = [...TUI_SECTIONS, "help", "about", "theme ", "cat resume.json", "clear", "roll", "exit"];

const message = (title: string, text: string, tone: "plain" | "ok" | "error" = "plain"): TuiAction => ({
  kind: "show",
  screen: { kind: "message", title, text, tone },
});

function rollMessage(value: number): TuiAction {
  if (value === 20) return message("roll", "🎲 d20 → 20, critical hit!", "ok");
  if (value === 1) return message("roll", "🎲 d20 → 1, critical fail", "error");
  return message("roll", `🎲 d20 → ${value}`);
}

/**
 * Interprets one command line. Returns null for a blank line.
 * `rollD20` is injectable so tests stay deterministic.
 */
export function runCommand(line: string, rollD20 = () => 1 + Math.floor(Math.random() * 20)): TuiAction | null {
  const [command, argument] = line.trim().split(/\s+/);
  if (!command) return null;
  const section = TUI_SECTIONS.indexOf(command as TuiSection);
  if (section >= 0) return { kind: "select", index: section };

  switch (command) {
    case "help":
    case "?":
      return { kind: "show", screen: { kind: "help" } };
    case "about":
    case "ls":
      return { kind: "show", screen: { kind: "about" } };
    case "cat":
      return argument === "resume.json"
        ? { kind: "show", screen: { kind: "json" } }
        : message("error", `cat: ${argument ?? ""}: No such file (try cat resume.json)`, "error");
    case "theme":
      if (!argument) return { kind: "show", screen: { kind: "themes" } };
      if (!isThemeName(argument)) return message("error", `unknown theme: ${argument} (${THEME_NAMES.join(", ")})`, "error");
      return { kind: "theme", theme: argument, screen: { kind: "message", title: "theme", text: `switched to ${argument}`, tone: "ok" } };
    case "clear":
      return { kind: "show", screen: { kind: "empty" } };
    case "roll":
      return rollMessage(rollD20());
    case "sudo":
      return message("sudo", "guest is not in the sudoers file. This incident will be reported.", "error");
    case "exit":
    case "quit":
    case "q":
      return { kind: "close" };
    default:
      return message("error", `command not found: ${command} (try help)`, "error");
  }
}
