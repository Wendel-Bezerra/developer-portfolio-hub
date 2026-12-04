import { Suspense, lazy } from "react";

import { Chapter } from "@/components/Chapter";
import { MangaHero } from "@/components/MangaHero";
import { StackLayer } from "@/components/StackLayer";
import { PageShell } from "@/components/layout/PageShell";
import { MANGA_ART } from "@/data/mangaPanels";
import { PROFILE } from "@/data/profile";
import { useI18n } from "@/i18n/I18nProvider";
import { pathFor } from "@/i18n/routes";
import { AboutSection } from "@/sections/AboutSection";
import { ProjectsSection } from "@/sections/ProjectsSection";
import { SECTION_IDS, SECTION_ORDER } from "@/sections/anchors";

const ContactSection = lazy(() =>
  import("@/sections/ContactSection").then((m) => ({ default: m.ContactSection })),
);

const Index = () => {
  const { lang, t } = useI18n();

  return (
    <PageShell>
      <StackLayer level={0} className="bg-black">
        <MangaHero
          name={PROFILE.name}
          role={t("meta.role")}
          location={t("meta.location")}
          navLabel={t("nav.menuAria")}
          links={SECTION_ORDER.map((key) => ({
            to: `${pathFor(lang, "home")}#${SECTION_IDS[key]}`,
            label: t(`nav.${key}`),
          }))}
        />
      </StackLayer>

      <Chapter id={SECTION_IDS.about} index="01" title={t("nav.about")} art={MANGA_ART.about} level={1}>
        <AboutSection />
      </Chapter>

      <Chapter id={SECTION_IDS.projects} index="02" title={t("nav.projects")} art={MANGA_ART.projects} level={2} flip>
        <ProjectsSection />
      </Chapter>

      <Chapter id={SECTION_IDS.contact} index="03" title={t("nav.contact")} art={MANGA_ART.contact} level={3}>
        <Suspense fallback={<div className="min-h-[720px]" />}>
          <ContactSection />
        </Suspense>
      </Chapter>
    </PageShell>
  );
};

export default Index;
