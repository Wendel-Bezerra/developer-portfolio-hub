import { Link } from "react-router-dom";

import { PageShell } from "@/components/layout/PageShell";
import { useI18n } from "@/i18n/I18nProvider";
import { pathFor } from "@/i18n/routes";

const NotFound = () => {
  const { lang, t } = useI18n();

  return (
    <PageShell>
      <div className="flex flex-1 flex-col justify-center px-6 pb-24 pt-[calc(var(--header-h)+4rem)] md:px-14">
        <p
          aria-hidden
          className="mb-6 animate-fade-in font-display text-[clamp(6rem,24vw,16rem)] font-medium leading-[0.85] tracking-[-0.04em]"
        >
          404
        </p>

        <h1 className="mb-4 font-display text-4xl font-medium tracking-[-0.02em] md:text-[52px]">
          {t("notFound.title")}
        </h1>

        <p className="mb-8 max-w-md text-base leading-[1.8] text-body">{t("notFound.description")}</p>

        <Link to={pathFor(lang, "home")} className="link-line mono inline-flex min-h-11 w-fit items-center text-[13px]">
          ← {t("notFound.back")}
        </Link>
      </div>
    </PageShell>
  );
};

export default NotFound;
