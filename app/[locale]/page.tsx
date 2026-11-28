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
import { LanguageSwitcher } from "@/components/language-switcher";
import {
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
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 text-white font-bold shadow-md">
                FB
              </div>
              <div>
                <p className="text-sm font-bold leading-none text-zinc-900">
                  {t("brand.name")}
                </p>
                <p className="mt-0.5 text-xs text-teal-800/80 hidden sm:block">
                  {t("brand.tagline")}
                </p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-4 text-xs font-semibold text-zinc-700">
              <a
                href="#investments"
                className="hover:text-teal-700 transition-colors"
              >
                Investments
              </a>
              <a
                href="#workflow"
                className="hover:text-teal-700 transition-colors"
              >
                Workflow
              </a>
              <a
                href="#security"
                className="hover:text-teal-700 transition-colors"
              >
                Safety
              </a>
              <Link
                href="/settings"
                className="hover:text-teal-700 transition-colors"
              >
                Settings
              </Link>
            </nav>
          </div>
          <LanguageSwitcher />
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

      <footer className="border-t border-white/70 bg-white/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 py-5 text-xs leading-relaxed text-zinc-600 sm:px-6">
          {t("common.phase1Notice")}
        </div>
      </footer>
    </div>
  );
}
