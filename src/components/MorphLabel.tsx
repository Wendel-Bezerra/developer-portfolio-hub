import { cn } from "@/lib/utils";

export function MorphLabel({ children, className }: { children: string; className?: string }) {
  return (
    <span key={children} className={cn("inline-block animate-label-in motion-reduce:animate-fade-in", className)}>
      {children}
    </span>
  );
}
