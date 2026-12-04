import aboutSrc from "@/assets/manga/about.jpg";
import contactSrc from "@/assets/manga/contact.jpg";
import heroSrc from "@/assets/manga/hero.jpg";
import projectsSrc from "@/assets/manga/projects.jpg";

export type MangaArt = {
  src: string;
  width: number;
  height: number;
  mobileAspect: string;
  position: string;
  credit: string;
};

export const MANGA_ART = {
  hero: {
    src: heroSrc,
    width: 704,
    height: 1252,
    mobileAspect: "704 / 1252",
    position: "50% 50%",
    credit: "Kokou no Hito © Shin-ichi Sakamoto / Shueisha",
  },
  about: {
    src: aboutSrc,
    width: 736,
    height: 736,
    mobileAspect: "1 / 1",
    position: "50% 50%",
    credit: "Hajime no Ippo © George Morikawa / Kodansha",
  },
  projects: {
    src: projectsSrc,
    width: 735,
    height: 1183,
    mobileAspect: "4 / 5",
    position: "50% 20%",
    credit: "Kokou no Hito © Shin-ichi Sakamoto / Shueisha",
  },
  contact: {
    src: contactSrc,
    width: 764,
    height: 1200,
    mobileAspect: "4 / 5",
    position: "50% 12%",
    credit: "Vagabond © Takehiko Inoue / Kodansha",
  },
} as const satisfies Record<string, MangaArt>;

export const MANGA_CREDITS = Array.from(new Set(Object.values(MANGA_ART).map((art) => art.credit)));
