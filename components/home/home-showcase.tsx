"use client";

import * as React from "react";
import {
  ArrowRight,
  Bot,
  Building2,
  CheckCircle2,
  KeyRound,
  Landmark,
  LineChart,
  Lock,
  ShieldCheck,
  SlidersHorizontal,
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
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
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
      className="h-0.5 w-full bg-zinc-100 overflow-hidden"
    >
      <div
        className="h-full bg-emerald-600 transition-[width] duration-150 ease-out"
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
    color: "bg-sky-50 text-sky-800 border-sky-200",
  },
  {
    horizon: "Medium-Term (3–7 Years)",
    band: "7% Low · 9% Base · 11% High",
    vehicles: "PPF / EPF (~7.1%–8.25% EEE), Hybrid / Short-Medium Debt Mix",
    taxNote:
      "PPF/EPF carry sovereign backing and Exempt-Exempt-Exempt tax treatment; blended debt-equity cushions medium goals without full equity drawdowns.",
    color: "bg-amber-50 text-amber-900 border-amber-200",
  },
  {
    horizon: "Long-Term (7+ Years)",
    band: "9% Low · 12% Base · 14% High",
    vehicles: "Broad Diversified Equity SIP Categories & NPS Equity/Balanced",
    taxNote:
      "Prudent planning haircuts index highs to ~11%–12% Base. Equity LTCG carries ₹1.25L annual exemption (12.5% above cap; 20% STCG).",
    color: "bg-emerald-50 text-emerald-900 border-emerald-200",
  },
];

const TAX_PILLARS = [
  {
    section: "Section 80C",
    cap: "Up to ₹1,50,000",
    regime: "Old Regime Only",
    examples: "EPF, PPF, ELSS, Term Life, Home Loan Principal, SSY, NSC",
  },
  {
    section: "NPS 80CCD(1B) & 80CCD(2)",
    cap: "₹50,000 (1B) · Up to 14% (2)",
    regime: "1B: Old · Employer 80CCD(2): Both",
    examples: "Additional Tier-1 NPS deduction over & above the ₹1.5L 80C cap",
  },
  {
    section: "Section 80D Health Cover",
    cap: "₹25,000 – ₹1,00,000",
    regime: "Old Regime Only",
    examples: "₹25K self + ₹25K parents (₹50K each if 60+ senior citizen)",
  },
  {
    section: "Standard Deduction & 87A",
    cap: "₹75K New · ₹50K Old",
    regime: "FY 2026-27 Default New Regime",
    examples: "New Regime rebate covers income up to ₹12L without lock-ins",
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
  },
  {
    step: "02",
    title: "5-Pillar Plan Health Score",
    body: "See your 0–100 score across Emergency Fund, Insurance, Debt Load, Savings Rate, and Goal Progress with exact +X point fixes.",
    href: "/dashboard",
    cta: "Open dashboard",
    icon: LineChart,
  },
  {
    step: "03",
    title: "Life Events, Trade-offs & Timeline",
    body: "Test a raise, job loss, baby, or Rent-vs-Buy comparison and drag goal markers along your life timeline live.",
    href: "/what-if",
    cta: "Explore what-ifs",
    icon: SlidersHorizontal,
  },
  {
    step: "04",
    title: "Tool-Grounded Buddy & OTP Cards",
    body: "Ask questions in English, Hindi, or Telugu with Web Speech voice support and approve changes through OTP Action Cards.",
    href: "/chat",
    cta: "Talk to FutureBuddy",
    icon: Bot,
  },
];

