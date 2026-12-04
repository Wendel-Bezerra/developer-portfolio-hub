import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { setSmoothScroll } from "@/lib/smoothScroll";

export function SmoothScroll() {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const lenis = new Lenis({ autoRaf: true, lerp: 0.09 });
    setSmoothScroll(lenis);

    return () => {
      setSmoothScroll(null);
      lenis.destroy();
    };
  }, [reduced]);

  return null;
}
