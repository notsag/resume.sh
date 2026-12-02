/**
 * Shape of the resume content (shared/resume.ts). Dates are "YYYY-MM" (or "YYYY");
 * a missing `end` means the position is current.
 *
 * Highlight strings may hold Markdown links, `[text](https://…)`: the page renders them
 * as links, resume.json strips them to text and llms.txt keeps them.
 */

export interface Profile {
  network: "LinkedIn" | "GitHub";
  username: string;
  url: string;
}

export interface Position {
  title: string;
  org: string;
  location?: string;
  /** Short context after the location, e.g. "sovereign cloud provider". */
  context?: string;
  start: string;
  end?: string;
  url?: string;
  highlights: string[];
  tech?: string[];
  /** Subset of `tech` drawn as highlighted tags. */
  coreTech?: string[];
}

export interface Degree {
  title: string;
  studyType: string;
  area: string;
  school: string;
  location: string;
  note: string;
  start: string;
  end: string;
}

export interface SkillGroup {
  name: string;
  /** One-word label for the terminals, e.g. "cloud". */
  short: string;
  keywords: string[];
  /** Subset of `keywords` drawn as highlighted tags. */
  core: string[];
}

export interface Language {
  name: string;
  /** ISO 639-1 code, for structured data. */
  code: string;
  level: string;
}

export interface Interest {
  name: string;
  details: string[];
}

/**
 * A headline number linking to the section that backs it (`href`, e.g. "#skills").
 * Either fixed (a number counts up on screen) or the whole years since a "YYYY-MM" date,
 * recomputed at each build.
 */
export type Stat = { label: string; suffix?: string; href: string } & ({ value: number | string } | { yearsSince: string });

/** The personal touches of the mini terminal, the TUI and the social card. */
export interface TerminalIdentity {
  /** Prompt user, as in `guest@example.com ~ $`. */
  user: string;
  /** ASCII art shown by `whoami` (a few lines, e.g. your initials in figlet). */
  logo: string;
  /** The "Shell" line of `whoami`, e.g. "go, bash, python". */
  shell: string;
  /** IANA time zone of the TUI clock, e.g. "Europe/Paris". */
  timeZone: string;
  /** A handful of keywords drawn as pills on the social card (public/og.png). */
  cardKeywords: string[];
}

export interface Resume {
  name: string;
  givenName: string;
  familyName: string;
  /** One-line label (JSON Resume `basics.label`). */
  headline: string;
  role: string;
  /** Team or product area, shown as "role · team at company"; leave out if none. */
  team?: string;
  company: string;
  location: { city: string; country: string; countryCode: string };
  email: string;
  /** Canonical site URL with a trailing slash; the domain shown in prompts comes from it. */
  url: string;
  terminal: TerminalIdentity;
  profiles: Profile[];
  summary: string;
  summaryPoints: { label: string; text: string }[];
  stats: Stat[];
  work: Position[];
  volunteer: Position[];
  education: Degree[];
  skills: SkillGroup[];
  languages: Language[];
  interests: Interest[];
  /** Last content update, "YYYY-MM-DD". */
  updated: string;
}
