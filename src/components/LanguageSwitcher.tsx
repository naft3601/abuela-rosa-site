"use client";

import { useState, useRef, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { locales, t, type Locale } from "@/lib/i18n/translations";

export default function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={t(locale, "selectLanguage")}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-sage)]/60 bg-[var(--ivory-warm)]/90 text-[var(--sage)] transition hover:border-[var(--sage)] hover:bg-[var(--cream)] hover:text-[var(--sage)]"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          <path d="M2 12h20" />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute right-0 top-full z-50 mt-2 min-w-[160px] overflow-hidden rounded-lg border border-[var(--border-sage)] bg-[var(--ivory)] shadow-lg"
        >
          {locales.map((l) => (
            <li
              key={l.code}
              role="option"
              aria-selected={locale === l.code}
              onClick={() => {
                setLocale(l.code as Locale);
                setOpen(false);
              }}
              className={`cursor-pointer px-4 py-3 text-sm transition ${
                locale === l.code
                  ? "bg-[var(--sage-muted)] font-medium text-[var(--sage)]"
                  : "text-[var(--text-secondary)] hover:bg-[var(--cream)] hover:text-[var(--text-primary)]"
              }`}
            >
              {l.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
