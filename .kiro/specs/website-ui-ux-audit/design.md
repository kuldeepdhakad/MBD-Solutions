# Design Document

## Overview

This document describes how to audit and repair the MBD Solutions website (Next.js 14 App Router, Tailwind CSS, next-themes) to deliver a production-ready, premium experience in both light and dark modes, with no duplicate content, clean branding, and consistent design tokens throughout.

The strategy is **surgical repair, not rewrite**: every existing route, API, form, and integration is preserved. Changes are limited to fixing CSS token misuse, removing dead files, eliminating duplicated content, and aligning typography and spacing to the existing design system.

**Tech stack:** Next.js 14 App Router · TypeScript · Tailwind CSS · CSS custom properties · next-themes (`attribute="class"`) · Framer Motion · Three.js (globe) · Radix UI Slot · TanStack Query

---

## Architecture

### Theme system

```
globals.css
  :root { light tokens }         ← loaded on <html> always
  .dark { dark override tokens } ← applied by next-themes when dark class is present

tailwind.config.ts
  colors mapped to CSS vars      ← bg-surface = var(--surface), etc.

Providers (next-themes ThemeProvider)
  attribute="class"              ← adds/removes .dark on <html>
  defaultTheme="light"
  enableSystem=false
  disableTransitionOnChange      ← prevents FOUC on toggle
```

The design system is already correct. The bugs are entirely caused by components that **hardcode hex colors** instead of using the token classes that map to CSS variables. No new theme infrastructure is needed.

### Design token reference

| Token class | Light value | Dark value | Usage |
|---|---|---|---|
| `bg-background` | `#f8f5ef` | `#040d24` | Page body background |
| `bg-surface` | `#ffffff` | `#071b4d` | Cards, modals, header |
| `bg-panel` | `#f8f5ef` | `#0a2568` | Alternate section bands |
| `bg-primary` | `#071b4d` | `#1e73ff` | CTA blocks, footer |
| `bg-accent` | `#1e73ff` | `#4d94ff` | Buttons, highlights |
| `text-foreground` | `#071b4d` | `#f8f5ef` | Display headings, body |
| `text-primary` | `#071b4d` | `#1e73ff` | Section headings |
| `text-muted` | `#5a6b8a` | `#93a8c8` | Descriptions, metadata |
| `text-secondary` | `#0a2568` | `#93b4ff` | Body text, list items |
| `text-accent` | `#1e73ff` | `#4d94ff` | Eyebrows, highlights |
| `border-border` | `#ececec` | `rgba(236,236,236,0.12)` | All card/section borders |

### Typography scale (design system classes — must be used)

| Class | Size range | Weight | Use |
|---|---|---|---|
| `text-display` | `1.75rem–3.25rem` | `font-semibold` | Hero `h1` |
| `text-heading` | `1.5rem–2.25rem` | `font-semibold` | Section `h2` |
| `text-subheading` | `1.125rem–1.5rem` | `font-semibold` | Sub-section `h3` |
| `text-base` / `text-sm` | `1rem` / `0.875rem` | `font-normal` | Body, card copy |
| `text-xs uppercase tracking-[0.18em]` | `0.75rem` | `font-medium` | Eyebrow labels |

---

## Component-level fixes

### 1. `lib/site.ts` — branding

**Problem:** `legalName` and `title` contain "Pvt. Ltd." which renders in page titles, footer, hero eyebrow, and all metadata.

**Fix:**
```ts
legalName: "Mon Bai Dhakad Solutions"          // was: "... Pvt. Ltd."
title: "MBD Solutions — Software for India"    // was: "... Pvt. Ltd. (MBD Solutions)"
description: "MBD Solutions (Mon Bai Dhakad Solutions) builds websites, mobile apps, ERP systems, AI solutions and digital marketing tools for businesses across India."
```

Also remove "Pvt. Ltd." from every hardcoded metadata description in page files.

---

### 2. `components/layout/header.tsx` — dark mode + active state

**Problem A:** `scrolled || isDark` permanently applies the opaque header background in dark mode from page load, before any scroll occurs.

**Fix:** Remove `isDark` from the condition. Apply a dark-mode base background separately with Tailwind:
```tsx
// Before
scrolled || isDark
  ? "border-b border-border bg-surface/90 shadow-soft backdrop-blur-xl"
  : "border-b border-transparent bg-background/80 backdrop-blur-sm"

// After
scrolled
  ? "border-b border-border bg-surface/90 shadow-soft backdrop-blur-xl"
  : "border-b border-transparent bg-background/80 backdrop-blur-sm dark:bg-background/90 dark:backdrop-blur-sm"
```

