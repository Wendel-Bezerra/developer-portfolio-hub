import { Link } from "react-router-dom";

import { PageShell } from "@/components/layout/PageShell";
import { PROFILE } from "@/data/profile";
import { useI18n } from "@/i18n/I18nProvider";
import { PRIVACY } from "@/i18n/privacy";
import { pathFor } from "@/i18n/routes";
import { openConsent } from "@/lib/consent";

function withEmail(text: string) {
  const [before, after] = text.split("{email}");
  if (after === undefined) return text;
  return (
    <>
      {before}
      <a href={`mailto:${PROFILE.email}`} className="link-line break-all text-foreground">
        {PROFILE.email}
      </a>
      {after}
    </>
  );
}

const Privacy = () => {
  const { lang } = useI18n();
  const copy = PRIVACY[lang];

  return (
    <PageShell>
      <article className="mx-auto w-full max-w-3xl px-6 pb-24 pt-[calc(var(--header-h)+3.5rem)] md:px-14 md:pt-[calc(var(--header-h)+5rem)]">
        <h1 className="font-display text-[clamp(3.25rem,10vw,6.5rem)] font-medium leading-[0.95] tracking-[-0.03em]">
          {copy.title}
        </h1>
        <p className="mono mt-4 text-xs text-dim">{copy.updated}</p>
        <p className="mt-8 font-display text-2xl leading-[1.35] md:text-[1.75rem]">{copy.intro}</p>

        {copy.sections.map((section) => (
          <section key={section.title} className="mt-12 border-t border-foreground pt-6">
            <h2 className="font-display text-2xl font-medium tracking-[-0.01em] md:text-[28px]">{section.title}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-base leading-[1.75] text-body">
                {withEmail(paragraph)}
              </p>
            ))}
          </section>
        ))}

        <div className="mt-12 flex flex-col items-start gap-2 border-t border-foreground pt-6">
          <button type="button" onClick={openConsent} className="link-line mono inline-flex min-h-11 items-center text-[13px]">
            {copy.manage}
          </button>
          <Link to={pathFor(lang, "home")} className="link-line mono inline-flex min-h-11 items-center text-[13px]">
            ← {copy.back}
          </Link>
        </div>
      </article>
    </PageShell>
  );
};

export default Privacy;
