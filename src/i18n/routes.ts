import type { Lang } from "./translations";

export type RouteKey = "home" | "about" | "projects" | "contact";

export const ROUTES: Record<Lang, Record<RouteKey, string>> = {
  pt: { home: "/", about: "/sobre", projects: "/projetos", contact: "/contato" },
  en: { home: "/en", about: "/en/about", projects: "/en/projects", contact: "/en/contact" },
  es: { home: "/es", about: "/es/sobre", projects: "/es/proyectos", contact: "/es/contact" },
};

export const PRIVACY_ROUTES: Record<Lang, string> = {
  pt: "/privacidade",
  en: "/en/privacy",
  es: "/es/privacidad",
};

export const LANGS: Lang[] = ["pt", "en", "es"];

export function privacyPathFor(lang: Lang): string {
  return PRIVACY_ROUTES[lang];
}

export function switchPath(pathname: string, lang: Lang): string {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (Object.values(PRIVACY_ROUTES).includes(normalized)) return PRIVACY_ROUTES[lang];
  return ROUTES[lang][routeKeyFor(pathname) ?? "home"];
}

export function pathFor(lang: Lang, key: RouteKey): string {
  return ROUTES[lang][key];
}

export function routeKeyFor(pathname: string): RouteKey | null {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;

  for (const lang of LANGS) {
    for (const [key, path] of Object.entries(ROUTES[lang]) as [RouteKey, string][]) {
      if (path === normalized) return key;
    }
  }
  return null;
}

export function nextLang(lang: Lang): Lang {
  return lang === "pt" ? "en" : lang === "en" ? "es" : "pt";
}
