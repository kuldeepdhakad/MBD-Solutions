# Implementation Plan: MBD Solutions Website UI/UX Audit

## Overview

Ten task groups covering branding fixes, dead-code removal, header and dark-mode repairs, typography standardisation, duplicate content elimination, shared component extraction, responsive layout corrections, and a final build/smoke test. Each group is independently executable in the wave order shown.

## Tasks

- [x] 1. Fix branding in `lib/site.ts` and all metadata descriptions
  - [x] 1.1 Update `siteConfig.legalName` to `"Mon Bai Dhakad Solutions"` (remove "Pvt. Ltd.")
  - [x] 1.2 Update `siteConfig.title` to `"MBD Solutions — Software for India"`
  - [x] 1.3 Update `siteConfig.description` to remove "Pvt. Ltd." while preserving substance
  - [x] 1.4 Remove "Pvt. Ltd." from `siteConfig.keywords` array entries
  - [x] 1.5 Update metadata description in `app/portfolio/page.tsx`
  - [x] 1.6 Update metadata description in `app/services/page.tsx`
  - [x] 1.7 Update metadata description in `app/pricing/page.tsx`
  - [x] 1.8 Update metadata description in `app/contact/page.tsx`
  - [x] 1.9 Update metadata description in `app/testimonials/page.tsx`
  - [x] 1.10 Update metadata description in `app/faqs/page.tsx`
  _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

- [x] 2. Delete all dead and orphaned component files
  - [x] 2.1 Delete `components/home/hero-section.tsx`
  - [x] 2.2 Delete `components/home/hero-ecosystem.tsx`
  - [x] 2.3 Delete `components/home/hero-macbook-dashboard.tsx`
  - [x] 2.4 Delete `components/home/hero-macbook-showcase.tsx`
  - [x] 2.5 Delete `components/home/hero-metrics.tsx`
  - [x] 2.6 Delete `components/home/hero-trust-strip.tsx`
  - [x] 2.7 Delete `components/home/digital-command-center.tsx`
  - [x] 2.8 Delete `components/home/command-center-globe.tsx`
  - [x] 2.9 Delete `components/home/enterprise-globe.tsx`
  - [x] 2.10 Delete `components/home/premium-globe.tsx`
  - [x] 2.11 Delete `components/home/premium-globe-client.tsx`
  - [x] 2.12 Delete `components/home/testimonials-grid.tsx`
  - [x] 2.13 Delete `components/effects/custom-cursor.tsx`
  - [x] 2.14 Delete `components/effects/lenis-scroll.tsx`
  - [x] 2.15 Delete `components/effects/smooth-scroll.tsx`
  - [x] 2.16 Delete `components/effects/magnetic-wrap.tsx`
  - [x] 2.17 Delete `components/effects/premium-background.tsx`
  - [x] 2.18 Delete `components/premium/gsap-reveal.tsx`
  - [x] 2.19 Run `npm run build` in `apps/web` and confirm zero missing-module errors
  _Requirements: 1.1, 1.2, 1.3, 1.4, 7.1, 7.2_

- [x] 3. Fix header scroll condition, active nav links, and mobile drawer
  - [x] 3.1 Change header background condition from `scrolled || isDark` to `scrolled` only; add `dark:bg-background/90` as base dark style
  - [x] 3.2 Add `text-primary` to active nav link; change inactive to `text-muted hover:text-primary`
  - [x] 3.3 Fix mobile drawer item active state to `bg-panel text-primary`; inactive to `hover:bg-panel hover:text-primary`
  _Requirements: 2.4, 3.1, 3.2, 3.3_

- [x] 4. Fix Three.js globe visibility in dark mode
  - [x] 4.1 Update `components/home/globe.tsx` to accept `theme?: string` prop and derive mesh/wire colour from theme
  - [x] 4.2 Update `components/home/hero-globe.tsx` to read `resolvedTheme` from `useTheme()` and pass it to `HeroGlobe`
  _Requirements: 2.6, 10.4_

