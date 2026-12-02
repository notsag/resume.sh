/** True when the visitor asked for less motion; always false during server rendering. */
export function prefersReducedMotion(): boolean {
  return import.meta.client && matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
