import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";

import { RollText } from "@/components/RollText";
import { MANGA_CREDITS } from "@/data/mangaPanels";
import { PROFILE } from "@/data/profile";
import { useI18n } from "@/i18n/I18nProvider";
import { pathFor, privacyPathFor } from "@/i18n/routes";
import { openConsent } from "@/lib/consent";
import { scrollByInstant } from "@/lib/smoothScroll";
import { SECTION_IDS, SECTION_ORDER } from "@/sections/anchors";
import { cn } from "@/lib/utils";

const WORDMARK = "Wendel Bezerra";
const LINK = "inline-flex min-h-11 items-center text-lg text-white/70 transition-colors duration-150 hover:text-white md:min-h-9 md:text-xl";

function Column({ index, label, className, children }: { index: number; label: string; className?: string; children: ReactNode }) {
  return (
    <div className={cn("flex flex-col", className)}>
      <p className="mono mb-3 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-white/60">
        <span className="grid h-5 min-w-5 place-items-center bg-white/15 px-1">{index}</span>
        <span className="bg-white/15 px-2 leading-5">{label}</span>
      </p>
      {children}
    </div>
  );
}

export function Footer() {
  const { lang, t } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);
  const year = String(new Date().getFullYear());

  useEffect(() => {
    const el = ref.current;
    const main = el?.previousElementSibling;
    if (!el || !main) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      setRevealed(main.getBoundingClientRect().bottom < window.innerHeight - 1);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onFocusIn = (event: FocusEvent) => {
      if (!(event.target instanceof HTMLElement)) return;
      const hidden = main.getBoundingClientRect().bottom - event.target.getBoundingClientRect().top;
      if (hidden > 0) scrollByInstant(document.documentElement.scrollHeight);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    el.addEventListener("focusin", onFocusIn);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      el.removeEventListener("focusin", onFocusIn);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <footer
      ref={ref}
      data-revealed={revealed}
      className="site-footer on-ink z-0 flex flex-col overflow-hidden bg-black pt-12 text-white md:pt-20"
    >
      <div className="grid grid-cols-2 gap-x-6 gap-y-8 px-6 md:grid-cols-[1fr_1fr_2fr] md:px-14">
        <Column index={1} label={t("nav.menu")}>
          {SECTION_ORDER.map((key) => (
            <Link key={key} to={`${pathFor(lang, "home")}#${SECTION_IDS[key]}`} className={LINK}>
              <RollText text={t(`nav.${key}`)} />
            </Link>
          ))}
        </Column>

        <Column index={2} label={t("nav.socials")}>
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className={LINK}>
            <RollText text="GitHub" />
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className={LINK}>
            <RollText text="LinkedIn" />
          </a>
          <a href={PROFILE.resume} target="_blank" rel="noopener noreferrer" className={LINK}>
            <RollText text={t("nav.resume")} />
          </a>
        </Column>

        <Column index={3} label={t("nav.contact")} className="col-span-2 md:col-span-1 md:items-end md:text-right">
          <a href={`mailto:${PROFILE.email}`} className={cn(LINK, "break-all")}>
            <RollText text={PROFILE.email} />
          </a>
          <p className="flex min-h-11 items-center text-lg text-white/70 md:min-h-9 md:text-xl">{t("meta.location")}</p>
        </Column>
      </div>

      <div aria-hidden className="marquee mt-auto select-none pt-10 font-display font-medium leading-[0.86] tracking-[-0.03em]">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <span key={copy} className="flex shrink-0">
              {[0, 1, 2].map((n) => (
                <span key={n} className="whitespace-nowrap pr-[0.32em]">
                  {WORDMARK}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <div className="mono flex flex-col gap-2 px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-6 text-[11px] leading-[1.7] text-white/60 md:flex-row md:items-end md:justify-between md:px-14">
        <span className="flex flex-wrap items-center gap-x-5">
          <span>{t("footer.copyright", { year })}</span>
          <Link to={privacyPathFor(lang)} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-white hover:underline md:min-h-0">
            {t("footer.privacy")}
          </Link>
          <button type="button" onClick={openConsent} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-white hover:underline md:min-h-0">
            {t("footer.cookies")}
          </button>
        </span>
        <span className="md:max-w-[60%] md:text-right">
          {t("footer.art")}: {MANGA_CREDITS.join(" · ")}
        </span>
      </div>
    </footer>
  );
}
