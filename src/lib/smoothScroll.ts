import type Lenis from "lenis";

let instance: Lenis | null = null;

export function setSmoothScroll(lenis: Lenis | null) {
  instance = lenis;
}

export function scrollToElement(el: HTMLElement) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (instance && !reduced) {
    instance.scrollTo(el, { duration: 1.1 });
    return;
  }
  el.scrollIntoView({ behavior: "auto", block: "start" });
}

export function scrollByInstant(delta: number) {
  if (instance) {
    instance.scrollTo(window.scrollY + delta, { immediate: true, force: true });
    return;
  }
  window.scrollBy({ top: delta, behavior: "auto" });
}

export function lockScroll(locked: boolean) {
  if (locked) instance?.stop();
  else instance?.start();
  document.documentElement.style.overflow = locked && !instance ? "hidden" : "";
}
