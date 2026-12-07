import type { ReactNode } from "react";

import { CopyButton } from "@/components/CopyButton";
import { ResumeTabs } from "@/components/ResumeTabs";
import { Reveal } from "@/components/Reveal";
import { LuffyDog } from "@/components/SectionMascots";
import { PROFILE, STACK } from "@/data/profile";
import { useI18n } from "@/i18n/I18nProvider";

const SERVICES = ["sites", "chatbots", "rag", "automation", "motion", "branding"] as const;

const EXTERNAL_LINK = "link-line mono inline-flex min-h-11 items-center text-[13px]";

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Reveal>
      <div className="grid gap-4 border-t border-foreground py-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12">
        <h3 className="mono text-[13px] uppercase tracking-[0.12em] text-dim">{label}</h3>
        <div className="min-w-0">{children}</div>
      </div>
    </Reveal>
  );
}

export function AboutSection() {
  const { t } = useI18n();

  return (
    <>
      <Reveal>
        <p className="mb-14 max-w-4xl font-display text-[1.75rem] leading-[1.3] tracking-[-0.01em] md:mb-20 md:text-[2.75rem] md:leading-[1.2]">
          {t("about.p1Prefix")}
          {t("about.p1Highlight")}
          {t("about.p1Suffix")}
        </p>
      </Reveal>

      <Row label={t("about.servicesTitle")}>
        <ul className="grid gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-3">
          {SERVICES.map((key) => (
            <li key={key}>
              <p className="mb-2 font-display text-2xl font-medium leading-tight tracking-[-0.01em]">
                {t(`about.services.${key}.title`)}
              </p>
              <p className="text-base leading-[1.65] text-body">{t(`about.services.${key}.desc`)}</p>
            </li>
          ))}
        </ul>
      </Row>

      <Row label={t("about.personalTitle")}>
        <div className="flex max-w-2xl flex-col gap-3 text-base leading-[1.8] text-body">
          <p>
            {t("about.personal.agePre")}
            <strong className="font-semibold text-foreground">{t("about.personal.ageHl")}</strong>
            {t("about.personal.agePost")}
          </p>
          <p>
            {t("about.personal.dogPre")}
            <strong className="font-semibold text-foreground">{t("about.personal.dogHl")}</strong>
            <span className="whitespace-nowrap">
              {t("about.personal.dogPost")}
              <LuffyDog className="text-[1.6em]" />
            </span>
          </p>
          <p>
            {t("about.personal.boxPre")}
            <strong className="font-semibold text-foreground">{t("about.personal.boxHl")}</strong>
            {t("about.personal.boxPost")}
          </p>
        </div>
      </Row>

      <Row label={t("about.resumeTitle")}>
        <ResumeTabs />
      </Row>

      <Row label={t("about.stackTitle")}>
        <dl className="flex flex-col gap-5">
          {STACK.map((group) => (
            <div key={group.key} className="grid gap-1 sm:grid-cols-[180px_1fr] sm:gap-6">
              <dt className="mono text-[13px] text-dim">{t(`about.stack.${group.key}`)}</dt>
              <dd className="mono text-[13px] leading-[1.9] text-foreground">{group.items}</dd>
            </div>
          ))}
        </dl>
      </Row>

      <Row label={t("about.contactTitle")}>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <a
            href={`mailto:${PROFILE.email}`}
            className="link-line inline-flex min-h-11 items-center break-all font-display text-2xl font-medium tracking-[-0.01em] md:text-4xl"
          >
            {PROFILE.email}
          </a>
          <CopyButton text={PROFILE.email} />
        </div>

        <div className="mt-4 flex flex-wrap gap-x-6">
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className={EXTERNAL_LINK}>
            GitHub ↗
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className={EXTERNAL_LINK}>
            LinkedIn ↗
          </a>
          <a href={PROFILE.resume} target="_blank" rel="noopener noreferrer" className={EXTERNAL_LINK}>
            {t("nav.resume")} ↗
          </a>
        </div>
      </Row>
    </>
  );
}
