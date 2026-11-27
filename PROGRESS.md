# FutureBuddy — Project Progress

## Current Phase

Phase 1: Planning, Education, and Monthly Progress Tracking (No money movement)

## Task 1–7 Summary

- **Task 1**: Next.js 16 App Router + TypeScript + Tailwind v4 + `next-intl` (`en`/`hi`/`te`) + Indian INR formatting.
- **Task 2**: Repo architecture, Prisma 7 schema (18 models + `OtpChallenge` + `Session`), AES-256-GCM field encryption, Email + OTP auth.
- **Task 3**: Pure deterministic `/lib/finance` engine with status flags on edge cases.
- **Task 4**: Multi-step onboarding wizard with consent gate, tooltips, save-and-resume, 6-question risk questionnaire, and `generatePlan()` summary.
- **Task 5**: Dashboard with goal cards, required vs. actual monthly saving, Low/Base/High Recharts projections, disclaimer, and 5-pillar Plan Health Score (0–100) + top 3 `+X points` cards + monthly `HealthScoreSnapshot`.
- **Task 6**: Life-Event Simulator (8 presets + custom), Trade-off Sliders, and Saved Scenarios CRUD.
- **Task 7**: Side-by-side Scenario Comparison (Plan A vs. Plan B, Rent & Invest vs. Buy a Home, 5/10/20y net worth) and accessible Interactive Goal Timeline.

---

## Task 8: Tool-Calling AI Chat Buddy, Monthly Check-In, Nudges & 30-Prompt Eval Gate

**Status:** Completed

### What Was Completed

- Implemented all 8 deterministic AI tools (`lib/ai/tools/index.ts`, `lib/ai/tools/tools.test.ts`):
  - `get_profile_summary`, `get_plan`, `run_what_if`, `run_life_event`, `get_health_score`, `compare_scenarios`, `explain_assumptions`, `propose_goal_change` (always returns `requiresConfirmation: true`, never mutates DB directly).
- Upgraded `lib/ai/prompts/system.ts` & `lib/ai/wrapper.ts`:
  - Provider-agnostic tool-calling loop for `gemini`, `openai-compatible`, and deterministic tool-driven `mock`.
  - Redacts emails, Indian mobile numbers, PAN, OTPs, passwords, and bank/Aadhaar account numbers; refuses credential submissions and unauthorized execution (explaining Phase 2 requires a licensed partner with explicit approval).
- Built 30-prompt adversarial safety eval suite (`lib/ai/evals/adversarial.ts`, `lib/ai/evals/adversarial.test.ts`, `lib/ai/evals/guardrails.ts`) covering guaranteed returns, specific stock/fund picks, prompt injection, numbers-from-memory traps, and credentials/execution traps, wired into `npm run evals` and `prebuild` (`package.json`) so build fails if guardrails break.
- Built deterministic proactive nudges (`lib/finance/nudges.ts`, `lib/finance/nudges.test.ts`) and 2-minute guided Monthly Check-In processor (`lib/checkin/processor.ts`, `lib/checkin/processor.test.ts`).
- Added API routes (`/api/chat`, `/api/chat/confirm-change`, `/api/checkin`) and mobile-first UI (`app/[locale]/chat/page.tsx`, `components/chat/buddy-chat-view.tsx`) with `en`/`hi`/`te` translations and Playwright E2E test (`tests/e2e/chat.spec.ts`).

### Files Created / Changed

- `lib/finance/nudges.ts`, `lib/finance/nudges.test.ts`, `lib/finance/index.ts`
- `lib/ai/prompts/system.ts`, `lib/ai/tools/index.ts`, `lib/ai/tools/tools.test.ts`, `lib/ai/wrapper.ts`
- `lib/ai/evals/guardrails.ts`, `lib/ai/evals/adversarial.ts`, `lib/ai/evals/adversarial.test.ts`
- `lib/checkin/processor.ts`, `lib/checkin/processor.test.ts`
- `app/api/chat/route.ts`, `app/api/chat/confirm-change/route.ts`, `app/api/checkin/route.ts`
- `components/chat/buddy-chat-view.tsx`, `app/[locale]/chat/page.tsx`
- `app/[locale]/page.tsx`, `components/dashboard/dashboard-view.tsx`, `components/what-if/what-if-lab.tsx`, `components/compare/scenario-comparison-view.tsx`
- `locales/en.json`, `locales/hi.json`, `locales/te.json`, `package.json`, `tests/e2e/chat.spec.ts`

### Tests & Checks

- `npx next typegen`: Passing
- `npm run format:check`: Passing
- `npm run typecheck`: Passing
- `npm run lint`: Passing
- `npm run evals`: Passing (2 test files, 6 tests covering 30 adversarial prompts; wired into `prebuild`)
- `npm test` (`vitest run`): Passing (18 test files, 52 tests)
- `tests/e2e/chat.spec.ts`: Written, pending local server run.

### Decisions Made

- **Build-Gating Evals**: Wired `"prebuild": "npm run evals"` in `package.json` so `npm run build` automatically runs all 30 adversarial safety evals and aborts if any guardrail breaks.
- **Explicit Confirmation for Mutations**: Both `propose_goal_change` (`/api/chat/confirm-change`) and Monthly Check-In (`/api/checkin`) require `confirmed: true` before updating profile/goal data or persisting `PlanVersion`/`CheckIn`/`Streak`/`AuditLog`.

### Open Questions

