import { useState, type CSSProperties } from "react";
import { Link, useLocation } from "react-router-dom";

import { MANGA_ART } from "@/data/mangaPanels";
import { PROFILE } from "@/data/profile";
import { useI18n } from "@/i18n/I18nProvider";
import { LANGS, pathFor, routeKeyFor } from "@/i18n/routes";
import type { Lang } from "@/i18n/translations";
import { SECTION_IDS, SECTION_ORDER, type SectionKey } from "@/sections/anchors";
import { cn } from "@/lib/utils";

const LANG_NAMES: Record<Lang, string> = { pt: "Português", en: "English", es: "Español" };
const SMALL = "mono text-xs text-white/60";
const SMALL_LINK = "mono inline-flex min-h-11 items-center text-[13px] text-white underline-offset-4 hover:underline";

const item = (i: number) => ({ "--i": i }) as CSSProperties;

export function NavMenu({
  id,
  open,
  activeId,
  onClose,
}: {
  id: string;
  open: boolean;
  activeId: string | null;
  onClose: () => void;
}) {
  const { lang, t } = useI18n();
  const location = useLocation();
  const [hovered, setHovered] = useState<SectionKey | null>(null);

  const routeKey = routeKeyFor(location.pathname) ?? "home";
  const activeKey = SECTION_ORDER.find((key) => SECTION_IDS[key] === activeId) ?? null;
  const shown = hovered ?? activeKey;

  return (
    <>
      <div aria-hidden data-open={open} className="nav-scrim fixed inset-0 z-30 bg-black" onClick={onClose} />

      <div
        id={id}
        role="dialog"
        aria-modal="true"
        aria-label={t("nav.menuAria")}
        data-open={open}
        data-lenis-prevent
        {...{ inert: open ? undefined : "" }}
        className="nav-menu on-ink fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-black text-white"
      >
        <div className="grid min-h-full grid-cols-1 grid-rows-[1fr_auto] gap-y-10 px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[calc(var(--header-h)+1.5rem)] md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:px-14 md:pt-[calc(var(--header-h)+0.5rem)]">
          <div className="nav-menu-item order-2 flex flex-col gap-3 md:order-none md:justify-center" style={item(4)}>
            <div>
              <p className={SMALL}>{t("nav.contact")}</p>
              <a href={`mailto:${PROFILE.email}`} onClick={onClose} className={cn(SMALL_LINK, "break-all")}>
                {PROFILE.email} ↗
              </a>
            </div>
            <div>
              <p className={SMALL}>{t("nav.resume")}</p>
              <a href={PROFILE.resume} target="_blank" rel="noopener noreferrer" className={SMALL_LINK}>
                PDF ↗
              </a>
            </div>
          </div>

          <nav aria-label={t("nav.navigation")} className="order-1 md:order-none">
            <p className={cn(SMALL, "nav-menu-item mb-6 uppercase tracking-[0.12em] md:mb-8")} style={item(0)}>
              {t("nav.navigation")}
            </p>
            <ul className="group/nav flex flex-col" onMouseLeave={() => setHovered(null)}>
              {SECTION_ORDER.map((key, i) => (
                <li key={key} className="nav-menu-item" style={item(i + 1)}>
                  <Link
                    to={`${pathFor(lang, "home")}#${SECTION_IDS[key]}`}
                    onClick={onClose}
                    onMouseEnter={() => setHovered(key)}
                    aria-current={key === activeKey ? "true" : undefined}
                    className="nav-menu-link inline-flex items-baseline gap-3 font-display text-[clamp(3.75rem,9vw,6.5rem)] font-medium leading-[1.05] tracking-[-0.03em]"
                  >
                    {t(`nav.${key}`)}
                    {key === activeKey && <span aria-hidden className="h-[0.14em] w-[0.14em] self-center bg-white" />}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-menu-item order-3 flex items-end gap-x-6 md:order-none" style={item(5)}>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className={SMALL_LINK}>
              GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className={SMALL_LINK}>
              LinkedIn
            </a>
          </div>

          <div className="nav-menu-item order-4 flex items-end justify-between gap-6 md:order-none" style={item(5)}>
            <ul aria-label={t("nav.language")} className="flex gap-x-5">
              {LANGS.map((code) => (
                <li key={code}>
                  <Link
                    to={`${pathFor(code, routeKey)}${location.search}`}
                    onClick={onClose}
                    lang={code}
                    aria-current={code === lang ? "true" : undefined}
                    className={cn(SMALL_LINK, code !== lang && "text-white/60 hover:text-white")}
                  >
                    {LANG_NAMES[code]}
                  </Link>
                </li>
              ))}
            </ul>

            <div aria-hidden className="relative hidden aspect-[4/5] w-44 shrink-0 overflow-hidden border border-white/30 md:block lg:w-56">
              <img src={MANGA_ART.hero.src} alt="" className="absolute inset-0 h-full w-full object-cover grayscale" />
              {SECTION_ORDER.map((key) => (
                <img
                  key={key}
                  src={MANGA_ART[key].src}
                  alt=""
                  loading="lazy"
                  style={{ objectPosition: MANGA_ART[key].position }}
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover grayscale transition-opacity duration-300 ease-out-strong",
                    shown === key ? "opacity-100" : "opacity-0",
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
