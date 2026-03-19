"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { config } from "@/lib/config";
import { useLanguage } from "@/contexts/LanguageContext";
import { t, videoTestimonialTranslations, testimonialTranslations } from "@/lib/i18n/translations";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import {
  IconGlobe,
  IconLock,
  IconClock,
  IconSparkles,
  IconImage,
  IconHeart,
  IconCrystal,
  IconCoins,
  IconLeaf,
  IconHeartPulse,
  IconHome,
  IconCheck,
  IconLeafBranch,
} from "@/components/Icons";

const serviceIcons = {
  heart: IconHeart,
  crystal: IconCrystal,
  coins: IconCoins,
  leaf: IconLeaf,
  "heart-pulse": IconHeartPulse,
  home: IconHome,
} as const;

const yearsExp = config.yearsExperience ?? 37;

const proofItemKeys = [
  { Icon: IconGlobe, titleKey: "proofYears" as const, descKey: "proofIntl" as const },
  { Icon: IconLock, titleKey: "proofConfidential" as const, descKey: "proofPersonalData" as const },
  { Icon: IconClock, titleKey: "proofQueue" as const, descKey: "proofOrder" as const },
  { Icon: IconSparkles, titleKey: "proofLight" as const, descKey: "proofWhite" as const },
  { Icon: IconImage, titleKey: "proofRemote" as const, descKey: "proofRemoteDesc" as const },
];

const guaranteeItemKeys = [
  { Icon: IconLock, titleKey: "guaranteeConfidential" as const, descKey: "guaranteeConfidentialDesc" as const },
  { Icon: IconClock, titleKey: "guaranteeQueue" as const, descKey: "guaranteeQueueDesc" as const },
  { Icon: IconLeaf, titleKey: "guaranteeYears" as const, descKey: "guaranteeYearsDesc" as const },
  { Icon: IconSparkles, titleKey: "guaranteeLight" as const, descKey: "guaranteeLightDesc" as const },
];

const quickServiceKeys = [
  { titleKey: "love" as const, id: "service-heart" },
  { titleKey: "prediction" as const, id: "service-crystal" },
  { titleKey: "money" as const, id: "service-coins" },
  { titleKey: "cleansing" as const, id: "service-leaf" },
  { titleKey: "health" as const, id: "service-heart-pulse" },
  { titleKey: "family" as const, id: "service-home" },
];

const painPointKeys = ["pain1", "pain2", "pain3", "pain4"] as const;

const serviceKeys = [
  { iconKey: "heart" as const, titleKey: "service1Title" as const, introKey: "service1Intro" as const, itemKeys: ["service1a", "service1b", "service1c", "service1d"] as const },
  { iconKey: "crystal" as const, titleKey: "service2Title" as const, introKey: "service2Intro" as const, itemKeys: ["service2a", "service2b", "service2c", "service2d"] as const },
  { iconKey: "coins" as const, titleKey: "service3Title" as const, introKey: "service3Intro" as const, itemKeys: ["service3a", "service3b", "service3c", "service3d"] as const },
  { iconKey: "leaf" as const, titleKey: "service4Title" as const, introKey: "service4Intro" as const, itemKeys: ["service4a", "service4b", "service4c", "service4d"] as const },
  { iconKey: "heart-pulse" as const, titleKey: "service5Title" as const, introKey: "service5Intro" as const, itemKeys: ["service5a", "service5b", "service5c", "service5d"] as const },
  { iconKey: "home" as const, titleKey: "service6Title" as const, introKey: "service6Intro" as const, itemKeys: ["service6a", "service6b", "service6c", "service6d"] as const },
];

const packageKeys = [
  { titleKey: "pkg1Title" as const, descKey: "pkg1Desc" as const, ctaKey: "bookSession" as const },
  { titleKey: "pkg2Title" as const, descKey: "pkg2Desc" as const, ctaKey: "learnMore" as const },
  { titleKey: "pkg3Title" as const, descKey: "pkg3Desc" as const, ctaKey: "learnMore" as const },
];

