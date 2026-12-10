# Next.js Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert the existing static Daily page into a working Next.js App Router application while preserving its design and browser behavior.

**Architecture:** Use a `src/app` App Router structure with a server-rendered static page, global native CSS, and one narrow client component for local date and scroll reveal behavior. Keep all display data static and avoid application runtime dependencies beyond Next.js and React.

**Tech Stack:** Next.js App Router, React, TypeScript, npm, native CSS, Node's built-in test runner.

**Spec:** `docs/superpowers/specs/2026-12-10-nextjs-migration-design.md`

## Global Constraints

- Keep the current Chinese page copy, card contents, demo values, and visual design.
- Use App Router, TypeScript, npm, and native global CSS.
- Do not add persistence, data fetching, APIs, authentication, or backend services.
- Use browser-local date semantics and keep the displayed and machine-readable dates on the same local calendar day.
- Respect reduced-motion preference and keep content visible without `IntersectionObserver`.
- Preserve the narrow-screen single-column layout and blur fallback.
- Run through the Next.js development or production server; direct `index.html` opening is no longer a requirement.

## Review Focus

- **Server/client date disagreement:** render without hydration warnings and update to the browser's local date after mount; assert date output and local ISO key with fixed local dates.
- **Local midnight and timezone boundaries:** machine-readable date uses local year/month/day rather than UTC conversion; covered by local-date unit tests.
- **No `IntersectionObserver`:** all reveal content remains visible; verify with a browser smoke check.
- **Reduced motion enabled:** reveal content is immediately visible and transitions are suppressed; verify CSS and browser behavior.
- **Narrow viewport:** header and cards fit without horizontal overflow and stack to one column; inspect at mobile viewport widths.

---

### Task 1: Scaffold the Next.js application

**Files:**
- Create: `.gitignore`
- Create: `package.json`
- Create: `package-lock.json`
- Create: `tsconfig.json`
- Create: `next.config.ts`
- Create: `next-env.d.ts`
- Create: `src/app/layout.tsx`
- Create: `src/app/globals.css`
- Create: `src/app/page.tsx` (temporary minimal route, replaced in Task 3)

**Interfaces:**
- Produces npm scripts `dev`, `build`, `start`, `typecheck`, and `test` for later tasks.
- Root layout sets Chinese document language and page metadata.

- [x] **Step 1: Add the minimal Next.js, React, TypeScript, and Node test-runner scripts/configuration using npm.** Select a stable Next.js version compatible with the installed Node.js runtime and record exact resolutions in the lockfile. Do not add a styling or UI library.
- [x] **Step 2: Add a minimal App Router root layout and temporary route.** Set `lang="zh-CN"` and preserve the page title/description in metadata.
- [x] **Step 3: Install from the manifest and lockfile with `npm install`.**
- [x] **Step 4: Run `npm run typecheck` and `npm run build`.** Confirm the scaffold produces a production build before migrating the page.

### Task 2: Preserve local date behavior with a tested client boundary

**Files:**
- Create: `src/lib/local-date.ts`
- Create: `src/lib/local-date.test.ts`
- Create: `src/app/daily-effects.tsx`
- Modify: `package.json`

**Interfaces:**
- `formatLocalDate(date: Date): string` formats the date with `zh-CN` in the runtime's local timezone.
- `localDateKey(date: Date): string` returns a `YYYY-MM-DD` key built from local calendar fields.
- `DailyEffects` accepts `children: React.ReactNode`, renders the client-only date label, and observes `.reveal` elements after mount.

- [x] **Step 1: Write failing Node tests for `formatLocalDate` and `localDateKey`.** Cover a fixed local calendar date and a timezone-offset date whose UTC day differs from the local day.
- [x] **Step 2: Run `npm test` and confirm the tests fail because the helpers do not exist.**
- [x] **Step 3: Implement the two pure date helpers in `src/lib/local-date.ts`.** Keep formatting in `zh-CN` and construct the date key from local year/month/day fields.
- [x] **Step 4: Run `npm test` and confirm both date tests pass.**
- [x] **Step 5: Implement `DailyEffects` as a client component.** Set the date after mount to avoid server/client timezone hydration mismatch; observe `.reveal` nodes with `IntersectionObserver`, unobserve each once visible, and mark all visible immediately when reduced motion is requested or the API is absent.
- [x] **Step 6: Run `npm run typecheck` and `npm test`.**

### Task 3: Migrate the page and verify the complete app

**Files:**
- Create: `src/app/page.test.ts`
- Modify: `src/app/page.tsx`
- Modify: `src/app/globals.css`
- Modify: `src/app/layout.tsx`
- Modify: `package.json`
- Delete: `index.html`

**Interfaces:**
- The route renders the complete static Daily page and wraps it in `DailyEffects`.
- Global CSS owns the migrated styles and reduced-motion/responsive behavior.

- [ ] **Step 1: Write failing page-content and CSS regression tests.** Assert the existing page's key copy/cards and the 720px mobile breakpoint, reduced-motion rule, and blur fallback.
- [ ] **Step 2: Run `npm test` and confirm the new checks fail against the temporary route and scaffold stylesheet.**
- [ ] **Step 3: Convert the existing HTML content to semantic JSX in `src/app/page.tsx`.** Preserve all current Chinese labels, sample task/habit/weather/quote values, headings, and accessibility labels; use React attribute names.
- [ ] **Step 4: Move the existing CSS into `src/app/globals.css`.** Preserve design tokens, grid breakpoints, glass fallback, hover treatment, reveal transitions, and reduced-motion rules.
- [ ] **Step 5: Update the root layout to import global CSS and set page metadata.** Keep the main page server-rendered outside the narrow `DailyEffects` client boundary.
- [ ] **Step 6: Delete the migrated `index.html`.**
- [ ] **Step 7: Run `npm run typecheck`, `npm test`, and `npm run build`.** Confirm all pass.
- [ ] **Step 8: Run the production server and smoke-check the route in a browser.** Verify all four information cards, local date, reveal behavior, reduced-motion fallback, and a narrow viewport with no horizontal overflow.
- [ ] **Step 9: Review `git diff` for accidental content/style changes and check `git status`.**
