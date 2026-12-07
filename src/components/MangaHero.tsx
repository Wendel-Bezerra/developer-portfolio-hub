import { Link } from "react-router-dom";

import { HeroPetals } from "@/components/HeroPetals";
import { MANGA_ART } from "@/data/mangaPanels";

const art = MANGA_ART.hero;

type HeroLink = { to: string; label: string };

export function MangaHero({
  name,
  role,
  location,
  links,
  navLabel,
}: {
  name: string;
  role: string;
  location: string;
  links: HeroLink[];
  navLabel: string;
}) {
  const words = name.split(" ");

  return (
    <section
      id="home"
      className="on-ink relative isolate h-[100svh] min-h-[560px] overflow-hidden bg-black text-white lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]"
    >
      <div className="relative z-10 flex flex-col px-6 pt-[calc(var(--header-h)+1.25rem)] [container-type:inline-size] md:px-14 lg:justify-end lg:pb-14 lg:pr-8 lg:pt-0">
        <h1 className="font-display text-[clamp(2.75rem,11.5vw,5rem)] font-medium leading-none tracking-[-0.02em] lg:text-[clamp(3rem,29cqw,10rem)] lg:leading-[0.92]">
          {words.map((word, i) => (
            <span
              key={`${word}-${i}`}
              className="-mb-[0.16em] inline-block overflow-hidden pb-[0.16em] align-bottom lg:block"
            >
              <span
                className="inline-block animate-rise motion-reduce:animate-fade-in"
                style={{ animationDelay: `${200 + i * 90}ms` }}
              >
                {word}
                {i < words.length - 1 ? "\u00A0" : ""}
              </span>
            </span>
          ))}
        </h1>
        <p
          className="mono mt-4 animate-fade-in text-sm uppercase tracking-[0.16em] text-white/85 lg:hidden"
          style={{ animationDelay: "650ms" }}
        >
          {role}
        </p>
      </div>

      <div aria-hidden className="hero-drift absolute inset-0 -z-20 lg:static lg:z-0 lg:h-[100svh] lg:min-h-[560px] lg:aspect-[704/1252]">
        <img
          src={art.src}
          width={art.width}
          height={art.height}
          alt=""
          decoding="async"
          draggable={false}
          {...{ fetchpriority: "high" }}
          className="hero-art h-full w-full animate-hero-art-in object-cover motion-reduce:animate-fade-in"
        />
      </div>
      <HeroPetals />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[55%] bg-gradient-to-b from-black via-black/70 to-transparent lg:hidden"
      />

      <div
        className="relative z-10 hidden animate-fade-in flex-col items-end justify-end pb-14 pl-8 pr-14 text-right lg:flex"
        style={{ animationDelay: "650ms" }}
      >
        <p className="mono text-sm uppercase tracking-[0.16em]">{role}</p>
        <p className="mono mt-2 text-xs uppercase tracking-[0.16em] text-white/70">{location}</p>

        <nav aria-label={navLabel} className="mt-10">
          <ul className="flex flex-col items-end">
            {links.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="inline-block py-1 font-display text-[clamp(2rem,3.2vw,3.25rem)] font-medium leading-[1.1] tracking-[-0.02em] decoration-2 underline-offset-[6px] hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
