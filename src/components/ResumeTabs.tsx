import { useRef, useState, type KeyboardEvent } from "react";

import { EXPERIENCE, PROFILE } from "@/data/profile";
import { useI18n } from "@/i18n/I18nProvider";
import type { Lang } from "@/i18n/translations";
import { cn } from "@/lib/utils";

const LOCALES: Record<Lang, string> = { pt: "pt-BR", en: "en-US", es: "es-ES" };
const TABS = ["experience", "education"] as const;
type Tab = (typeof TABS)[number];

function formatMonth(value: string, lang: Lang) {
  const [year, month] = value.split("-").map(Number);
  return new Intl.DateTimeFormat(LOCALES[lang], { month: "short", year: "numeric" }).format(
    new Date(year, month - 1),
  );
}

export function ResumeTabs() {
  const { lang, t } = useI18n();
  const [tab, setTab] = useState<Tab>("experience");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const next = (TABS.indexOf(tab) + (e.key === "ArrowRight" ? 1 : -1) + TABS.length) % TABS.length;
    setTab(TABS[next]);
    tabRefs.current[next]?.focus();
  };

  const active = TABS.indexOf(tab);

  return (
    <div>
      <div role="tablist" aria-label={t("about.resumeTitle")} onKeyDown={onKeyDown} className="relative mb-6 inline-flex border-b border-foreground">
        {TABS.map((key, i) => (
          <button
            key={key}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            id={`resume-tab-${key}`}
            role="tab"
            type="button"
            aria-selected={tab === key}
            aria-controls={`resume-panel-${key}`}
            tabIndex={tab === key ? 0 : -1}
            onClick={() => setTab(key)}
            className={cn(
              "mono min-h-11 w-32 pb-2.5 text-left text-[13px] uppercase tracking-[0.12em] transition-colors duration-150",
              tab === key ? "font-semibold text-foreground" : "text-dim hover:text-foreground",
            )}
          >
            {t(`about.tabs.${key}`)}
          </button>
        ))}
        <span
          aria-hidden
          className="absolute -bottom-px left-0 h-[3px] w-32 bg-foreground transition-transform duration-200 ease-out-strong motion-reduce:transition-none"
          style={{ transform: `translateX(${active * 100}%)` }}
        />
      </div>

      {tab === "experience" ? (
        <ol id="resume-panel-experience" role="tabpanel" aria-labelledby="resume-tab-experience" className="flex flex-col gap-8">
          {EXPERIENCE.map((job) => (
            <li key={job.company}>
              <p className="mb-3 font-display text-2xl font-medium tracking-[-0.01em] text-foreground">{job.company}</p>
              <ol className="flex flex-col gap-4 border-l border-border pl-5">
                {job.roles.map((role) => (
                  <li key={role.key} className="relative">
                    <span
                      aria-hidden
                      className={cn(
                        "absolute -left-[24px] top-[9px] h-[7px] w-[7px] rounded-full border border-foreground",
                        role.end === null ? "bg-foreground" : "bg-background",
                      )}
                    />
                    <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-base text-body">
                      {t(`about.jobs.${role.key}`)}
                      {role.promoted && (
                        <span className="mono text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground">
                          ↑ {t("about.promoted")}
                        </span>
                      )}
                    </p>
                    <p className="mono mt-1 text-xs text-dim">
                      {formatMonth(role.start, lang)} — {role.end ? formatMonth(role.end, lang) : t("about.present")}
                    </p>
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ol>
      ) : (
        <div id="resume-panel-education" role="tabpanel" aria-labelledby="resume-tab-education" className="flex flex-col gap-6">
          <div>
            <p className="mb-1 font-display text-2xl font-medium tracking-[-0.01em] text-foreground">{t("about.education.degree")}</p>
            <p className="text-base text-body">{t("about.education.school")}</p>
            <p className="mono mt-1 text-xs text-dim">{t("about.education.status")}</p>
          </div>
          <div>
            <p className="mb-1 text-base text-body">{t("about.education.certTitle")}</p>
            <p className="mono text-xs text-dim">{t("about.education.certMeta")}</p>
          </div>
        </div>
      )}

      <a
        href={PROFILE.resume}
        target="_blank"
        rel="noopener noreferrer"
        className="link-line mono mt-6 inline-flex min-h-11 items-center text-[13px]"
      >
        {t("about.fullResume")} ↗
      </a>
    </div>
  );
}