**Problem B:** Active nav links render as `text-muted` even on the current page. The `data-active` attribute is set but the CSS nav-underline only shows an underline, not a text colour change.

**Fix:** Add conditional text class to each nav link:
```tsx
className={cn(
  "nav-underline rounded-lg px-2.5 py-2 text-sm font-medium transition duration-200",
  isActive(item.href)
    ? "text-primary"
    : "text-muted hover:text-primary",
)}
```

**Problem C:** Mobile drawer item backgrounds use `bg-background` and `hover:bg-background` — works in light mode but in dark mode the active item becomes invisible.

**Fix:** Replace with `bg-panel` for the active state which has visible contrast in dark mode:
```tsx
isActive(item.href)
  ? "bg-panel text-primary"
  : "text-muted hover:bg-panel hover:text-primary"
```

---

### 3. `components/home/hero-section.tsx` — orphaned, dead code

This component is **not imported anywhere** in the active build. It hardcodes `bg-[#F8FAFC]`, `text-[#0b1736]`, `border-[#E5E7EB]`, `bg-white`, etc. throughout.

**Fix:** Delete the file. The homepage hero is defined inline in `app/page.tsx` and already uses correct CSS token classes.

---

### 4. `components/home/globe.tsx` — dark mode mesh colour

**Problem:** Globe mesh colour is hardcoded `"#071B4D"` — identical to the dark background (`--background: #040d24` / `--surface: #071b4d`), making it invisible in dark mode.

**Fix:** Accept a `theme` prop passed from the client wrapper, or read from a `data-theme` attribute:
```tsx
// In HeroGlobeClient (hero-globe.tsx)
const { resolvedTheme } = useTheme();
return <HeroGlobe theme={resolvedTheme} />;

// In globe.tsx
export function HeroGlobe({ theme = "light" }: { theme?: string }) {
  // ...
  const meshColor = theme === "dark" ? "#1e3a8a" : "#071B4D";
  const wireColor = theme === "dark" ? "#4d94ff" : "#1E73FF";
  // ...
}
```

---

### 5. `components/home/service-card-premium.tsx` — dark mode

**Problem:** No hardcoded colors here — this component uses correct token classes throughout. The `hover:border-accent/30` and `hover:shadow-glow` work in both themes. The gradient overlay `from-primary/80` works correctly.

**Minor fix only:** The 3D tilt uses `useMotionValue`, `useSpring`, `useTransform` from framer-motion — heavy for a hover effect. Replace with a CSS-only `group-hover:rotate-[0.5deg] transition` to reduce JS payload. This is optional if bundle size is acceptable.

---

### 6. `components/premium/pricing-showcase.tsx` — dark mode

**Problem:** The non-popular plan uses `bg-surface/80 backdrop-blur-sm` which works, but the popular plan uses `bg-gradient-to-b from-accent/10 to-surface` — in dark mode `--surface` is `#071b4d` making the gradient bottom near-black. This is actually fine visually.

**No fix needed** beyond verifying the `ring-2 ring-accent/20` renders correctly in dark. No hardcoded hex values present.

---

### 7. `components/premium/contact-showcase.tsx` — tokens

**Problem:** Uses `.glass` utility class (defined in globals.css as `bg-surface/88% border border-border backdrop-blur`) which works correctly. No hardcoded hex values present.

**No fix needed.**

---

### 8. `components/premium/about-showcase.tsx` — duplicates + typography

**Problems:**
- Hardcodes `text-3xl font-bold` / `text-4xl font-bold` for section headings.
- Contains a static stats grid (`100+`, `50+`, etc.) that duplicates homepage stats.
- Contains an inline "Meet the Founder" CTA card — a third CTA on the About page alongside `CTABand`.

**Fixes:**
- Replace `text-3xl font-bold`, `text-4xl font-bold` → `text-heading font-semibold`.
- Replace `text-2xl font-bold` subheadings → `text-subheading font-semibold`.
- Remove the entire stats grid block (the four `100+` / `50+` / `24×7` / `99%` cards).
- Remove the "Meet the Founder" CTA card — link to `/founder` from the story copy instead.

---

### 9. `components/home/technology-stack-section.tsx` — typography

**Problems:** `text-3xl font-bold` / `text-4xl font-bold` section headings.