function useWhatsAppUrl() {
  const { locale } = useLanguage();
  const message = t(locale, "whatsappMessage");
  return `https://wa.me/${config.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

const fadeUp = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-50px" }, transition: { duration: 0.5 } };
const stagger = { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.4 } };

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5 text-[var(--gold)]" aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i}>★</span>
      ))}
    </div>
  );
}

function DecorativeFlourish() {
  return (
    <div className="divider-ornament">
      <span className="h-px w-12 bg-[var(--sage)]/50" aria-hidden />
      <IconLeafBranch className="w-6 h-6" />
      <span className="h-px w-12 bg-[var(--sage)]/50" aria-hidden />
    </div>
  );
}

function SectionDivider() {
  return <div className="divider-premium my-0" />;
}

function CtaButton({ className = "", labelKey = "ctaWhatsApp" }: { className?: string; labelKey?: "ctaWhatsApp" | "finalCtaBtn" }) {
  const { locale } = useLanguage();
  const message = t(locale, "whatsappMessage");
  const url = `https://wa.me/${config.whatsapp.number}?text=${encodeURIComponent(message)}`;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-gold inline-flex items-center justify-center gap-3 rounded-lg px-8 py-4 text-base font-semibold transition hover:scale-[1.02] active:scale-[0.98] ${className}`}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
      {t(locale, labelKey)}
    </a>
  );
}

const MAP_EMBED_URL = "https://www.google.com/maps?q=Xcalak,+Quintana+Roo,+Mexico&output=embed";

