import { useEffect, useRef, useState } from "react";

import { MorphLabel } from "@/components/MorphLabel";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";

export function CopyButton({ text, className }: { text: string; className?: string }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number>();

  useEffect(() => () => window.clearTimeout(timeoutRef.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;
    }
    setCopied(true);
    window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={t("meta.copyAria")}
      className={cn(
        "mono -m-3 inline-flex min-h-11 items-center p-3 text-[11px] uppercase tracking-[0.12em] text-dim transition-[color,transform] duration-150 ease-out-strong hover:text-foreground active:scale-[0.97]",
        copied && "font-semibold text-foreground",
        className,
      )}
    >
      <MorphLabel>{copied ? t("meta.copied") : t("meta.copy")}</MorphLabel>
      <span className="sr-only" aria-live="polite">
        {copied ? t("meta.copied") : ""}
      </span>
    </button>
  );
}
