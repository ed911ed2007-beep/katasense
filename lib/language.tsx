"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

export type Lang = "zh" | "en";

const STORAGE_KEY = "katasense-lang";

let current: Lang | null = null;
const listeners = new Set<() => void>();
let storageListenerAttached = false;

function applyDocumentLang(lang: Lang) {
  document.documentElement.lang = lang === "en" ? "en" : "zh-Hant";
}

function readStoredLang(): Lang {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "zh";
  } catch {
    return "zh";
  }
}

function getSnapshot(): Lang {
  if (current === null) current = readStoredLang();
  return current;
}

function getServerSnapshot(): Lang {
  return "zh";
}

function notify() {
  listeners.forEach(listener => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!storageListenerAttached) {
    storageListenerAttached = true;
    window.addEventListener("storage", event => {
      if (event.key === STORAGE_KEY) {
        current = event.newValue === "en" ? "en" : "zh";
        applyDocumentLang(current);
        notify();
      }
    });
  }
  return () => {
    listeners.delete(listener);
  };
}

/**
 * Shared Traditional Chinese / English state.
 * SSR and first hydration render "zh"; the stored choice is then read
 * from localStorage via useSyncExternalStore, so there is no hydration
 * mismatch. All instances share one store and the choice persists
 * across pages.
 */
export function useLanguage(): [Lang, (lang: Lang) => void] {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    applyDocumentLang(lang);
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    current = next;
    applyDocumentLang(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Persistence is best-effort; the in-page switch still applies.
    }
    notify();
  }, []);

  return [lang, setLang];
}

export function LanguageToggle({
  lang,
  onChange,
  variant,
}: {
  lang: Lang;
  onChange: (lang: Lang) => void;
  variant: "home" | "shell";
}) {
  return (
    <div
      className={`lang-toggle lang-toggle--${variant}`}
      role="group"
      aria-label={lang === "en" ? "Language / 語言" : "語言 / Language"}
    >
      <button
        type="button"
        aria-pressed={lang === "zh"}
        aria-label="切換為繁體中文"
        onClick={() => onChange("zh")}
      >
        繁中
      </button>
      <button
        type="button"
        aria-pressed={lang === "en"}
        aria-label="Switch to English"
        onClick={() => onChange("en")}
      >
        EN
      </button>
    </div>
  );
}
