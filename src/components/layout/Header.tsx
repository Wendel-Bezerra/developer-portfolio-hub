import { useCallback, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { LogoMark } from "@/components/LogoMark";
import { NavMenu } from "@/components/layout/NavMenu";
import { PROFILE } from "@/data/profile";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useI18n } from "@/i18n/I18nProvider";
import { nextLang, pathFor, routeKeyFor } from "@/i18n/routes";
import { lockScroll } from "@/lib/smoothScroll";
import { SECTION_IDS, SECTION_ORDER } from "@/sections/anchors";
import { cn } from "@/lib/utils";

const SECTION_ELEMENT_IDS = SECTION_ORDER.map((key) => SECTION_IDS[key]);
const HEADER_MID_PX = 32;
const MENU_ID = "site-menu";

const NAV_ITEM =
  "mono grid min-h-11 min-w-11 place-items-center whitespace-nowrap px-1.5 text-[11px] uppercase tracking-[0.06em] decoration-2 sm:tracking-[0.12em] underline-offset-[6px] hover:underline sm:px-3 sm:text-xs";

function useOverInk() {
  const [overInk, setOverInk] = useState(
    () => typeof document !== "undefined" && !!document.getElementById("home"),
  );

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const hero = document.getElementById("home");
      const firstPage =
        document.querySelector<HTMLElement>("[data-page-anchor]");
      setOverInk(
        !!hero &&
          (!firstPage || firstPage.getBoundingClientRect().top > HEADER_MID_PX),
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return overInk;
}

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const { lang, t } = useI18n();
  const overInk = useOverInk();
  const activeId = useActiveSection(SECTION_ELEMENT_IDS);

  const [open, setOpen] = useState(false);

  const setMenu = useCallback((next: boolean) => {
    lockScroll(next);
    setOpen(next);
  }, []);

  useEffect(() => {
    if (!open) return;

    const outside = document.querySelectorAll<HTMLElement>("main, footer");
    outside.forEach((el) => el.setAttribute("inert", ""));
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      outside.forEach((el) => el.removeAttribute("inert"));
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, setMenu]);

  useEffect(() => () => lockScroll(false), []);

  const ink = overInk || open;

  const handleLanguageToggle = () => {
    const key = routeKeyFor(location.pathname) ?? "home";
    navigate(`${pathFor(nextLang(lang), key)}${location.search}`);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 flex h-[var(--header-h)] items-center justify-between border-b px-6 pt-[env(safe-area-inset-top)] transition-[background-color,border-color,color] duration-200 md:px-14",
          ink
            ? "on-ink border-transparent bg-transparent text-white"
            : "border-foreground bg-background text-foreground",
        )}
      >
        <Link
          to={pathFor(lang, "home")}
          onClick={() => setMenu(false)}
          aria-label={t("nav.home")}
          className="flex min-h-11 min-w-11 items-center gap-3"
        >
          <LogoMark className="h-[26px] w-[26px] md:h-[30px] md:w-[30px]" />
          <span className="mono hidden text-xs sm:inline md:text-[13px]">
            {PROFILE.handle}
          </span>
        </Link>

        <div className="-mr-2 flex items-center sm:-mr-3">
          <button
            type="button"
            onClick={handleLanguageToggle}
            aria-label={t("nav.langAria")}
            className={cn(
              NAV_ITEM,
              "transition-transform duration-150 ease-out-strong active:scale-[0.97]",
              open && "invisible",
            )}
          >
            {lang}
          </button>
          <button
            type="button"
            onClick={() => setMenu(!open)}
            aria-expanded={open}
            aria-controls={MENU_ID}
            className={cn(
              NAV_ITEM,
              "ml-1 grid-flow-col gap-2.5 transition-transform duration-150 ease-out-strong active:scale-[0.97] sm:ml-3",
            )}
          >
            {open ? t("nav.close") : t("nav.menu")}
            <span aria-hidden data-open={open} className="menu-icon" />
          </button>
        </div>
      </header>
      <NavMenu
        id={MENU_ID}
        open={open}
        activeId={activeId}
        onClose={() => setMenu(false)}
      />
    </>
  );
}