export function HomeScrollShowcase() {
  useScrollReveal();

  return (
    <div className="space-y-16">
      {/* Section 2: Indian Investment & Planning Benchmarks */}
      <section id="investments" className="scroll-mt-24 space-y-6 fb-reveal">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Badge className="mb-2">
              <TrendingUp className="h-3.5 w-3.5" />
              Verified India Planning Benchmarks · FY 2026-27
            </Badge>
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
              How FutureBuddy Models Indian Investments & Inflation
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-zinc-600">
              Every goal projection maps horizon length to conservative Low /
              Base / High return bands—never promising returns or recommending
              specific funds.
            </p>
          </div>
          <Link
            href="/compare"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
          >
            Compare Rent vs Buy & Timelines
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {INVESTMENT_BUCKETS.map((b) => (
            <Card
              key={b.horizon}
              className="p-5 space-y-3 transition-transform duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <span
                className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${b.color}`}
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
          <Card className="p-5 space-y-3 bg-gradient-to-br from-white to-emerald-50/40">
            <CardTitle className="text-base">
              Indian Inflation & Allocation Rules Built Into `/lib/finance`
            </CardTitle>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="rounded-xl border border-zinc-200 bg-white p-3">
                <p className="text-zinc-500">General CPI</p>
                <p className="mt-1 font-mono text-base font-bold text-zinc-900">
                  6% p.a.
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200 bg-white p-3">
                <p className="text-zinc-500">Education</p>
                <p className="mt-1 font-mono text-base font-bold text-zinc-900">
                  8–10% p.a.
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200 bg-white p-3">
                <p className="text-zinc-500">Medical</p>
                <p className="mt-1 font-mono text-base font-bold text-zinc-900">
                  10–12% p.a.
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-zinc-600">
              Goals use ordinary end-of-month SIP compounding paired with
              optional annual Step-Up SIPs (`5%–10%`) and age-aware equity glide
              guidelines (`100 − Age` rule of thumb, adjusted by your 6-question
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
                  className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-2.5 space-y-0.5"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-semibold text-zinc-900">
                      {tp.section}
                    </span>
                    <span className="font-mono font-bold text-emerald-700">
                      {tp.cap}
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-amber-800">
                    {tp.regime}
                  </p>
                  <p className="text-[11px] text-zinc-600">{tp.examples}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* Section 3: Interactive Companion Workflow */}
      <section id="workflow" className="scroll-mt-24 space-y-6 fb-reveal">
        <div>
          <Badge className="mb-2">
            <Landmark className="h-3.5 w-3.5" />
            End-to-End Companion Flow
          </Badge>
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
            Four Steps From Financial Stress to Calm Clarity
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {JOURNEY_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.step}
                className="p-5 flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-emerald-700">
                      STEP {item.step}
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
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
                  className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
                >
                  {item.cta}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Section 4: Security, Consent & Partner Readiness */}
      <section id="security" className="scroll-mt-24 space-y-6 fb-reveal">
        <div>
          <Badge className="mb-2">
            <Lock className="h-3.5 w-3.5" />
            Privacy-First & SEBI/DPDP Ready Architecture
          </Badge>
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
            Safety Guardrails, Step-Up OTP & Mock Partner Sandbox
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="p-5 space-y-2">
            <div className="flex items-center gap-2 text-emerald-700 font-semibold text-sm">
              <KeyRound className="h-4 w-4" />
              OTP Action Cards & Plan Snapshots
            </div>
            <p className="text-xs leading-relaxed text-zinc-600">
              Goal changes, saving target shifts, and scenario adoptions show
              What, Why, Impact, and Risks, require 6-digit email OTP for major
              changes, and write immutable `PlanVersion` + `AuditLog` entries.
            </p>
          </Card>
          <Card className="p-5 space-y-2">
            <div className="flex items-center gap-2 text-emerald-700 font-semibold text-sm">
              <ShieldCheck className="h-4 w-4" />
              AES-256-GCM + DPDP Controls
            </div>
            <p className="text-xs leading-relaxed text-zinc-600">
              Emails, display names, notes, and user-entered goal/debt labels
              are encrypted at rest. Manage or revoke consents, export all data
              as JSON, or delete your account cleanly in Settings.
            </p>
            <Link
              href="/settings"
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline"
            >
              Open Privacy Center & Settings
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Card>
          <Card className="p-5 space-y-2">
            <div className="flex items-center gap-2 text-emerald-700 font-semibold text-sm">
              <Building2 className="h-4 w-4" />
              Phase 2 Mock Partner Sandbox
            </div>
            <p className="text-xs leading-relaxed text-zinc-600">
              Preview KYC readiness, Account Aggregator fetch, NPCI e-mandates,
              and SIP allocations using mock-only `/lib/partners`
              interfaces—zero real payment execution until licensed partner
              onboarding.
            </p>
            <Link
              href="/invest-preview"
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline"
            >
              Open Partner Preview
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Card>
        </div>
      </section>
    </div>
  );
}
