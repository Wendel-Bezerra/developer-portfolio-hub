import { Reveal } from "@/components/Reveal";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { useI18n } from "@/i18n/I18nProvider";

export function ProjectsSection() {
  const { t } = useI18n();

  return (
    <>
      <ul className="flex flex-col border-t border-foreground">
        {PROJECTS.map((project, i) => (
          <li key={project.key}>
            <Reveal delay={Math.min(i, 5) * 50}>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="ink-row -mx-4 grid grid-cols-1 gap-2 border-b border-foreground px-4 py-6 text-body sm:grid-cols-[72px_1fr_auto] lg:grid-cols-[240px_1fr_auto] lg:gap-12 sm:items-baseline sm:gap-6"
              >
                <span className="mono text-xs text-dim">{project.year}</span>

                <span className="flex flex-col gap-1.5 [&>*]:transition-none">
                  <span className="font-display text-2xl font-medium leading-tight tracking-[-0.01em] ink-row-title text-foreground md:text-[32px]">
                    {t(`projects.items.${project.key}.title`)}
                  </span>
                  <span className="max-w-[640px] text-base leading-[1.65]">
                    {t(`projects.items.${project.key}.description`)}
                  </span>
                  <span className="mono text-xs opacity-80">{project.tech}</span>
                </span>

                <span className="mono mt-1 text-[13px] text-foreground sm:col-start-3 sm:mt-0">
                  {t(`projects.kinds.${project.kind}`)} ↗
                </span>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal>
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="link-line mono mt-5 inline-flex min-h-11 items-center text-[13px]"
        >
          {t("projects.moreOnGithub")} ↗
        </a>
      </Reveal>
    </>
  );
}
