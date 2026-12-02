import { describe, expect, it } from "vitest";
import { runCommand } from "../app/utils/tui";

describe("runCommand", () => {
  it("ignores a blank line", () => expect(runCommand("   ")).toBeNull());

  it("selects a section by name", () => {
    expect(runCommand("skills")).toEqual({ kind: "select", index: 2 });
  });

  it("switches to a known theme", () => {
    expect(runCommand("theme nord")).toMatchObject({ kind: "theme", theme: "nord" });
  });

  it("lists themes without an argument", () => {
    expect(runCommand("theme")).toEqual({ kind: "show", screen: { kind: "themes" } });
  });

  it("refuses an unknown theme", () => {
    expect(runCommand("theme pink")).toMatchObject({ kind: "show", screen: { tone: "error" } });
  });

  it("shows the JSON resume", () => {
    expect(runCommand("cat resume.json")).toEqual({ kind: "show", screen: { kind: "json" } });
  });

  it("flags a natural 20", () => {
    expect(runCommand("roll", () => 20)).toMatchObject({ screen: { text: "🎲 d20 → 20, critical hit!", tone: "ok" } });
  });

  it("closes on exit, quit and q", () => {
    for (const c of ["exit", "quit", "q"]) expect(runCommand(c)).toEqual({ kind: "close" });
  });

  it("reports an unknown command", () => {
    expect(runCommand("rm -rf /")).toMatchObject({ screen: { text: "command not found: rm (try help)" } });
  });
});
