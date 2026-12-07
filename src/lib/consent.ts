import { useSyncExternalStore } from "react";

export type Consent = "granted" | "denied" | null;

type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[][] };

declare global {
  interface Window {
    clarity?: ClarityFn;
  }
}

const STORAGE_KEY = "consent-analytics";
const CHANGE_EVENT = "consent-change";
const OPEN_EVENT = "consent-open";
const CLARITY_ID = "zpe581bss6";
const PRODUCTION_HOST = /(^|\.)wendelcb\.dev$/;

let clarityLoaded = false;

function read(): Consent {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

function loadClarity() {
  if (clarityLoaded || !PRODUCTION_HOST.test(window.location.hostname)) return;
  clarityLoaded = true;

  const queue: ClarityFn = (...args) => {
    (queue.q = queue.q || []).push(args);
  };
  window.clarity = window.clarity || queue;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${CLARITY_ID}`;
  document.head.appendChild(script);
}

export function applyConsent() {
  if (read() === "granted") loadClarity();
}

export function setConsent(value: Exclude<Consent, null>) {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    return;
  }
  if (value === "granted") {
    loadClarity();
    window.clarity?.("consent");
  } else {
    window.clarity?.("consent", false);
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function openConsent() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onConsentOpen(handler: () => void) {
  window.addEventListener(OPEN_EVENT, handler);
  return () => window.removeEventListener(OPEN_EVENT, handler);
}

function subscribe(handler: () => void) {
  window.addEventListener(CHANGE_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(CHANGE_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

export function useConsent(): Consent {
  return useSyncExternalStore(subscribe, read, () => null);
}