**Fix:** `text-heading font-semibold` for the main heading, `text-xs font-medium uppercase tracking-[0.18em] text-accent` for the eyebrow.

---

### 10. `app/page.tsx` — homepage duplicate cleanup

**Problems:**
- "Why MBD Solutions" section contains an inline `Card` with "Ready to start?" — a CTA that duplicates `CTABand` immediately below.
- FAQ section renders even when `data?.faqs` is empty.
- "Our Development Process" renders even when `data?.processSteps` is empty.
- "Latest Insights" blog section renders even when `data?.blogs` is empty.

**Fixes:**
- Remove the inline "Ready to start?" `Card` from the About section. Keep the bullet list and the office image.
- Wrap `processSteps`, `blogs`, and `faqs` sections in `{data?.processSteps?.length > 0 && ...}` guards.

---

### 11. `app/testimonials/page.tsx` — duplicate render

**Problem:** Renders `TestimonialsShowcase` then `TestimonialsGrid` with identical data.

**Fix:** Remove the second section entirely. Keep only `TestimonialsShowcase`.

---

### 12. `components/ui/section.tsx` — PageHero h1 size

**Problem:** `PageHero` uses `text-heading font-semibold sm:text-4xl md:text-5xl` which breaks the design system by hardcoding responsive sizes. `PageHeroPremium` uses `text-display font-bold`.

**Fix:** Align `PageHero` h1 to `text-display font-semibold` (matches the display scale already in the config). Remove the ad-hoc `sm:text-4xl md:text-5xl` overrides.

---

### 13. Dead effect components

The following are confirmed unused (no import sites in the production build):
- `effects/custom-cursor.tsx`
- `effects/lenis-scroll.tsx`
- `effects/smooth-scroll.tsx`
- `effects/magnetic-wrap.tsx`
- `effects/premium-background.tsx`
- `effects/gsap-reveal.tsx` (in `premium/gsap-reveal.tsx`)

**Fix:** Delete all six files. They ship JS in the bundle even when tree-shaking misses side effects.

---

### 14. Orphaned home components

The following files in `components/home/` have zero import sites:
- `hero-section.tsx` — orphaned hero duplicate
- `hero-ecosystem.tsx`
- `hero-macbook-dashboard.tsx`
- `hero-macbook-showcase.tsx`
- `hero-metrics.tsx`
- `hero-trust-strip.tsx`
- `digital-command-center.tsx`
- `command-center-globe.tsx`
- `enterprise-globe.tsx`
- `premium-globe.tsx`

`premium-globe-client.tsx` is imported by `hero-section.tsx` (which is itself orphaned), so it is also unused once `hero-section.tsx` is deleted.

**Fix:** Delete all eleven files.

---

### 15. `components/home/testimonials-grid.tsx` — consolidation

`TestimonialsGrid` is structurally identical to `TestimonialsShowcase`. Its only import site is `app/testimonials/page.tsx` where it creates the duplicate render.

**Fix:** Delete `testimonials-grid.tsx`. Update `app/testimonials/page.tsx` to remove the second section.

---

### 16. Footer responsiveness

**Problem:** Footer uses `lg:grid-cols-6` but no intermediate breakpoint. On tablet (768–1023px) all six columns try to fit in a narrow grid.

**Fix:** Change grid to `grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6`.

---

### 17. `PortfolioShowcase` — RTL bleed on mobile

**Problem:** `lg:[direction:rtl]` on the article element causes RTL text direction to bleed on some mobile browsers when the viewport is between breakpoints.

**Fix:** Apply direction only to the grid container, not the article:
```tsx
<article className={`group grid items-center gap-8 overflow-hidden rounded-3xl border border-border bg-surface shadow-card lg:grid-cols-2`}>
  <div className={`relative ... ${index % 2 === 1 ? "lg:order-last" : ""}`}>
```
Use `lg:order-last` on the image column instead of `direction:rtl`.

---

### 18. `app/page.tsx` hero — accessibility

**Problem:** The hero section has `aria-labelledby="home-hero-heading"` but the h1 `id="home-hero-heading"` is correct. No fix needed.

**Minor improvement:** The globe wrapper div has `aria-hidden="true"` — correct. The status text "Serving clients across India" should be `role="status"` for screen readers.

---

### 19. FAQ accordion — shared component extraction

**Problem:** Homepage and `/faqs` page both use identical `<details>/<summary>` markup inline, with no shared component.