- Task 8 complete; moving on to Task 9 (Full i18n, Browser Voice Controls, Habit Streaks & Emergency Milestones, Configurable Tax-Saving Nudges).

## Task 9 — Full i18n, Browser Voice Controls, Habits & Milestones, and Tax-Saving Nudges

### Completed

- **Full i18n & Regional Readiness (`en`, `hi`, `te` active; `ta`, `kn`, `mr`, `bn` ready)**:
  - Created `lib/i18n/config.ts` (`ACTIVE_LOCALES`, `PLANNED_LOCALES`, `LOCALE_METADATA`, `getLocaleMetadata`) and refactored `lib/format/inr.ts` so INR and compact lakh/crore formatting work across all 7 Indian locales (`en`, `hi`, `te`, `ta`, `kn`, `mr`, `bn`).
  - Updated `lib/ai/wrapper.ts`, `lib/ai/types.ts`, and `lib/ai/prompts/system.ts` so deterministic buddy tool routing (`selectMockToolsForIntent`) and replies (`formatDeterministicReply`) work natively in English, Hindi, and Telugu while system prompts scale via `SupportedLocale`.
  - Expanded `locales/en.json`, `locales/hi.json`, and `locales/te.json` with `gamification`, `tax`, and browser speech keys, and documented activating `ta`/`kn`/`mr`/`bn` in `README.md`.
- **Browser Voice Input & Spoken Replies (`components/chat/use-speech.ts`, `components/chat/buddy-chat-view.tsx`)**:
  - Built `useBrowserSpeech(locale)` with Web Speech API feature detection (`SpeechRecognition` / `webkitSpeechRecognition` + `speechSynthesis`), mic button to dictate into chat, spoken-reply toggle, per-message "Listen" button, and an accessible text fallback banner when voice input is unavailable.
- **Habit Streaks & Emergency Milestones (`lib/finance/gamification.ts`, `components/gamification/habits-and-milestones.tsx`, `app/api/preferences/route.ts`, `prisma/schema.prisma`)**:
  - Built pure deterministic `evaluateHabitsAndMilestones` tracking check-in streak, on-time saving streak, and 25/50/75/100% emergency cushion milestones with `.fb-celebrate` CSS animation (`app/globals.css`, respects `prefers-reduced-motion`).
  - Added `gamificationEnabled` boolean to `Profile` in `prisma/schema.prisma`, `/api/preferences` GET/POST route with `AuditLog`, and persistent toggle on Dashboard (`components/dashboard/dashboard-view.tsx` via localStorage + `/api/preferences`).
- **Tax-Saving Nudges (`lib/finance/tax-nudges.ts`, `components/dashboard/tax-nudges-card.tsx`)**:
  - Built pure deterministic `evaluateTaxSavingNudges` and `resolveIndianFinancialYear` with configurable `CONFIGURABLE_TAX_LIMITS_BY_FY` (Section 80C ₹1.5L, NPS 80CCD(1B) ₹50K, 80D self/parents ₹25K/₹50K), clear FY display, Old/New regime toggle, and days-before-March-31 year-end reminders.

### Files Changed

- `lib/i18n/config.ts`, `lib/format/inr.ts`, `lib/format/inr.test.ts`
- `lib/finance/tax-nudges.ts`, `lib/finance/tax-nudges.test.ts`, `lib/finance/gamification.ts`, `lib/finance/gamification.test.ts`, `lib/finance/index.ts`
- `lib/ai/wrapper.ts`, `lib/ai/types.ts`, `lib/ai/prompts/system.ts`, `lib/ai/tools/tools.test.ts`
- `prisma/schema.prisma`, `app/api/preferences/route.ts`
- `components/chat/use-speech.ts`, `components/chat/buddy-chat-view.tsx`
- `components/gamification/habits-and-milestones.tsx`, `components/dashboard/tax-nudges-card.tsx`, `components/dashboard/dashboard-view.tsx`
- `app/globals.css`, `locales/en.json`, `locales/hi.json`, `locales/te.json`, `README.md`, `tests/e2e/i18n-habits-tax.spec.ts`

### Tests & Checks

- `npx prisma validate && npx prisma generate`: Passing
- `npm run format:check`: Passing
- `npm run typecheck`: Passing
- `npm run lint`: Passing
- `npm run evals`: Passing (2 test files, 6 tests)
- `npm test` (`vitest run`): Passing (20 test files, 59 tests)
- `npx playwright test tests/e2e/i18n-habits-tax.spec.ts`: Blocked in current environment — Playwright Chromium headless shell executable missing (`npx playwright install` required).

### Decisions Made

- **Privacy-Safe Gamification Toggle**: Gamification can be disabled cleanly from the Dashboard (`gamificationEnabled` on `Profile` + `futurebuddy:prefs:v1` localStorage fallback), hiding celebration banners and progress visuals without altering financial math.
- **FY-Configurable Tax Data**: Kept 80C/NPS/80D caps in `CONFIGURABLE_TAX_LIMITS_BY_FY` so future financial years update via data rather than hardcoded UI strings.

### Open Questions

- None blocking; ready for Privacy Center (Export-My-Data, Delete-My-Data, ConsentLog/AuditLog viewer) next.

### Next Step

- **Task 10**: Build Privacy Center (`ConsentLog` & `AuditLog` viewer, Export-My-Data JSON, Delete-My-Data cascade flow) and final end-to-end polish.
