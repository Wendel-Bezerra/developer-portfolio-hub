import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { useI18n } from "@/i18n/I18nProvider";
import { privacyPathFor } from "@/i18n/routes";
import { applyConsent, onConsentOpen, setConsent, useConsent } from "@/lib/consent";

const FIRST_VISIT_DELAY_MS = 3500;
const BUTTON =
  "mono min-h-11 flex-1 border-2 border-foreground px-4 text-xs uppercase tracking-[0.12em] transition-transform duration-150 ease-out-strong active:scale-[0.97]";

export function ConsentBanner() {
  const { lang, t } = useI18n();
  const consent = useConsent();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    applyConsent();
    return onConsentOpen(() => setOpen(true));
  }, []);

  useEffect(() => {
    if (consent !== null) return;
    const timer = window.setTimeout(() => setOpen(true), FIRST_VISIT_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [consent]);

  if (!open) return null;

  const choose = (value: "granted" | "denied") => {
    setConsent(value);
    setOpen(false);
  };

  return (
    <section
      aria-label={t("consent.label")}
      className="fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-20 animate-fade-in border-2 border-foreground bg-background p-5 text-foreground md:inset-x-auto md:left-6 md:max-w-sm"
    >
      <p className="text-[15px] leading-[1.6] text-body">
        {t("consent.text")}{" "}
        <Link to={privacyPathFor(lang)} className="link-line whitespace-nowrap text-foreground">
          {t("consent.more")}
        </Link>
      </p>
      <div className="mt-4 flex gap-3">
        <button type="button" onClick={() => choose("denied")} className={BUTTON}>
          {t("consent.decline")}
        </button>
        <button type="button" onClick={() => choose("granted")} className={`${BUTTON} bg-foreground text-background`}>
          {t("consent.accept")}
        </button>
      </div>
    </section>
  );
}
