import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { MANGA_ART } from "./data/mangaPanels";
import "./index.css";

declare global {
  interface Window {
    __preloaderDone?: () => void;
    __preloaderFont?: () => void;
  }
}

const PRELOADER_MAX_MS = 3000;

createRoot(document.getElementById("root")!).render(<App />);

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

const loadDisplayFont = async () => {
  await Promise.all([import("@fontsource-variable/crimson-pro"), import("@fontsource-variable/space-grotesk")]);
  await document.fonts.load(`500 1em "Crimson Pro Variable"`);
  window.__preloaderFont?.();
};

const loadHeroArt = () =>
  new Promise<void>((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = MANGA_ART.hero.src;
  });

const loadSecondaryFonts = () => {
  const load = () => {
    void import("@fontsource-variable/jetbrains-mono");
  };

  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(load, { timeout: 2500 });
  } else {
    window.setTimeout(load, 800);
  }
};

const start = async () => {
  const ready = Promise.all([loadDisplayFont(), loadHeroArt()]).catch(() => undefined);
  loadSecondaryFonts();

  await Promise.race([ready, wait(PRELOADER_MAX_MS)]);
  window.__preloaderDone?.();
};

void start();