function MapBlock() {
  const { locale } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="mt-8">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center gap-2 w-full rounded-lg border border-[var(--border-sage)] bg-[var(--ivory-warm)]/80 px-6 py-3 text-sm font-medium text-[var(--text-secondary)] transition hover:border-[var(--sage)] hover:bg-[var(--cream)] hover:text-[var(--sage)]"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        {isOpen ? t(locale, "mapHide") : t(locale, "mapShow")}
      </button>
      {isOpen && (
        <div className="mt-4 overflow-hidden rounded-lg border border-[var(--border-sage)]/60 bg-[var(--cream)]/50">
          <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
            <iframe
              src={MAP_EMBED_URL}
              className="absolute inset-0 h-full w-full"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`${t(locale, "mapTitle")}: ${config.meetingPlace}`}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const { locale } = useLanguage();
  const whatsappUrl = useWhatsAppUrl();

  return (
    <div className="min-h-screen bg-paper pb-24 md:pb-16">
      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-sage)] bg-[var(--ivory)]/95 backdrop-blur-md">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <Link href="/" className="font-headline text-xl font-semibold tracking-[0.05em] text-[var(--text-primary)] [font-family:var(--font-headline)] hover:text-[var(--sage)] transition">
            {t(locale, "siteName")}
          </Link>
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <Link href="/contacto" className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--sage)] transition">
              {t(locale, "contacts")}
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-gold rounded-sm px-6 py-2.5 text-sm font-medium tracking-[0.08em] uppercase transition"
            >
              {t(locale, "consultation")}
            </a>
          </div>
        </nav>
      </header>

      {/* HERO — первый экран */}
      <section className="relative overflow-hidden bg-section-herb pattern-herbs min-h-[90vh] flex flex-col">
        <div className="absolute inset-0 hero-glow" />
        <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col items-center gap-10 px-4 py-14 md:flex-row md:items-center md:gap-16 md:py-24 lg:gap-20">
          {/* Фото — слева на десктопе, сверху на мобильных */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="order-1 flex shrink-0 justify-center md:order-1 w-full md:w-[42%] lg:w-[380px]"
          >
            <div className="relative w-full max-w-[340px] md:max-w-none">
              <div className="hero-photo-frame relative aspect-[4/5] overflow-hidden rounded-2xl">
                <Image
                  src="/abuela.png"
                  alt={t(locale, "abuelaPhotoAlt")}
                  fill
                  sizes="(max-width: 768px) 340px, 380px"
                  className="object-cover object-[center_top]"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--earth)]/95 via-[var(--earth)]/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 px-6 py-5">
                  <p className="font-headline text-lg font-semibold text-white drop-shadow-sm [font-family:var(--font-headline)]">{t(locale, "siteName")}</p>
                  <p className="text-sm text-white/95">{t(locale, "blindFromBirth")} · {t(locale, "yearsExp", { n: yearsExp })}</p>
                </div>
                {/* Декоративный уголок */}
                <div className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                  <IconLeafBranch className="h-5 w-5 text-white" />
                </div>
              </div>
            </div>
          </motion.div>
          {/* Текст */}
          <div className="order-2 flex-1 w-full max-w-xl text-center md:order-2 md:text-left">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.08 }}
              className="mb-4 flex items-center justify-center gap-2 md:justify-start"
            >
              <span className="h-px w-8 bg-[var(--sage)]/40" aria-hidden />
              <IconLeafBranch className="h-5 w-5 text-[var(--sage)]/70" />
              <span className="h-px w-8 bg-[var(--sage)]/40" aria-hidden />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
              className="font-headline mb-5 text-4xl font-bold leading-tight text-[var(--text-primary)] [font-family:var(--font-headline)] sm:text-5xl md:text-6xl lg:text-[3.25rem]"
            >
              {t(locale, "siteName")}<br />
              <span className="text-[var(--sage)]">{t(locale, "healer")}</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 }}
              className="mb-2 text-lg leading-relaxed text-[var(--text-secondary)]"
            >
              {t(locale, "yearsActivity", { n: yearsExp })}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22 }}
              className="mb-4 text-[var(--text-secondary)]"
            >
              {t(locale, "provenResult")}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.26 }}
              className="mb-5 rounded-xl border-l-4 border-[var(--sage)] bg-[var(--cream)]/95 px-5 py-4 text-left shadow-sm"
            >
              <p className="text-[var(--text-secondary)]">
                {t(locale, "mariaIntro")}
              </p>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24 }}
              className="mb-6 text-[var(--text-muted)]"
            >
              {t(locale, "directions")}
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <CtaButton className="w-full sm:w-auto min-h-[48px] min-w-[280px] sm:min-w-0" />
            </motion.div>
            <p className="mt-4 text-sm font-medium text-[var(--sage)]">
              ✓ {t(locale, "discussionFree")} · ✓ {t(locale, "reply24h")}
            </p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.32 }}
              className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start"
            >
              {quickServiceKeys.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="rounded-md border border-[var(--border-sage)] bg-[var(--linen)]/95 px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition hover:border-[var(--sage)] hover:bg-[var(--cream)] hover:text-[var(--sage)]"
                >
                  {t(locale, item.titleKey)}
                </a>
              ))}
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-4 rounded-lg border border-[var(--border-gold)]/60 bg-[var(--gold-muted)]/40 px-4 py-3 text-center"
            >
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--sage)]"><IconClock className="w-4 h-4 shrink-0" /> {t(locale, "bookingLimited")}</span>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--border-sage)]/40 bg-proof-herb px-4 py-10">
        <div className="mx-auto max-w-5xl">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6 text-center text-sm font-medium text-[var(--sage)]"
          >
            {t(locale, "proofRating")}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap items-center justify-center gap-10 md:gap-16"
          >
            {proofItemKeys.map((item, i) => {
              const Icon = item.Icon;
              const title = item.titleKey === "proofYears" ? t(locale, item.titleKey, { n: yearsExp }) : t(locale, item.titleKey);
              const desc = t(locale, item.descKey);
              return (
              <div key={i} className="flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded border border-[var(--border-sage)]/50 bg-[var(--ivory-warm)] text-[var(--sage)]">
                  <Icon className="w-7 h-7 shrink-0 text-[var(--sage)]" />
                </span>
                <div>
                  <p className="font-semibold text-[var(--text-primary)]">{title}</p>
                  <p className="text-sm text-[var(--text-muted)]">{desc}</p>
                </div>
              </div>
            );
            })}
          </motion.div>
        </div>
      </section>

      <SectionDivider />
      <section className="bg-section-dark px-4 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <motion.h2 {...fadeUp} className="font-headline mb-6 text-2xl font-bold text-[var(--text-primary)] [font-family:var(--font-headline)]">
            {t(locale, "appealTitle")}
          </motion.h2>
          <motion.ul {...fadeUp} className="mb-10 space-y-4 text-lg text-[var(--text-secondary)]">
            {painPointKeys.map((key, i) => (
              <li key={i} className="flex items-center justify-center gap-2">
                <span className="text-[var(--gold)]">✦</span> {t(locale, key)}
              </li>
            ))}
          </motion.ul>
          <motion.div {...fadeUp}>
            <CtaButton />
          </motion.div>
        </div>
      </section>

      <SectionDivider />
      <section className="bg-section-charcoal px-4 py-24">
        <div className="mx-auto max-w-5xl">
          <motion.div {...fadeUp} className="mb-6">
            <DecorativeFlourish />
          </motion.div>
          <motion.h2 {...fadeUp} className="font-headline mb-4 text-center text-3xl font-bold text-[var(--text-primary)] [font-family:var(--font-headline)]">
            {t(locale, "servicesTitle")}
          </motion.h2>
          <motion.p {...fadeUp} className="mb-12 max-w-2xl mx-auto text-center text-[var(--text-muted)] leading-relaxed">
            {t(locale, "servicesSubtitle")}
          </motion.p>
          <div className="grid gap-6 sm:grid-cols-2">
            {serviceKeys.map((s, i) => (
              <motion.div
                key={s.iconKey}
                id={`service-${s.iconKey}`}
                {...stagger}
                transition={{ delay: i * 0.05 }}
                className="card-premium rounded-sm p-6 transition scroll-mt-24"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded border border-[var(--border-sage)]/50 bg-[var(--ivory-warm)] text-[var(--sage)]">
                  {(() => {
                    const IconComponent = serviceIcons[s.iconKey];
                    return IconComponent ? <IconComponent className="w-7 h-7" /> : null;
                  })()}
                </span>
                <h3 className="font-headline mt-3 mb-2 text-lg font-semibold text-[var(--text-primary)] [font-family:var(--font-headline)]">{t(locale, s.titleKey)}</h3>
                <p className="mb-4 text-sm text-[var(--text-muted)]">{t(locale, s.introKey)}</p>
                <ul className="space-y-1.5 text-sm text-[var(--text-secondary)] mb-5">
                  {s.itemKeys.map((itemKey, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <span className="text-[var(--gold)] mt-0.5">✦</span>
                      {t(locale, itemKey)}
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-gold inline-flex items-center justify-center gap-2 rounded-sm px-4 py-2.5 text-sm font-medium transition"
                >
                  {t(locale, "bookSession")}
                </a>
              </motion.div>
            ))}
          </div>
          <motion.div {...fadeUp} className="mt-14 text-center">
            <CtaButton />
          </motion.div>
          <motion.div {...fadeUp} className="mt-12">
            <div className="block-white-magic rounded-sm px-8 py-6 text-center">
              <p className="font-headline text-lg font-semibold text-[var(--text-primary)] [font-family:var(--font-headline)]">{t(locale, "whiteMagic")}</p>
              <p className="mt-2 text-[var(--text-muted)]">{t(locale, "whiteMagicDesc")}</p>
            </div>
          </motion.div>
        </div>
      </section>

      <SectionDivider />
      {/* ЧТО ОЖИДАТЬ */}
      <section id="what-to-expect" className="bg-section-dark px-4 py-20 scroll-mt-24">
        <div className="mx-auto max-w-2xl">
          <motion.h2 {...fadeUp} className="font-headline mb-4 text-center text-2xl font-bold text-[var(--text-primary)] [font-family:var(--font-headline)]">
            {t(locale, "howTitle")}
          </motion.h2>
          <motion.p {...fadeUp} className="mb-8 text-center text-[var(--text-muted)]">
            {t(locale, "howIntro", { place: config.meetingPlace })}
          </motion.p>
          <motion.div {...fadeUp} className="space-y-4 text-[var(--text-secondary)]">
            <div className="rounded-lg border border-[var(--border-sage)]/60 bg-[var(--cream)]/90 p-5">
              <h3 className="mb-3 font-semibold text-[var(--text-primary)]">{t(locale, "step1")}</h3>
              <p className="text-sm">{t(locale, "step1Desc")}</p>
            </div>
            <div className="rounded-lg border border-[var(--border-sage)]/60 bg-[var(--cream)]/90 p-5">
              <h3 className="mb-3 font-semibold text-[var(--text-primary)]">{t(locale, "step2")}</h3>
              <p className="text-sm">{t(locale, "step2Desc")}</p>
            </div>
            <div className="rounded-lg border border-[var(--border-sage)]/60 bg-[var(--cream)]/90 p-5">
              <h3 className="mb-3 font-semibold text-[var(--text-primary)]">{t(locale, "step3")}</h3>
              <p className="text-sm">{t(locale, "step3Desc")}</p>
            </div>
            <div className="rounded-lg border border-[var(--border-sage)]/60 bg-[var(--cream)]/90 p-5">
              <h3 className="mb-3 font-semibold text-[var(--text-primary)]">{t(locale, "step4")}</h3>
              <p className="text-sm">{t(locale, "step4Desc")}</p>
            </div>
            <p className="text-center text-sm text-[var(--sage)] font-medium">
              {t(locale, "feedback24h")}
            </p>
          </motion.div>
          <MapBlock />
          <motion.div {...fadeUp} className="mt-10 text-center">
            <CtaButton />
          </motion.div>
        </div>
      </section>

      <SectionDivider />
      {/* ПАКЕТЫ УСЛУГ */}
      <section className="bg-section-dark px-4 py-24">
        <div className="mx-auto max-w-4xl">
          <motion.div {...fadeUp} className="mb-6">
            <DecorativeFlourish />
          </motion.div>
          <motion.h2 {...fadeUp} className="font-headline mb-3 text-center text-3xl font-bold text-[var(--text-primary)] [font-family:var(--font-headline)]">
            {t(locale, "packagesTitle")}
          </motion.h2>
          <motion.p {...fadeUp} className="mb-12 text-center text-[var(--text-muted)]">
            {t(locale, "packagesSubtitle")}
          </motion.p>
          <div className="grid gap-6 sm:grid-cols-3">
            {packageKeys.map((p, i) => (
              <motion.div
                key={p.titleKey}
                {...stagger}
                transition={{ delay: i * 0.08 }}
                className="card-premium rounded-sm p-6 transition"
              >
                <h3 className="font-headline text-xl font-semibold text-[var(--text-primary)] [font-family:var(--font-headline)]">{t(locale, p.titleKey)}</h3>
                <p className="mt-3 mb-5 text-sm text-[var(--text-muted)]">{t(locale, p.descKey)}</p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-gold inline-flex items-center justify-center gap-2 rounded-sm px-5 py-3 text-sm font-medium transition w-full"
                >
                  {t(locale, p.ctaKey)}
                </a>
              </motion.div>
            ))}
          </div>
          <motion.div {...fadeUp} className="mt-10 text-center">
            <CtaButton />
          </motion.div>
        </div>
      </section>

      <SectionDivider />
      {/* ОБО МНЕ + ПОЧЕМУ ДОВЕРЯЮТ */}
      <section className="bg-section-charcoal px-4 py-24">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-10">
          <motion.div {...fadeUp} className="w-full max-w-xl mx-auto">
            <div className="hero-photo-frame relative aspect-[4/3] w-full overflow-hidden rounded-sm">
              <Image
                src="/abuela-consultation.png"
                alt={t(locale, "whyTrustPhotoAlt")}
                fill
                sizes="(max-width: 768px) 100vw, 576px"
                className="object-cover object-center"
              />
            </div>
          </motion.div>
          <div className="w-full">
            <motion.h2 {...fadeUp} className="font-headline mb-6 text-center text-3xl font-bold text-[var(--text-primary)] [font-family:var(--font-headline)]">
              {t(locale, "whyTrustTitle")}
            </motion.h2>
            <motion.p {...fadeUp} className="mb-4 text-lg leading-relaxed text-[var(--text-secondary)]">
              {t(locale, "whyTrustP1")}
            </motion.p>
            <motion.p {...fadeUp} className="mb-4 text-lg leading-relaxed text-[var(--text-secondary)]">
              {t(locale, "whyTrustP2")}
            </motion.p>
            <motion.p {...fadeUp} className="mb-4 text-lg leading-relaxed text-[var(--text-secondary)]">
              {t(locale, "whyTrustP3")}
            </motion.p>
            <motion.p {...fadeUp} className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
              {t(locale, "whyTrustP4", { n: yearsExp })}
            </motion.p>
            <motion.ul {...fadeUp} className="space-y-2 text-[var(--text-secondary)]">
              {guaranteeItemKeys.map((g, i) => {
                const Icon = g.Icon;
                const title = g.titleKey === "guaranteeYears" ? t(locale, g.titleKey, { n: yearsExp }) : t(locale, g.titleKey);
                return (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-[var(--sage)] shrink-0"><Icon className="w-5 h-5 text-[var(--sage)]" /></span> <strong className="text-[var(--text-primary)]">{title}</strong> — {t(locale, g.descKey)}
                  </li>
                );
              })}
            </motion.ul>
            <motion.div {...fadeUp} className="mt-8">
              <CtaButton />
            </motion.div>
          </div>
        </div>
      </section>

      <SectionDivider />
      {/* ОТЗЫВЫ */}
      <section className="bg-section-dark px-4 py-24">
        <div className="mx-auto max-w-5xl">
          <motion.div {...fadeUp} className="mb-6">
            <DecorativeFlourish />
          </motion.div>
          <motion.h2 {...fadeUp} className="font-headline mb-4 text-center text-3xl font-bold text-[var(--text-primary)] [font-family:var(--font-headline)]">
            {t(locale, "testimonialsTitle")}
          </motion.h2>
          <motion.p {...fadeUp} className="mb-12 text-center text-[var(--text-muted)]">
            {t(locale, "testimonialsSubtitle")}
          </motion.p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonialTranslations[locale].map((item, i) => (
              <motion.blockquote
                key={i}
                {...stagger}
                transition={{ delay: i * 0.05 }}
                className="card-premium rounded-sm p-6"
              >
                <StarRating count={5} />
                <p className="mb-3 mt-2 text-sm font-medium text-[var(--gold)]">{item.result}</p>
                <p className="mb-4 italic text-[var(--text-secondary)]">&ldquo;{item.text}&rdquo;</p>
                <cite className="text-sm text-[var(--champagne)] not-italic">— {item.author}</cite>
              </motion.blockquote>
            ))}
          </div>

          {/* Видеоотзывы */}
          {(config.videoTestimonials?.length ?? 0) > 0 && (
            <>
              <motion.h3 {...fadeUp} className="font-headline mt-16 mb-8 text-center text-xl font-semibold text-[var(--text-primary)] [font-family:var(--font-headline)]">
                {t(locale, "videoTestimonialsTitle")}
              </motion.h3>
              <div className="grid gap-6 grid-cols-1 sm:grid-cols-2">
                {config.videoTestimonials!.map((v, i) => {
                  const vt = videoTestimonialTranslations[locale][i];
                  return (
                  <motion.div
                    key={i}
                    {...stagger}
                    transition={{ delay: i * 0.05 }}
                    className="card-premium overflow-hidden rounded-sm"
                  >
                    <div className="relative aspect-video bg-[var(--earth)]/10">
                      <video
                        src={encodeURI(v.video)}
                        controls
                        playsInline
                        preload="none"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="p-4">
                      {vt?.result && <p className="text-sm font-medium text-[var(--gold)]">{vt.result}</p>}
                      <p className={`text-sm text-[var(--text-secondary)] ${vt?.result ? "mt-1.5" : ""}`}>{vt?.situation}</p>
                    </div>
                  </motion.div>
                );})}
              </div>
            </>
          )}

          <motion.div {...fadeUp} className="mt-12 text-center">
            <CtaButton />
          </motion.div>
        </div>
      </section>

      {/* ФИНАЛЬНЫЙ CTA */}
      <section className="cta-premium relative overflow-hidden px-4 py-28 text-center">
        <div className="absolute inset-0 hero-glow" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mx-auto max-w-2xl"
        >
          <h2 className="font-headline mb-5 text-3xl font-bold text-[var(--text-primary)] [font-family:var(--font-headline)] sm:text-4xl">
            {t(locale, "finalCtaTitle")}
          </h2>
          <p className="mb-3 text-lg text-[var(--text-secondary)]">
            {t(locale, "finalCtaP")}
          </p>
          <p className="mb-6 text-sm text-[var(--gold)]">
            {t(locale, "finalCtaLimited")}
          </p>
          <div className="mb-8 flex flex-wrap items-center justify-center gap-5 text-sm text-[var(--text-muted)]">
            {guaranteeItemKeys.map((g, i) => {
              const Icon = g.Icon;
              const title = g.titleKey === "guaranteeYears" ? t(locale, g.titleKey, { n: yearsExp }) : t(locale, g.titleKey);
              return (
              <span key={i} className="flex items-center gap-1.5">
                <span className="text-[var(--sage)]" aria-hidden><Icon className="w-4 h-4 text-[var(--sage)] shrink-0" /></span>
                {title}
              </span>
            );
            })}
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold inline-flex items-center justify-center gap-3 rounded-sm px-14 py-5 text-lg font-semibold transition hover:scale-[1.02] active:scale-[0.98]"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            {t(locale, "finalCtaBtn")}
          </a>
        </motion.div>
      </section>

      <footer className="border-t border-[var(--border-gold)]/30 bg-[var(--charcoal)] px-4 py-12 text-center">
        <p className="font-medium text-[var(--text-primary)]">{t(locale, "footerPractice")}</p>
        <p className="mt-2 text-sm text-[var(--text-muted)]">{t(locale, "footerConsult")} · {config.ubicacion}</p>
      </footer>
    </div>
  );
}