**Fix:** Create `components/shared/faq-accordion.tsx` that accepts `faqs: {id, question, answer}[]` and renders the accordion. Both `app/page.tsx` and `app/faqs/page.tsx` import and use it. This is a minor extraction — the existing markup is already accessible.

---

### 20. Metadata descriptions — remove hardcoded "Pvt. Ltd."

Pages with hardcoded descriptions to update:
- `app/portfolio/page.tsx`
- `app/services/page.tsx`
- `app/pricing/page.tsx`
- `app/contact/page.tsx`
- `app/testimonials/page.tsx`
- `app/faqs/page.tsx`

**Fix:** Replace inline description strings referencing "Pvt. Ltd." with descriptions that use the brand name "MBD Solutions".

---

## Responsive layout summary

| Component | Mobile (< 640px) | Tablet (640–1023px) | Desktop (≥ 1024px) |
|---|---|---|---|
| Hero | Single column, globe below text | Single column | Two-column `1.15fr 0.85fr` |
| Services grid | 1 col | 2 col | 3 col |
| Products grid | 1 col | 2 col | 3 col |
| Portfolio | 1 col stacked | 1 col | 2 col alternating |
| Industries | 1 col | 2 col | 4 col |
| Stats | 2 col | 2 col | 4 col |
| Technology stack | 2 col | 3 col | 6 col |
| Testimonials | 1 col | 2 col | 3 col |
| Footer | 1 col | 3 col | 6 col |

---

## Error handling

- All `Section` guards (`{data?.blogs?.length > 0 && <Section>...</Section>}`) prevent empty headings from rendering.
- File deletions are preceded by an import-site grep to confirm zero usages.
- The build is run after each logical group of changes to surface missing-module errors early.

---

## Testing strategy

After implementation, verify manually and via build:

1. **Build check:** `npm run build` in `apps/web` — zero TypeScript/module errors.
2. **Dark mode:** Toggle theme on every page; check header, cards, text, borders, globe, CTABand, footer.
3. **Light mode:** Same pages; ensure no regressions from token substitutions.
4. **Mobile (375px):** No horizontal overflow; buttons full-width; nav drawer works.
5. **Tablet (768px):** Footer shows 3-col; hero is single-column.
6. **Duplicate check:** Testimonials page shows each testimonial once; homepage has one CTA per page load.
7. **Branding check:** No "Pvt. Ltd." appears in any rendered page, page title, or meta description.
8. **Accessibility:** Tab through nav, FAQ accordions open/close with keyboard; globe has `aria-hidden`.

---

## Implementation order (wave plan)

This maps directly to the task plan:

| Wave | Work |
|---|---|
| 0 | Branding fix in `lib/site.ts`; metadata description cleanup in page files |
| 1 | Delete all orphaned/dead components (11 home + 6 effects + 1 testimonials-grid + 11 total); confirm build passes |
| 2 | Fix header: scroll-only condition, active nav link colours, mobile drawer token classes |
| 3 | Fix globe dark mode: pass theme prop through client wrapper |
| 4 | Fix typography: `about-showcase`, `technology-stack-section`, `ui/section.tsx` PageHero h1 |
| 5 | Remove duplicate stats from `about-showcase`; remove inline CTA card from homepage; add empty-section guards on homepage |
| 6 | Fix `app/testimonials/page.tsx` — remove duplicate render |
| 7 | Extract `FaqAccordion` shared component; update homepage and `/faqs` page |
| 8 | Fix footer grid for tablet; fix `PortfolioShowcase` RTL to `order-last` |
| 9 | Fix remaining metadata descriptions (remove "Pvt. Ltd."); final build + theme smoke test |

---

## Components and Interfaces

### Files to delete

| File | Reason |
|---|---|
| `components/home/hero-section.tsx` | Orphaned; duplicates homepage hero |
| `components/home/hero-ecosystem.tsx` | Orphaned; no import site |
| `components/home/hero-macbook-dashboard.tsx` | Orphaned; no import site |
| `components/home/hero-macbook-showcase.tsx` | Orphaned; no import site |
| `components/home/hero-metrics.tsx` | Orphaned; no import site |
| `components/home/hero-trust-strip.tsx` | Orphaned; no import site |
| `components/home/digital-command-center.tsx` | Orphaned; no import site |
| `components/home/command-center-globe.tsx` | Orphaned; no import site |
| `components/home/enterprise-globe.tsx` | Orphaned; no import site |
| `components/home/premium-globe.tsx` | Orphaned; no import site |
| `components/home/premium-globe-client.tsx` | Only imported by hero-section (also deleted) |
| `components/home/testimonials-grid.tsx` | Duplicate of TestimonialsShowcase |
| `components/effects/custom-cursor.tsx` | Dead code; not registered in Providers |
| `components/effects/lenis-scroll.tsx` | Dead code; no import site |
| `components/effects/smooth-scroll.tsx` | Dead code; no import site |
| `components/effects/magnetic-wrap.tsx` | Dead code; no import site |
| `components/effects/premium-background.tsx` | Dead code; no import site |
| `components/premium/gsap-reveal.tsx` | Dead code; no import site |

