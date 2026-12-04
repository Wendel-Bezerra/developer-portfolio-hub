import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import { scrollToElement } from "@/lib/smoothScroll";

export function ScrollToHash() {
  const { hash, pathname, key } = useLocation();

  useEffect(() => {
    if (!hash) return;

    const id = decodeURIComponent(hash.replace("#", ""));
    const frame = requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) scrollToElement(el);
    });
    return () => cancelAnimationFrame(frame);
  }, [hash, pathname, key]);

  return null;
}
