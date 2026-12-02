import type { Ref } from "vue";

/**
 * Scroll behaviour of a timeline list: a reading line at 60% of the viewport fills the
 * rail (`progress`, 0 to 1) and lights each entry's dot as it passes (`lit`). With
 * `autoOpen`, an entry opens the first time it is lit; after that (or once clicked)
 * it stays under the visitor's control. Printing opens everything.
 */
export function useTimeline(list: Ref<HTMLElement | null | undefined>, count: number, autoOpen = false) {
  const progress = ref(0);
  const lit = ref(Array.from({ length: count }, () => false));
  const open = ref(Array.from({ length: count }, () => false));
  const settled = Array.from({ length: count }, () => false);
  let frame = 0;

  function measure() {
    frame = 0;
    const el = list.value;
    if (!el) return;
    const line = innerHeight * 0.6;
    const box = el.getBoundingClientRect();
    progress.value = Math.max(0, Math.min(1, (line - box.top) / box.height));
    Array.from(el.children).forEach((item, i) => {
      const reached = item.getBoundingClientRect().top + 24 < line;
      lit.value[i] = reached;
      if (autoOpen && reached && !settled[i]) {
        settled[i] = true;
        open.value[i] = true;
      }
    });
  }

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(measure);
  };
  const openAll = () => {
    open.value = open.value.map(() => true);
  };

  function toggle(i: number) {
    settled[i] = true;
    open.value[i] = !open.value[i];
  }

  onMounted(() => {
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    addEventListener("beforeprint", openAll);
    measure();
  });
  onBeforeUnmount(() => {
    removeEventListener("scroll", schedule);
    removeEventListener("resize", schedule);
    removeEventListener("beforeprint", openAll);
    cancelAnimationFrame(frame);
  });

  return { progress, lit, open, toggle };
}
