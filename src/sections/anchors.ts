import type { RouteKey } from "@/i18n/routes";

export type SectionKey = Exclude<RouteKey, "home">;

export const SECTION_IDS: Record<SectionKey, string> = {
  about: "about",
  projects: "projects",
  contact: "contact",
};

export const SECTION_ORDER: SectionKey[] = ["about", "projects", "contact"];
