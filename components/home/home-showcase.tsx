"use client";

import * as React from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUp,
  Bot,
  Building2,
  CheckCircle2,
  KeyRound,
  Landmark,
  LineChart,
  Lock,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

function useScrollReveal() {
  React.useEffect(() => {
    const nodes = Array.from(document.querySelectorAll(".fb-reveal"));
    if (nodes.length === 0) return;

    if (typeof IntersectionObserver === "undefined") {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);
}

export function ScrollProgressBar() {
  const [pct, setPct] = React.useState(0);

  React.useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      const next =
        total > 0
          ? Math.min(100, Math.max(0, (window.scrollY / total) * 100))
          : 0;
      setPct(next);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="h-1 w-full bg-gradient-to-r from-amber-100 via-teal-100 to-violet-100 overflow-hidden"
    >
      <div
        className="h-full bg-gradient-to-r from-orange-500 via-teal-500 to-violet-600 transition-[width] duration-150 ease-out"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

const INVESTMENT_BUCKETS = [
  {
    horizon: "Short-Term (< 3 Years)",
    band: "5% Low · 6% Base · 7% High",
    vehicles: "Savings Sweep, Liquid / Arbitrage Buckets, Short-Term FDs",
    taxNote:
      "FD interest is taxed at slab rate (~4.9% post-tax on 7% FD in 30% slab). Best kept liquid for 6-month emergency cushions & near-term goals.",
    cardBg: "bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70",
    pill: "bg-sky-100 text-sky-900 border-sky-200",
  },
  {
    horizon: "Medium-Term (3–7 Years)",
    band: "7% Low · 9% Base · 11% High",
    vehicles: "PPF / EPF (~7.1%–8.25% EEE), Hybrid / Short-Medium Debt Mix",
    taxNote:
      "PPF/EPF carry sovereign backing and Exempt-Exempt-Exempt tax treatment; blended debt-equity cushions medium goals without full equity drawdowns.",
    cardBg: "bg-gradient-to-br from-amber-50/90 via-white to-orange-50/70",
    pill: "bg-amber-100 text-amber-950 border-amber-200",
  },
  {
    horizon: "Long-Term (7+ Years)",
    band: "9% Low · 12% Base · 14% High",
    vehicles: "Broad Diversified Equity SIP Categories & NPS Equity/Balanced",
    taxNote:
      "Prudent planning haircuts index highs to ~11%–12% Base. Equity LTCG carries ₹1.25L annual exemption (12.5% above cap; 20% STCG).",
    cardBg: "bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70",
    pill: "bg-emerald-100 text-emerald-950 border-emerald-200",
  },
];

const TAX_PILLARS = [
  {
    section: "Section 80C",
    cap: "Up to ₹1,50,000",
    regime: "Old Regime Only",
    examples: "EPF, PPF, ELSS, Term Life, Home Loan Principal, SSY, NSC",
    tint: "bg-emerald-50/80 border-emerald-200",
  },
  {
    section: "NPS 80CCD(1B) & 80CCD(2)",
    cap: "₹50,000 (1B) · Up to 14% (2)",
    regime: "1B: Old · Employer 80CCD(2): Both",
    examples: "Additional Tier-1 NPS deduction over & above the ₹1.5L 80C cap",
    tint: "bg-sky-50/80 border-sky-200",
  },
  {
    section: "Section 80D Health Cover",
    cap: "₹25,000 – ₹1,00,000",
    regime: "Old Regime Only",
    examples: "₹25K self + ₹25K parents (₹50K each if 60+ senior citizen)",
    tint: "bg-amber-50/80 border-amber-200",
  },
  {
    section: "Standard Deduction & 87A",
    cap: "₹75K New · ₹50K Old",
    regime: "FY 2026-27 Default New Regime",
    examples: "New Regime rebate covers income up to ₹12L without lock-ins",
    tint: "bg-violet-50/80 border-violet-200",
  },
];

const JOURNEY_STEPS = [
  {
    step: "01",
    title: "Guided Onboarding & Consent",
    body: "Capture income, expenses, loans, liquid savings, goals, and a 6-question risk check—after explicit privacy consent.",
    href: "/onboarding",
    cta: "Start onboarding",
    icon: CheckCircle2,
    gradient: "from-rose-500 to-orange-500",
    cardBg: "bg-gradient-to-br from-rose-50/70 via-white to-amber-50/60",
  },
  {
    step: "02",
    title: "5-Pillar Plan Health Score",
    body: "See your 0–100 score across Emergency Fund, Insurance, Debt Load, Savings Rate, and Goal Progress with exact +X point fixes.",
    href: "/dashboard",
    cta: "Open dashboard",
    icon: LineChart,
    gradient: "from-emerald-500 to-teal-600",
    cardBg: "bg-gradient-to-br from-emerald-50/70 via-white to-teal-50/60",
  },
  {
    step: "03",
    title: "Life Events, Trade-offs & Timeline",
    body: "Test a raise, job loss, baby, or Rent-vs-Buy comparison and drag goal markers along your life timeline live.",
    href: "/what-if",
    cta: "Explore what-ifs",
    icon: SlidersHorizontal,
    gradient: "from-sky-500 to-indigo-500",
    cardBg: "bg-gradient-to-br from-sky-50/70 via-white to-indigo-50/60",
  },
  {
    step: "04",
    title: "Tool-Grounded Buddy & OTP Cards",
    body: "Ask questions in English, Hindi, or Telugu with Web Speech voice support and approve changes through OTP Action Cards.",
    href: "/chat",
    cta: "Talk to FutureBuddy",
    icon: Bot,
    gradient: "from-violet-500 to-fuchsia-500",
    cardBg: "bg-gradient-to-br from-violet-50/70 via-white to-fuchsia-50/60",
  },
];

export function BackToTopButton() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-gradient-to-r from-teal-600 to-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl"
    >
      <ArrowUp className="h-3.5 w-3.5" />
      <span className="hidden sm:inline">Top</span>
    </button>
  );
}

const TRUST_HIGHLIGHTS = [
  {
    value: "11+ Categories",
    label: "PPF, EPF, NPS, ELSS, Arbitrage, SSY & Liquid buckets explained",
    tone: "from-emerald-50 to-teal-50 border-emerald-200/80 text-emerald-900",
  },
  {
    value: "3 Return Paths",
    label: "Low, Base & High CAGR cones shown — never single-number hype",
    tone: "from-amber-50 to-orange-50 border-amber-200/80 text-amber-900",
  },
  {
    value: "FY 2026-27",
    label: "New & Old Regime slabs, 80C, 80CCD(1B)/(2) & 80D awareness",
    tone: "from-sky-50 to-indigo-50 border-sky-200/80 text-sky-900",
  },
  {
    value: "EN · HI · TE",
    label: "Full multilingual planner + Web Speech buddy in 3 languages",
    tone: "from-violet-50 to-fuchsia-50 border-violet-200/80 text-violet-900",
  },
];

export function HomeScrollShowcase() {
  useScrollReveal();

  return (
    <div className="space-y-16">
      {/* Colorful Trust & Snapshot Highlights */}
      <section aria-label="DhanSaathi highlights" className="fb-reveal">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_HIGHLIGHTS.map((item) => (
            <div
              key={item.value}
              className={`rounded-3xl border bg-gradient-to-br p-4 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 ${item.tone}`}
            >
              <div className="flex items-center gap-1.5 text-sm font-extrabold">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                <span>{item.value}</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-zinc-700">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Fluidic Wavy Divider */}
      <div aria-hidden="true" className="-my-4 overflow-hidden">
        <svg
          viewBox="0 0 1200 70"
          className="w-full h-10 text-teal-200/45"
          preserveAspectRatio="none"
        >
          <path
            d="M0,35 C220,75 440,-5 680,35 C900,70 1050,10 1200,38 L1200,70 L0,70 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Section 2: Illustrated Indian Investment Landscape */}
      <section id="investments" className="scroll-mt-24 space-y-6 fb-reveal">
        <Card className="overflow-hidden p-0 bg-gradient-to-r from-sky-50/90 via-white/90 to-amber-50/90">
          <div className="grid gap-6 md:grid-cols-[0.9fr_1.1fr] items-center p-6 sm:p-8">
            <div className="overflow-hidden rounded-3xl border-4 border-white shadow-md">
              <Image
                src="/art/investment-garden.jpg"
                alt="Playful botanical and hot-air balloon illustration showing short, medium, and long term Indian wealth stages"
                width={800}
                height={520}
                unoptimized
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="space-y-3">
              <Badge>
                <TrendingUp className="h-3.5 w-3.5 text-teal-700" />
                Verified India Planning Benchmarks · FY 2026-27
              </Badge>
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950">
                How Your Money Grows Across Horizons
              </h2>
              <p className="text-sm leading-relaxed text-zinc-700">
                Near-term cushions stay cozy and liquid, medium milestones
                balance stability, and long-term dreams ride compounding—always
                shown in Low / Base / High ranges without fund pushing.
              </p>
              <Link
                href="/compare"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 hover:text-teal-900"
              >
                Compare Rent vs Buy & Interactive Timeline
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Card>

        <div className="grid gap-4 md:grid-cols-3">
          {INVESTMENT_BUCKETS.map((b) => (
            <Card
              key={b.horizon}
              className={`p-5 space-y-3 ${b.cardBg} transition-all duration-200 hover:-translate-y-1 hover:shadow-lg`}
            >
              <span
                className={`inline-flex rounded-full border px-3 py-1 text-xs font-bold ${b.pill}`}
              >
                {b.horizon}
              </span>
              <p className="font-mono text-sm font-bold text-zinc-900">
                {b.band}
              </p>
              <p className="text-xs font-semibold text-zinc-800">
                {b.vehicles}
              </p>
              <p className="text-xs leading-relaxed text-zinc-600">
                {b.taxNote}
              </p>
            </Card>
          ))}
        </div>

        {/* Inflation & Tax Anchors */}
        <div className="grid gap-4 lg:grid-cols-2">
          <Card className="p-5 space-y-3 bg-gradient-to-br from-white via-emerald-50/40 to-sky-50/40">
            <CardTitle className="text-base">
              Indian Inflation & Allocation Rules Built Into `/lib/finance`
            </CardTitle>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="rounded-2xl border border-emerald-200 bg-white/90 p-3">
                <p className="text-zinc-500">General CPI</p>
                <p className="mt-1 font-mono text-base font-bold text-emerald-700">
                  6% p.a.
                </p>
              </div>
              <div className="rounded-2xl border border-amber-200 bg-white/90 p-3">
                <p className="text-zinc-500">Education</p>
                <p className="mt-1 font-mono text-base font-bold text-amber-700">
                  8–10% p.a.
                </p>
              </div>
              <div className="rounded-2xl border border-rose-200 bg-white/90 p-3">
                <p className="text-zinc-500">Medical</p>
                <p className="mt-1 font-mono text-base font-bold text-rose-700">
                  10–12% p.a.
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-zinc-600">
              Goals use ordinary end-of-month SIP compounding paired with
              optional annual Step-Up SIPs (`5%–10%`) and age-aware equity glide
              guidelines (`100 − Age` rule of thumb, tuned by your 6-question
              risk score).
            </p>
          </Card>

          <Card className="p-5 space-y-3">
            <CardTitle className="text-base">
              Configurable Tax-Saving Caps (FY 2026-27 Awareness)
            </CardTitle>
            <div className="grid gap-2 sm:grid-cols-2 text-xs">
              {TAX_PILLARS.map((tp) => (
                <div
                  key={tp.section}
                  className={`rounded-2xl border p-3 space-y-0.5 ${tp.tint}`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-bold text-zinc-900">
                      {tp.section}
                    </span>
                    <span className="font-mono font-bold text-teal-800">
                      {tp.cap}
                    </span>
                  </div>
                  <p className="text-[11px] font-semibold text-amber-900">
                    {tp.regime}
                  </p>
                  <p className="text-[11px] text-zinc-700">{tp.examples}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* Section 3: Interactive Companion Workflow + Goal Dreams Artwork */}
      <section id="workflow" className="scroll-mt-24 space-y-6 fb-reveal">
        <div className="grid gap-6 md:grid-cols-[1.15fr_0.85fr] items-center">
          <div className="space-y-2">
            <Badge variant="warning">
              <Landmark className="h-3.5 w-3.5 text-amber-700" />
              Life Goals & Companion Flow
            </Badge>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-950">
              Four Friendly Steps From Everyday Expenses to Big Life Dreams
            </h2>
            <p className="text-sm text-zinc-700">
              Home down payments, children&apos;s education, wedding milestones,
              or peaceful retirement—plan them all visually with live what-if
              sliders.
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl border-4 border-white shadow-md">
            <Image
              src="/art/goal-dreams.jpg"
              alt="Playful pastel illustration of home, education cap, wedding garlands, travel suitcase, and relaxation hammock goals"
              width={800}
              height={460}
              unoptimized
              className="h-auto w-full object-cover"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {JOURNEY_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.step}
                className={`p-5 ${item.cardBg} flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-1.5 hover:shadow-lg`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-zinc-700">
                      STEP {item.step}
                    </span>
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} text-white shadow-sm`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <CardTitle className="text-base">{item.title}</CardTitle>
                  <CardDescription className="text-xs leading-relaxed">
                    {item.body}
                  </CardDescription>
                </div>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 hover:text-teal-900"
                >
                  {item.cta}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Section 4: Mascot Buddy + Security & Partner Readiness */}
      <section id="security" className="scroll-mt-24 space-y-6 fb-reveal">
        <Card className="overflow-hidden p-6 sm:p-8 bg-gradient-to-br from-violet-50/85 via-white/90 to-emerald-50/85">
          <div className="grid gap-6 md:grid-cols-[0.7fr_1.3fr] items-center">
            <div className="fb-float-slow mx-auto w-full max-w-[260px] overflow-hidden rounded-[2rem] border-4 border-white shadow-lg">
              <Image
                src="/art/buddy-mascot.jpg"
                alt="Cheerful FutureBuddy mascot floating amid colorful pastel ribbons and stars"
                width={560}
                height={560}
                unoptimized
                className="h-auto w-full object-cover"
              />
            </div>

            <div className="space-y-4">
              <Badge variant="neutral">
                <Lock className="h-3.5 w-3.5 text-violet-700" />
                Friendly Companion · Serious Privacy & Safety
              </Badge>
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950">
                Built to Keep Your Trust, Privacy, and Approvals Front &amp;
                Center
              </h2>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white bg-white/80 p-3.5 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-teal-700 font-bold text-xs">
                    <KeyRound className="h-3.5 w-3.5" />
                    OTP Action Cards
                  </div>
                  <p className="text-xs text-zinc-600">
                    What, Why, Impact & Risks shown clearly—plus 6-digit email
                    OTP & immutable snapshots on major updates.
                  </p>
                </div>
                <div className="rounded-2xl border border-white bg-white/80 p-3.5 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-violet-700 font-bold text-xs">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    DPDP Privacy Center
                  </div>
                  <p className="text-xs text-zinc-600">
                    AES-256-GCM encrypted fields, granular consent toggles, JSON
                    export, and OTP-verified data deletion.
                  </p>
                  <Link
                    href="/settings"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-violet-700 hover:underline"
                  >
                    Open Settings →
                  </Link>
                </div>
                <div className="rounded-2xl border border-white bg-white/80 p-3.5 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-amber-700 font-bold text-xs">
                    <Building2 className="h-3.5 w-3.5" />
                    Partner Sandbox
                  </div>
                  <p className="text-xs text-zinc-600">
                    Mock KYC, Account Aggregator, e-Mandates & SIP previews with
                    zero real payment execution.
                  </p>
                  <Link
                    href="/invest-preview"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 hover:underline"
                  >
                    Preview Flow →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
}
