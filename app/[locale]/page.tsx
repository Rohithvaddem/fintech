import Image from "next/image";
import {
  ShieldCheck,
  Calculator,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { BrandLogo } from "@/components/brand-logo";
import { LanguageSwitcher } from "@/components/language-switcher";
import {
  BackToTopButton,
  HomeScrollShowcase,
  ScrollProgressBar,
} from "@/components/home/home-showcase";
import {
  formatINR,
  formatINRCompact,
  type SupportedLocale,
} from "@/lib/format/inr";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations();
  const typedLocale = (
    ["en", "hi", "te"].includes(locale) ? locale : "en"
  ) as SupportedLocale;

  const sampleTarget = 1500000;

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 border-b border-white/70 bg-white/80 backdrop-blur-lg shadow-[0_4px_20px_-8px_rgba(16,185,129,0.12)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-5">
            <Link href="/" className="shrink-0">
              <BrandLogo
                name={t("brand.name")}
                tagline={t("brand.tagline")}
                size="md"
              />
            </Link>
            <nav className="hidden md:flex items-center gap-4 text-xs font-semibold text-zinc-700">
              <a
                href="#investments"
                className="rounded-full px-3 py-1.5 hover:bg-emerald-50 hover:text-teal-700 transition-colors"
              >
                Investments
              </a>
              <a
                href="#workflow"
                className="rounded-full px-3 py-1.5 hover:bg-amber-50 hover:text-amber-700 transition-colors"
              >
                Workflow
              </a>
              <a
                href="#security"
                className="rounded-full px-3 py-1.5 hover:bg-violet-50 hover:text-violet-700 transition-colors"
              >
                Safety
              </a>
              <Link
                href="/settings"
                className="rounded-full px-3 py-1.5 hover:bg-sky-50 hover:text-sky-700 transition-colors"
              >
                Settings
              </Link>
            </nav>
          </div>
          <LanguageSwitcher />
        </div>
        <div className="flex md:hidden items-center gap-2 overflow-x-auto border-t border-white/60 px-4 py-2 text-[11px] font-semibold text-zinc-700">
          <a
            href="#investments"
            className="shrink-0 rounded-full bg-emerald-50 px-3 py-1 text-emerald-800"
          >
            Investments
          </a>
          <a
            href="#workflow"
            className="shrink-0 rounded-full bg-amber-50 px-3 py-1 text-amber-800"
          >
            Workflow
          </a>
          <a
            href="#security"
            className="shrink-0 rounded-full bg-violet-50 px-3 py-1 text-violet-800"
          >
            Safety
          </a>
          <Link
            href="/chat"
            className="shrink-0 rounded-full bg-teal-50 px-3 py-1 text-teal-800"
          >
            AI Buddy
          </Link>
          <Link
            href="/settings"
            className="shrink-0 rounded-full bg-sky-50 px-3 py-1 text-sky-800"
          >
            Settings
          </Link>
        </div>
        <ScrollProgressBar />
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12 space-y-16">
        {/* Joyful Fluidic Illustrated Hero */}
        <section className="fb-fade-up relative overflow-hidden rounded-[2rem] border border-white/80 bg-gradient-to-br from-amber-50/90 via-white/85 to-emerald-50/90 p-6 sm:p-10 shadow-[0_20px_50px_-20px_rgba(16,185,129,0.22)]">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className="space-y-5">
              <Badge>
                <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                {t("common.phase1Badge")}
              </Badge>

              <h1 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl sm:leading-[1.12]">
                {t("home.heroTitle")}
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-zinc-700 sm:text-lg">
                {t("home.heroSubtitle")}
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/onboarding"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 px-6 text-base font-semibold text-white shadow-lg shadow-teal-600/25 transition-all hover:-translate-y-0.5 hover:brightness-105"
                >
                  {t("common.getStarted")}
                </Link>
                <Link
                  href="/dashboard"
                  className="inline-flex h-12 items-center justify-center rounded-2xl border border-amber-200 bg-amber-50/90 px-5 text-sm font-semibold text-amber-950 transition-all hover:-translate-y-0.5 hover:bg-amber-100"
                >
                  {t("nav.overview")}
                </Link>
                <Link
                  href="/what-if"
                  className="inline-flex h-12 items-center justify-center rounded-2xl border border-violet-200 bg-violet-50/90 px-5 text-sm font-semibold text-violet-950 transition-all hover:-translate-y-0.5 hover:bg-violet-100"
                >
                  {t("nav.whatIf")}
                </Link>
                <Link
                  href="/compare"
                  className="inline-flex h-12 items-center justify-center rounded-2xl border border-sky-200 bg-sky-50/90 px-5 text-sm font-semibold text-sky-950 transition-all hover:-translate-y-0.5 hover:bg-sky-100"
                >
                  {t("nav.compare")}
                </Link>
                <Link
                  href="/chat"
                  className="inline-flex h-12 items-center justify-center rounded-2xl border border-rose-200 bg-rose-50/90 px-5 text-sm font-semibold text-rose-950 transition-all hover:-translate-y-0.5 hover:bg-rose-100"
                >
                  {t("nav.chat")}
                </Link>
              </div>

              <div className="rounded-2xl border border-teal-200/80 bg-white/80 backdrop-blur-sm p-4 text-sm text-teal-950 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between shadow-sm">
                <span className="font-semibold">
                  {t("common.inrSampleLabel")}
                </span>
                <span className="font-mono text-base font-bold text-teal-700">
                  {formatINR(sampleTarget, { locale: typedLocale })} (
                  {formatINRCompact(sampleTarget, { locale: typedLocale })})
                </span>
              </div>
            </div>

            <div className="fb-float-slow relative mx-auto w-full max-w-md">
              <div className="overflow-hidden rounded-[2rem] border-4 border-white/90 bg-white shadow-[0_24px_48px_-16px_rgba(249,115,22,0.25)]">
                <Image
                  src="/art/hero-wealth.jpg"
                  alt="Colorful editorial illustration of cheerful Indian money planning with home, savings tree, and floating rupee goals"
                  width={900}
                  height={900}
                  unoptimized
                  priority
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Colorful Pillars */}
        <section className="space-y-4 fb-reveal">
          <h2 className="text-xl font-bold text-zinc-900">
            {t("home.pillarsTitle")}
          </h2>
          <div className="grid gap-5 sm:grid-cols-3">
            <Card className="space-y-2.5 bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm">
                <Calculator className="h-5 w-5" />
              </div>
              <CardTitle>{t("home.pillar1Title")}</CardTitle>
              <CardDescription>{t("home.pillar1Body")}</CardDescription>
            </Card>
            <Card className="space-y-2.5 bg-gradient-to-br from-amber-50/90 via-white to-orange-50/70 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-sm">
                <SlidersHorizontal className="h-5 w-5" />
              </div>
              <CardTitle>{t("home.pillar2Title")}</CardTitle>
              <CardDescription>{t("home.pillar2Body")}</CardDescription>
            </Card>
            <Card className="space-y-2.5 bg-gradient-to-br from-violet-50/90 via-white to-fuchsia-50/70 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-sm">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <CardTitle>{t("home.pillar3Title")}</CardTitle>
              <CardDescription>{t("home.pillar3Body")}</CardDescription>
            </Card>
          </div>
        </section>

        <HomeScrollShowcase />
      </main>

      <BackToTopButton />

      <footer className="border-t border-white/80 bg-gradient-to-b from-white/85 via-emerald-50/45 to-amber-50/40 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-3 lg:col-span-2">
              <BrandLogo
                name={t("brand.name")}
                tagline={t("brand.tagline")}
                size="md"
              />
              <p className="max-w-md text-xs leading-relaxed text-zinc-600">
                {t("common.phase1Notice")}
              </p>
            </div>
            <div className="space-y-2.5 text-xs">
              <p className="font-bold uppercase tracking-wider text-teal-800">
                Planning Tools
              </p>
              <div className="flex flex-col gap-1.5 text-zinc-700">
                <Link href="/onboarding" className="hover:text-teal-700">
                  Start 7-Step Plan
                </Link>
                <Link href="/dashboard" className="hover:text-teal-700">
                  Dashboard & Health Score
                </Link>
                <Link href="/what-if" className="hover:text-teal-700">
                  What-If Sandbox
                </Link>
                <Link href="/compare" className="hover:text-teal-700">
                  Compare Plans & Timeline
                </Link>
              </div>
            </div>
            <div className="space-y-2.5 text-xs">
              <p className="font-bold uppercase tracking-wider text-amber-800">
                Guidance & Setup
              </p>
              <div className="flex flex-col gap-1.5 text-zinc-700">
                <Link href="/chat" className="hover:text-amber-700">
                  AI Coach & Monthly Check-In
                </Link>
                <Link href="/partners" className="hover:text-amber-700">
                  Execution Readiness
                </Link>
                <Link href="/settings" className="hover:text-amber-700">
                  Privacy, AI Key & Reminders
                </Link>
                <a href="#investments" className="hover:text-amber-700">
                  11+ Indian Investment Avenues
                </a>
              </div>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-emerald-900/10 pt-5 text-[11px] text-zinc-500">
            <span>
              DhanSaathi (Your FutureBuddy) · Deterministic INR & Indian Tax
              Engine · Phase 1 Education Only
            </span>
            <span>Built for EN / हिन्दी / తెలుగు · Local-First Storage</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
