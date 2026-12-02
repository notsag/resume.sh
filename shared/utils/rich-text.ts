/** A piece of highlight text: plain, or a link when `href` is set. */
export interface RichSegment {
  text: string;
  href?: string;
}

// `[text](https://…)`: only https links, never nested brackets.
const LINK = /\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g;

/** Splits a highlight into text and link segments, so the page renders links without v-html. */
export function parseRichText(source: string): RichSegment[] {
  const segments: RichSegment[] = [];
  let last = 0;
  for (const match of source.matchAll(LINK)) {
    const [whole, text, href] = match;
    if (match.index > last) segments.push({ text: source.slice(last, match.index) });
    segments.push({ text: text ?? "", href });
    last = match.index + whole.length;
  }
  if (last < source.length) segments.push({ text: source.slice(last) });
  return segments;
}

/** The highlight with its links reduced to their text. */
export function toPlainText(source: string): string {
  return source.replace(LINK, "$1");
}