- [x] 5. Replace hardcoded heading sizes with design-system tokens
  - [x] 5.1 In `components/premium/about-showcase.tsx`: replace `text-3xl font-bold` / `text-4xl font-bold` section `h2` with `text-heading font-semibold`
  - [x] 5.2 In `components/premium/about-showcase.tsx`: replace `text-2xl font-bold` subheadings with `text-subheading font-semibold`
  - [x] 5.3 In `components/home/technology-stack-section.tsx`: replace `text-3xl font-bold md:text-4xl` with `text-heading font-semibold`; fix eyebrow class
  - [x] 5.4 In `components/ui/section.tsx` `PageHero`: replace ad-hoc responsive heading sizes on `h1` with `text-display font-semibold`
  _Requirements: 6.1, 6.2, 6.3, 6.4_

- [ ] 6. Remove duplicated stats, CTAs, and add empty-section guards
  - [x] 6.1 In `components/premium/about-showcase.tsx`: delete the static stats grid block
  - [x] 6.2 In `components/premium/about-showcase.tsx`: remove the "Meet the Founder" CTA card; add inline text link to `/founder` instead
  - [ ] 6.3 In `app/page.tsx`: remove the inline "Ready to start?" `Card` block from the About section
  - [~] 6.4 In `app/page.tsx`: wrap "Our Development Process" section with `{data?.processSteps?.length > 0 && ...}`
  - [~] 6.5 In `app/page.tsx`: wrap "Latest Insights" section with `{data?.blogs?.length > 0 && ...}`
  - [~] 6.6 In `app/page.tsx`: remove the "Frequently Asked Questions" section entirely
  _Requirements: 5.1, 5.2, 5.3, 7.3, 7.4, 7.5, 7.6_

- [ ] 7. Fix testimonials page duplicate render
  - [~] 7.1 In `app/testimonials/page.tsx`: delete the second `<section>` that renders the duplicate testimonials
  - [~] 7.2 Confirm the page renders testimonials once via `TestimonialsShowcase`
  _Requirements: 1.3, 5.4_

- [ ] 8. Extract shared FaqAccordion component
  - [~] 8.1 Create `components/shared/faq-accordion.tsx` with `{ faqs: { id: string; question: string; answer: string }[] }` props
  - [~] 8.2 Update `app/faqs/page.tsx` to import and use `FaqAccordion` instead of inline markup
  _Requirements: 10.5, 9.5_

- [ ] 9. Fix footer tablet layout and PortfolioShowcase RTL issue
  - [~] 9.1 In `components/layout/footer.tsx`: update footer grid to `grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6`
  - [~] 9.2 In `components/home/portfolio-showcase.tsx`: replace `lg:[direction:rtl]` with `lg:order-last` on the image column
  _Requirements: 8.3, 8.5_

- [ ] 10. Final verification and minor a11y fixes
  - [~] 10.1 Run `npm run build` in `apps/web` and confirm zero errors
  - [~] 10.2 Manually toggle dark mode on key pages and confirm correct rendering in both themes
  - [~] 10.3 Add `role="status"` to the "Serving clients across India" status text in homepage hero
  - [~] 10.4 Confirm all `<details>/<summary>` FAQ elements open and close with keyboard
  - [~] 10.5 Confirm no "Pvt. Ltd." appears in any rendered page or meta tag
  _Requirements: 2.5, 9.1, 9.2, 9.3, 9.4, 9.5_

## Notes

- All tasks preserve existing routes, API calls, forms, and backend integrations.
- Run the build after task group 2 (deletions) before proceeding — catches any missed import sites.
- Dark mode is handled entirely through CSS custom properties; no new dependencies are needed.
- The FAQ section removal from the homepage (task 6.6) is intentional — the dedicated `/faqs` page and nav link already serve that content.

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "1.2", "1.3", "1.4", "1.5", "1.6", "1.7", "1.8", "1.9", "1.10"] },
    { "id": 1, "tasks": ["2.1", "2.2", "2.3", "2.4", "2.5", "2.6", "2.7", "2.8", "2.9", "2.10", "2.11", "2.12", "2.13", "2.14", "2.15", "2.16", "2.17", "2.18", "2.19"] },
    { "id": 2, "tasks": ["3.1", "3.2", "3.3", "4.1", "4.2"] },
    { "id": 3, "tasks": ["5.1", "5.2", "5.3", "5.4", "6.1", "6.2", "6.3", "6.4", "6.5", "6.6"] },
    { "id": 4, "tasks": ["7.1", "7.2", "8.1", "8.2", "9.1", "9.2"] },
    { "id": 5, "tasks": ["10.1", "10.2", "10.3", "10.4", "10.5"] }
  ]
}
```
