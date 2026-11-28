import type { Metadata } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import "../globals.css";

export const metadata: Metadata = {
  title: "DhanSaathi — Calm Money Companion for India (FutureBuddy)",
  description:
    "Plan goals in INR, explore trade-offs safely, and track monthly progress with deterministic math.",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className="h-full antialiased">
      <body className="relative min-h-full text-zinc-900 font-sans flex flex-col">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="fb-blob absolute -top-24 -left-20 h-96 w-96 bg-gradient-to-br from-amber-200/55 via-rose-200/45 to-orange-100/40 blur-3xl" />
          <div className="fb-blob absolute top-1/4 -right-24 h-[26rem] w-[26rem] bg-gradient-to-bl from-emerald-200/50 via-teal-200/45 to-cyan-100/40 blur-3xl" />
          <div className="fb-blob absolute bottom-0 left-1/3 h-80 w-80 bg-gradient-to-tr from-violet-200/45 via-fuchsia-100/40 to-sky-200/45 blur-3xl" />
        </div>
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
