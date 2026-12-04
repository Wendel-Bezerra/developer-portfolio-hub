import { MANGA_CREDITS } from "@/data/mangaPanels";
import { useI18n } from "@/i18n/I18nProvider";

export function Footer() {
  const { t } = useI18n();
  const year = String(new Date().getFullYear());

  return (
    <footer className="mono border-t border-foreground px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-6 text-xs text-dim md:px-14">
      <div className="flex items-center justify-between">
        <span>{t("footer.copyright", { year })}</span>
        <span>{t("meta.location")}</span>
      </div>
      <p className="mt-4 leading-[1.7]">
        {t("footer.art")}: {MANGA_CREDITS.join(" · ")}
      </p>
    </footer>
  );
}
