import { Reveal } from "@/components/Reveal";
import { PROFILE } from "@/data/profile";
import { PROJECTS, type Project } from "@/data/projects";
import { useI18n } from "@/i18n/I18nProvider";

const ROW =
  "-mx-4 grid grid-cols-1 gap-y-2 border-b border-foreground px-4 py-6 text-body sm:grid-cols-[72px_1fr_auto] sm:items-baseline sm:gap-x-6 lg:grid-cols-[240px_1fr_auto] lg:gap-x-12";

function ProjectBody({ project }: { project: Project }) {
  const { t } = useI18n();

  return (
    <>
      <span className="mono text-xs text-dim">{project.year}</span>

      <span className="flex flex-col gap-1.5 [&>*]:transition-none">
        <span className="ink-row-title font-display text-2xl font-medium leading-tight tracking-[-0.01em] text-foreground md:text-[32px]">
          {t(`projects.items.${project.key}.title`)}
        </span>
        <span className="max-w-[640px] text-base leading-[1.65]">
          {t(`projects.items.${project.key}.description`)}
        </span>
        <span className="mono text-xs opacity-80">{project.tech}</span>
      </span>

      <span className="mono mt-1 text-[13px] text-foreground sm:col-start-3 sm:mt-0">
        {t(`projects.kinds.${project.kind}`)}
        {project.url ? " ↗" : ""}
      </span>
    </>
  );
}

export function ProjectsSection() {
  const { t } = useI18n();

  return (
    <>
      <ul className="flex flex-col border-t border-foreground">
        {PROJECTS.map((project, i) => (
          <li key={project.key}>
            <Reveal delay={Math.min(i, 5) * 50}>
              {project.url ? (
                <a href={project.url} target="_blank" rel="noopener noreferrer" className={`ink-row ${ROW}`}>
                  <ProjectBody project={project} />
                </a>
              ) : (
                <div className={ROW}>
                  <ProjectBody project={project} />

                  {project.shots && (
                    <div className="mt-4 grid gap-4 sm:col-span-2 sm:col-start-2 md:grid-cols-2 lg:gap-6">
                      {project.shots.map((shot) => {
                        const label = `${t(`projects.items.${project.key}.title`)}, ${t(`projects.shots.${shot.key}`).toLowerCase()}`;
                        return (
                          <figure key={shot.key} className="flex flex-col gap-2">
                            <a
                              href={shot.src}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block border-2 border-foreground"
                            >
                              <img
                                src={shot.src}
                                width={shot.width}
                                height={shot.height}
                                alt={label}
                                loading="lazy"
                                decoding="async"
                                className="block h-auto w-full"
                              />
                            </a>
                            <figcaption className="mono text-xs text-dim">{t(`projects.shots.${shot.key}`)}</figcaption>
                          </figure>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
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
