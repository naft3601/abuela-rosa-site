"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/#historia", label: "История" },
  { href: "/#servicios", label: "Услуги" },
  { href: "/#testimonios", label: "Отзывы" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#2C1810]/95 backdrop-blur-sm border-b border-[rgba(201,162,39,0.2)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link
          href="/"
          className="font-serif text-xl font-semibold text-[#F5E6D3] hover:text-[#C9A227] transition-colors"
        >
          Баба Роза
        </Link>
        <div className="hidden md:flex gap-6 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-[#E8D5C4] hover:text-[#C9A227] transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contacto"
            className="rounded-full bg-[#C9A227] px-5 py-2 text-sm font-semibold text-[#2C1810] hover:bg-[#D4A84B] transition-colors"
          >
            Контакты
          </Link>
        </div>
        <div className="flex md:hidden items-center gap-3">
          <button
            type="button"
            aria-label="Открыть меню"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="p-2 text-[#E8D5C4] hover:text-[#C9A227] transition-colors"
          >
            {open ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
          <Link
            href="/contacto"
            className="rounded-full bg-[#C9A227] px-4 py-2 text-sm font-semibold text-[#2C1810] hover:bg-[#D4A84B] transition-colors"
          >
            Контакты
          </Link>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-[rgba(201,162,39,0.2)] bg-[#2C1810]">
          <div className="px-4 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-[#E8D5C4] hover:text-[#C9A227] py-2 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