### Files to create

| File | Purpose |
|---|---|
| `components/shared/faq-accordion.tsx` | Shared FAQ `<details>/<summary>` accordion extracted from page-inline markup |

### Files to modify (key changes only)

| File | Change summary |
|---|---|
| `lib/site.ts` | Remove "Pvt. Ltd." from legalName, title, description, keywords |
| `components/layout/header.tsx` | Fix scroll condition; add active link colour; fix mobile drawer token classes |
| `components/home/globe.tsx` | Accept `theme` prop; select mesh/wire colour based on theme |
| `components/home/hero-globe.tsx` | Pass `resolvedTheme` from `useTheme()` to `HeroGlobe` |
| `components/home/about-showcase.tsx` → `components/premium/about-showcase.tsx` | Remove static stats grid; remove inline Founder CTA card; fix typography tokens |
| `components/home/technology-stack-section.tsx` | Fix heading token classes |
| `components/ui/section.tsx` (PageHero) | Align h1 to `text-display font-semibold` |
| `components/layout/footer.tsx` | Fix grid breakpoints for tablet |
| `components/home/portfolio-showcase.tsx` | Replace `[direction:rtl]` with `lg:order-last` |
| `app/page.tsx` | Remove inline CTA card; add empty-section guards; remove homepage FAQ section |
| `app/testimonials/page.tsx` | Remove duplicate TestimonialsGrid section |
| `app/portfolio/page.tsx` | Remove "Pvt. Ltd." from metadata description |
| `app/services/page.tsx` | Remove "Pvt. Ltd." from metadata description |
| `app/pricing/page.tsx` | Remove "Pvt. Ltd." from metadata description |
| `app/contact/page.tsx` | Remove "Pvt. Ltd." from metadata description |
| `app/testimonials/page.tsx` | Remove "Pvt. Ltd." from metadata description |
| `app/faqs/page.tsx` | Remove "Pvt. Ltd."; use shared FaqAccordion |

### `HeroGlobe` updated interface

```typescript
// components/home/globe.tsx
export function HeroGlobe({ theme = "light" }: { theme?: string }): JSX.Element

// components/home/hero-globe.tsx  
export function HeroGlobeClient(): JSX.Element  // reads useTheme, passes theme down
```

### `FaqAccordion` interface

```typescript
// components/shared/faq-accordion.tsx
type FaqItem = { id: string; question: string; answer: string }
export function FaqAccordion({ faqs }: { faqs: FaqItem[] }): JSX.Element | null
```

---

## Data Models

No new data models are introduced. This feature is a pure UI/component fix. The existing data shapes consumed from the API remain unchanged:

```typescript
// Existing — unchanged
type Stat       = { id?: string; label: string; value: string; suffix?: string }
type Service    = { id: string; title: string; slug: string; shortDesc: string; icon: string; startingPrice: string; bannerImage?: string | null }
type Project    = { id: string; title: string; slug: string; overview: string; techStack?: string[]; liveDemoUrl?: string | null; coverImage?: string | null; category?: string | null; industry?: { name: string } | null }
type Product    = { id: string; slug: string; name: string; tagline: string; icon: string; bannerImage?: string | null }
type Testimonial = { id: string; name: string; role: string; company?: string | null; content: string; rating?: number | null; avatar?: string | null }
type FaqItem    = { id: string; question: string; answer: string }
type Blog       = { id: string; slug: string; title: string; excerpt?: string | null; coverImage?: string | null; publishedAt?: string | null; category?: { name?: string } | null; author?: { name?: string } | null }
```

The `siteConfig` object in `lib/site.ts` is updated (string values only, no structural change):

```typescript
// lib/site.ts — updated string values
legalName: "Mon Bai Dhakad Solutions"
title: "MBD Solutions — Software for India"
description: "MBD Solutions (Mon Bai Dhakad Solutions) builds websites, mobile apps, ERP systems, AI solutions and digital marketing tools for businesses across India."
```
