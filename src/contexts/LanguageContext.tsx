"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import type { Locale } from "@/lib/i18n/translations";

const STORAGE_KEY = "clairvoyant-locale";
const SUPPORTED: Locale[] = ["es", "pt", "en", "fr"];

function detectBrowserLocale(): Locale {
  if (typeof navigator === "undefined") return "es";
  const lang = (navigator.language || navigator.languages?.[0] || "es").toLowerCase().split("-")[0];
  const map: Record<string, Locale> = { es: "es", pt: "pt", en: "en", fr: "fr" };
  return map[lang] ?? "es";
}

type LanguageContextType = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("es");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem(STORAGE_KEY) as Locale | null;
      if (stored && SUPPORTED.includes(stored)) {
        setLocaleState(stored);
      } else {
        const detected = detectBrowserLocale();
        setLocaleState(detected);
        localStorage.setItem(STORAGE_KEY, detected);
      }
    } catch {
      setLocaleState(detectBrowserLocale());
    }
  }, []);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    try {
      localStorage.setItem(STORAGE_KEY, newLocale);
      document.documentElement.lang = newLocale;
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (mounted) {
      document.documentElement.lang = locale;
    }
  }, [locale, mounted]);

  return (
    <LanguageContext.Provider value={{ locale, setLocale }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
