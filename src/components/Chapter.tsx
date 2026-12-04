import type { ReactNode } from "react";

import { MangaPanel } from "@/components/MangaPanel";
import { StackLayer } from "@/components/StackLayer";
import type { MangaArt } from "@/data/mangaPanels";
import { cn } from "@/lib/utils";

export function Chapter({
  id,
  index,
  title,
  art,
  level,
  flip = false,
  children,
}: {
  id: string;
  index: string;
  title: string;
  art: MangaArt;
  level: number;
  flip?: boolean;
  children: ReactNode;
}) {
  return (
    <>
      <span id={id} data-page-anchor className="block h-0" />
      <StackLayer level={level} className="bg-background">
        <div className="grid h-[100svh] min-h-[560px] grid-rows-[minmax(0,1fr)_auto] gap-6 px-6 pb-8 pt-[calc(var(--header-h)+1.25rem)] md:px-14 lg:grid-cols-2 lg:grid-rows-1 lg:gap-16 lg:pb-12 lg:pt-[calc(var(--header-h)+2rem)]">
          <div
            className={cn(
              "flex min-h-0 items-center justify-center [container-type:size]",
              flip ? "lg:order-first lg:justify-start" : "lg:order-last lg:justify-end",
            )}
          >
            <MangaPanel art={art} />
          </div>

          <div className="flex min-w-0 flex-col justify-end [container-type:inline-size]">
            <p aria-hidden className="mono text-sm tracking-[0.2em] text-dim">
              {index}
            </p>
            <h2 className="mt-1 font-display text-[min(21cqw,13rem)] font-medium leading-[0.9] tracking-[-0.03em]">
              {title}
            </h2>
          </div>
        </div>

        <div className="max-w-6xl px-6 pb-16 pt-8 md:px-14 md:pb-24 md:pt-12">{children}</div>
      </StackLayer>
    </>
  );
}
