import type { CSSProperties } from "react";

import type { MangaArt } from "@/data/mangaPanels";
import { useInView } from "@/hooks/useInView";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

export function MangaPanel({ art, className }: { art: MangaArt; className?: string }) {
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.15 });
  const reduced = usePrefersReducedMotion();
  const ratio = (art.width / art.height).toFixed(4);

  return (
    <figure
      ref={ref}
      aria-hidden
      style={{ aspectRatio: `${art.width} / ${art.height}`, width: `min(100cqw, 100cqh * ${ratio})` } as CSSProperties}
      className={cn(
        "panel overflow-hidden",
        inView ? (reduced ? "animate-fade-in" : "animate-panel-in") : "opacity-0",
        className,
      )}
    >
      <img
        src={art.src}
        width={art.width}
        height={art.height}
        alt=""
        loading="lazy"
        decoding="async"
        draggable={false}
        className="block h-full w-full object-cover mix-blend-multiply grayscale"
      />
    </figure>
  );
}
