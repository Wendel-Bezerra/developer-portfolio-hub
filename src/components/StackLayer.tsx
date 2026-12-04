import { useLayoutEffect, useRef, type ReactNode } from "react";

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { scrollByInstant } from "@/lib/smoothScroll";
import { cn } from "@/lib/utils";

const FOCUS_CLEARANCE_PX = 24;

function nextLayer(el: Element): Element | null {
  let node = el.nextElementSibling;
  while (node && !node.hasAttribute("data-layer")) node = node.nextElementSibling;
  return node;
}

export function StackLayer({
  children,
  className,
  level,
}: {
  children: ReactNode;
  className?: string;
  level: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    let frame = 0;

    const pin = () => {
      el.style.top = `${Math.min(0, window.innerHeight - el.offsetHeight)}px`;
    };
    const cover = () => {
      frame = 0;
      if (reduced) {
        el.style.setProperty("--q", "0");
        return;
      }
      const next = nextLayer(el);
      const vh = window.innerHeight;
      const q = next ? Math.min(1, Math.max(0, 1 - next.getBoundingClientRect().top / vh)) : 0;
      el.style.setProperty("--q", q.toFixed(4));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(cover);
    };
    const onResize = () => {
      pin();
      schedule();
    };

    let focusFrame = 0;
    const onFocusIn = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      cancelAnimationFrame(focusFrame);
      focusFrame = requestAnimationFrame(() => {
        const next = nextLayer(el);
        if (!next) return;
        const overlap = target.getBoundingClientRect().bottom + FOCUS_CLEARANCE_PX - next.getBoundingClientRect().top;
        if (overlap > 0) scrollByInstant(-overlap);
      });
    };

    pin();
    cover();

    el.addEventListener("focusin", onFocusIn);

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize);
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(onResize);
    observer?.observe(el);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
      observer?.disconnect();
      el.removeEventListener("focusin", onFocusIn);
      cancelAnimationFrame(focusFrame);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return (
    <div ref={ref} data-layer style={{ zIndex: level }} className={cn("stack-layer sticky top-0", className)}>
      <div className="stack-inner">{children}</div>
      <div aria-hidden className="stack-dim" />
    </div>
  );
}
