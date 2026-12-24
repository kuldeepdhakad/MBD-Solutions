# Requirements Document

## Introduction

The MBD Solutions website (monbaidhakad.in) is a Next.js 14 App Router monorepo project. After a full codebase audit the following problems were identified and must be fixed:

**Duplicate content:** `TestimonialsShowcase` and `TestimonialsGrid` render the same data on `/testimonials`. `HeroSection` (components/home/hero-section.tsx) is an orphaned duplicate of the hero logic in `page.tsx`. Multiple globe components exist (`globe.tsx`, `hero-globe.tsx`, `hero-globe-client.tsx`, `premium-globe.tsx`, `premium-globe-client.tsx`, `command-center-globe.tsx`, `enterprise-globe.tsx`, `digital-command-center.tsx`, `hero-ecosystem.tsx`, `hero-macbook-dashboard.tsx`, `hero-macbook-showcase.tsx`, `hero-metrics.tsx`, `hero-trust-strip.tsx`) with only one in active use.

**Dark mode failures:** CSS variables for dark mode are defined (`--background: #040d24`, `--surface: #071b4d`, etc.) but components that hardcode light-mode Tailwind colors (e.g., `bg-[#F8FAFC]`, `text-[#0b1736]`, `border-[#E5E7EB]`, `bg-white`, `text-[#64748B]`) in `hero-section.tsx`, `service-card-premium.tsx`, `pricing-showcase.tsx`, and `contact-showcase.tsx` bypass the CSS variable system entirely, breaking dark mode.

**Branding violation:** `site.ts` uses `"Mon Bai Dhakad Solutions Pvt. Ltd."` as `legalName` and `title`, which propagates to page titles, footer, metadata, and hero eyebrow. The requirement is to never use "Pvt. Ltd." on the public-facing website.

**Typography inconsistency:** `TechnologyStackSection` and `AboutShowcase` hardcode `text-3xl font-bold`, `text-4xl` instead of using the design system's `text-heading`/`text-display` classes. The `PageHeroPremium` component uses `text-display font-bold` while `PageHero` uses `text-heading font-semibold`; they diverge for the same conceptual role.

**Stats duplication and fake numbers:** `AboutShowcase` hardcodes a static grid of stats (`100+`, `50+`, `24Ã—7`, `99%`) that duplicate what `AnimatedStats` already renders on the homepage. The stats are not tied to live data.

**Unnecessary/unused effects:** `CustomCursor`, `LenisScroll`, `SmoothScroll`, `MagneticWrap`, `PremiumBackground`, and `GsapReveal` components exist but none are imported in `Providers` or any active layout, making them dead code that ships in the bundle.

**Navigation:** The header background logic `scrolled || isDark` causes the header to always look "scrolled" in dark mode on page load, before the user scrolls. Mobile nav has no active-state highlight on the currently focused item.

**Footer CTA repetition:** Every page renders both a full-page `CTABand` and the `Footer` which has its own embedded CTA content (contact info, WhatsApp). Some pages (e.g., `/about`) also have an inline CTA card within `AboutShowcase`, creating three CTAs on one page.

**Testimonials page architecture:** `/testimonials` renders `TestimonialsShowcase` and then `TestimonialsGrid` with the same `items` array â€” identical data displayed twice under different headings ("Client Testimonials" and "More Client Reviews").

**PageHero vs PageHeroPremium inconsistency:** Inner pages use `PageHero` from `ui/section.tsx` (simple, static, `bg-surface`). Some premium components use `PageHeroPremium` from `premium/page-hero-premium.tsx` (animated, with grid background). Most pages only use the simpler one, leaving `PageHeroPremium` inconsistently applied.

**SEO/accessibility:** `globe.tsx` renders a Three.js canvas with no accessible label beyond `aria-hidden`. The `ContactPage` metadata description hardcodes the phone number and email address rather than using `siteConfig`. The `hero-section.tsx` uses hardcoded hex colors for trust-item icon backgrounds that don't respect dark mode.

---

## Glossary

| Term | Definition |
|------|------------|
| **Design System** | The CSS custom property tokens in `globals.css` and Tailwind config in `tailwind.config.ts` that define `--background`, `--surface`, `--panel`, `--foreground`, `--muted`, `--accent`, `--border`, `--primary`, `--shadow-*` for both light and dark modes |
| **CSS token class** | A Tailwind utility that maps to a CSS custom property (e.g., `bg-surface`, `text-foreground`, `text-muted`, `border-border`) â€” as opposed to a hardcoded color like `bg-white` or `text-[#0b1736]` |
| **Orphaned component** | A component file that exists in the repository but is not imported anywhere in the active build |
| **Dark mode** | The visual state applied when the `dark` class is present on `<html>`, controlled by `next-themes` with `attribute="class"` |
| **Light mode** | The default visual state, active when the `dark` class is absent from `<html>` |
| **CTABand** | The reusable full-width call-to-action component (`components/shared/cta.tsx`) rendered near the bottom of most pages |
| **PageHero** | The inner-page hero component in `components/ui/section.tsx` |
| **PageHeroPremium** | The animated inner-page hero in `components/premium/page-hero-premium.tsx` |
| **siteConfig** | The global configuration object in `lib/site.ts` containing brand name, phone, email, and other constants |
| **AnimatedStats** | The homepage stat counter component in `components/home/animated-stats.tsx` |
| **legalName** | The `siteConfig.legalName` field currently set to `"Mon Bai Dhakad Solutions Pvt. Ltd."` â€” must not render "Pvt. Ltd." on the public-facing website |
| **MBD Solutions** | The public brand name to use consistently across all user-visible text |

---

## Requirements

### Requirement 1: Remove Orphaned and Duplicate Components

**User Story:** As a developer maintaining the site, I want the components directory to contain only files that are actually used in the build, so there is no dead code shipping to production and no confusion about which component to edit.

#### Acceptance Criteria

1.1 THE system SHALL delete or move to an archived folder all orphaned home components that are not imported anywhere in the active build: `hero-section.tsx`, `hero-ecosystem.tsx`, `hero-macbook-dashboard.tsx`, `hero-macbook-showcase.tsx`, `hero-metrics.tsx`, `hero-trust-strip.tsx`, `digital-command-center.tsx`, `command-center-globe.tsx`, `enterprise-globe.tsx`, `premium-globe.tsx`.

1.2 THE system SHALL retain exactly one globe implementation (`components/home/globe.tsx` and its client wrapper `hero-globe.tsx`) and delete `premium-globe-client.tsx` only if it is confirmed unused; otherwise redirect its import to `hero-globe.tsx`.

1.3 THE system SHALL consolidate `TestimonialsShowcase` and `TestimonialsGrid` into a single component: `TestimonialsShowcase` is the canonical one; `TestimonialsGrid` SHALL be deleted and all its import sites updated to use `TestimonialsShowcase`.

1.4 WHEN a component file is deleted, THE system SHALL verify that the build produces no missing-module errors before the deletion is complete.

---

### Requirement 2: Fix Dark Mode Completely

**User Story:** As a site visitor who prefers dark mode, I want every page and component to render correctly with readable text, properly contrasted backgrounds, visible borders, and legible cards so the site looks premium in dark mode rather than broken.

#### Acceptance Criteria

t2.1 THE system SHALL replace all hardcoded light-mode color values (`bg-white`, `bg-[#F8FAFC]`, `text-[#0b1736]`, `text-[#64748B]`, `border-[#E5E7EB]`, `bg-[#EFF6FF]`, `border-[#BFDBFE]`, `bg-[#2563EB]`) in every component file with CSS token classes (`bg-background`, `bg-surface`, `text-foreground`, `text-secondary`, `text-muted`, `border-border`, `bg-accent/10`, `border-accent/20`, `bg-accent`) that resolve correctly in both light and dark modes.

2.2 WHEN dark mode is active, THE system SHALL ensure all card backgrounds use `bg-surface` (resolves to `#071b4d` in dark), all page backgrounds use `bg-background` (resolves to `#040d24`), and all panel/section backgrounds use `bg-panel` (resolves to `#0a2568`).

2.3 WHEN dark mode is active, THE system SHALL ensure all body text uses `text-foreground` (resolves to `#f8f5ef`), all secondary/description text uses `text-muted` (resolves to `#93a8c8`), and all heading text uses `text-primary` (which in dark resolves to `#1e73ff` via the token) or `text-foreground` for display headings.

2.4 WHEN dark mode is active, THE system SHALL ensure the sticky header background applies `bg-surface/90 backdrop-blur-xl border-border` consistently, without the current bug where `scrolled || isDark` causes the opaque background to apply permanently even when not scrolled.

2.5 THE system SHALL ensure the `ThemeToggle` button renders correctly without flashing by keeping `mounted` guard in place and always rendering a placeholder `<span>` before hydration.

2.6 WHEN dark mode is active, THE system SHALL ensure the `HeroGlobe` Three.js sphere color reads from a data attribute or CSS custom property rather than hardcoding `"#071B4D"` as the mesh color, so the globe doesn't become invisible against a similarly dark background.

2.7 THE system SHALL ensure the `CTABand` component (which uses `bg-primary text-primary-foreground`) remains readable in both themes, since `--primary` changes value between light (`#071b4d`) and dark (`#1e73ff`).

2.8 THE system SHALL add a `dark:` variant guard to any element that must remain `bg-white` for legibility reasons (e.g., logo backgrounds, image overlays) so it correctly switches in dark mode without being overridden.

---

### Requirement 3: Fix Header Behavior and Navigation

**User Story:** As a site visitor, I want the navigation header to behave consistently â€” appearing solid only after I scroll, correctly reflecting dark mode without flickering, and showing which page I am currently on â€” so the header feels polished and functional.

#### Acceptance Criteria

3.1 WHEN the page first loads in dark mode without any scroll, THE system SHALL apply the transparent/backdrop header style rather than the opaque scrolled style, by correcting the condition from `scrolled || isDark` to `scrolled` only, and separately applying a dark-mode-aware base background.

3.2 WHEN a navigation link corresponds to the active route, THE system SHALL render it with `text-primary` (or `text-foreground` in dark) instead of `text-muted` so the current page is visually indicated.

3.3 THE system SHALL ensure that when the mobile drawer is open, the close button, link items, and CTA button all render correctly in both light and dark modes using CSS token classes.

3.4 WHEN a user navigates to a new page, THE mobile menu SHALL close automatically (already implemented; must be preserved).

---

### Requirement 4: Remove Branding Violations

**User Story:** As the brand owner, I want the public website to consistently use "MBD Solutions" without "Pvt. Ltd." in any user-visible text so the brand presentation is clean and consistent.

#### Acceptance Criteria

4.1 THE system SHALL update `siteConfig.legalName` in `lib/site.ts` from `"Mon Bai Dhakad Solutions Pvt. Ltd."` to `"Mon Bai Dhakad Solutions"`.

4.2 THE system SHALL update `siteConfig.title` in `lib/site.ts` from `"Mon Bai Dhakad Solutions Pvt. Ltd. (MBD Solutions)"` to `"MBD Solutions â€” Custom Software for Growing Businesses"`.

4.3 THE system SHALL update `siteConfig.description` to remove all occurrences of "Pvt. Ltd." while preserving the substance of the description.

4.4 THE system SHALL scan all `.tsx` and `.ts` files and replace any remaining hardcoded occurrences of `"Pvt. Ltd."` or `"Pvt Ltd"` with the correct brand name.

4.5 THE system SHALL update metadata descriptions in `services/page.tsx`, `pricing/page.tsx`, `contact/page.tsx`, `testimonials/page.tsx`, and `faqs/page.tsx` to reference `siteConfig` values rather than hardcoded strings.

---

### Requirement 5: Eliminate Duplicate Statistics and CTAs

**User Story:** As a site visitor, I want each page to have a single, authoritative presentation of company stats and a single call to action, so the page feels focused and not repetitive.

#### Acceptance Criteria

5.1 THE system SHALL remove the hardcoded static stats grid (`100+`, `50+`, `24Ã—7`, `99%`) from `AboutShowcase` since those numbers are already displayed by `AnimatedStats` on the homepage and the About page should not repeat them.

5.2 THE system SHALL remove the duplicate inline CTA card (`Ready to start?`) from the homepage `page.tsx` "Why MBD Solutions" section, since `CTABand` already provides this call to action at the bottom of the same page.

5.3 WHEN a page renders `CTABand`, THE system SHALL ensure that page does not also contain an equivalent standalone contact/CTA card within its main content, unless the two serve meaningfully different purposes.

5.4 THE system SHALL ensure the `/testimonials` page renders testimonial data exactly once, by removing the second `TestimonialsGrid` section and keeping only `TestimonialsShowcase`.

---

### Requirement 6: Standardise Typography and Spacing

**User Story:** As a site visitor, I want all headings and body text to follow a consistent visual hierarchy across every page so the site looks professionally crafted rather than assembled from mismatched pieces.

#### Acceptance Criteria

6.1 THE system SHALL replace all instances of hardcoded `text-3xl font-bold`, `text-4xl font-bold` section headings in `AboutShowcase`, `TechnologyStackSection`, `PortfolioShowcase`, and `ContactShowcase` with the design-system classes `text-heading font-semibold` or `text-display font-semibold` as appropriate for their visual hierarchy level.

6.2 THE system SHALL replace all instances of hardcoded `text-2xl font-bold` subheadings (e.g., in `AboutShowcase` for "Why Choose Us", "Our Journey", "Core Values") with `text-subheading font-semibold`.

6.3 THE system SHALL ensure that `PageHero` (used by most pages) and `PageHeroPremium` (used by components that import it) produce visually consistent heading sizes by aligning both to use `text-display` for `h1` elements.

6.4 THE system SHALL ensure section `eyebrow` labels (small uppercase tracking text above headings) follow a single consistent style: `text-xs font-medium uppercase tracking-[0.18em] text-accent` â€” removing any divergent uses of `text-sm font-medium text-accent` or `text-sm font-medium uppercase tracking-[0.18em] text-accent` that cause visual inconsistency.

6.5 THE system SHALL ensure all inner page sections use the `Section` component from `components/ui/section.tsx` for consistent vertical padding (`py-16 md:py-20`) rather than ad-hoc `py-16 md:py-24` or `py-16 md:py-20` variations.

---

### Requirement 7: Remove Unprofessional and Unnecessary Elements

**User Story:** As a site visitor, I want the website to present a credible and professional image with no gimmicky effects, placeholder content, or unmaintained sections so it reflects the quality of work MBD Solutions delivers.

#### Acceptance Criteria

7.1 THE system SHALL remove the `CustomCursor` component from the codebase since it is not registered in `Providers` or any layout and therefore dead code; if it is intended to be used in future it may remain but must not appear in the production JS bundle.

7.2 THE system SHALL remove or archive `effects/lenis-scroll.tsx`, `effects/smooth-scroll.tsx`, `effects/magnetic-wrap.tsx`, `effects/premium-background.tsx`, and `effects/gsap-reveal.tsx` if they have no active import site in the production build.

7.3 THE system SHALL ensure the homepage does not display the "Our Development Process" section with process step cards if `data?.processSteps` is empty or null, to avoid an empty section rendering.

7.4 THE system SHALL ensure the homepage does not display the "Latest Insights" blog section if `data?.blogs` is an empty array, to avoid an empty section with a heading and no content.

7.5 THE system SHALL ensure the homepage does not display the "Frequently Asked Questions" section if `data?.faqs` is empty, since FAQs are already available on a dedicated `/faqs` page.

7.6 WHERE a section has no data to display, THE system SHALL skip rendering that section entirely rather than rendering an empty container with a heading.

---

### Requirement 8: Improve Responsiveness and Mobile Layout

**User Story:** As a mobile visitor, I want every page to be fully usable on a small screen with no horizontal overflow, properly sized touch targets, readable text, and correctly stacked layouts so I can navigate and contact MBD Solutions from my phone.

#### Acceptance Criteria

8.1 THE system SHALL ensure no page or component causes horizontal overflow on viewports narrower than 375px, by auditing `overflow-x: clip` and removing any elements with fixed widths wider than the viewport.

8.2 THE system SHALL ensure all interactive elements (buttons, links, nav items) have a minimum touch target size of 44Ã—44px on mobile.

8.3 THE system SHALL ensure the `PortfolioShowcase` alternating layout (`lg:[direction:rtl]`) degrades cleanly on mobile to a single-column stacked layout without any RTL text direction bleeding through.

8.4 THE system SHALL ensure the `ServiceCardPremium` card buttons (Learn More + Live Demo) stack vertically on screens narrower than 480px and are full-width, so they remain easily tappable.

8.5 THE system SHALL ensure the footer's six-column grid collapses to a two-column grid on tablet (768px) and a single-column layout on mobile (< 640px).

8.6 THE system SHALL ensure the hero section's two-column `lg:grid-cols-[1.15fr_0.85fr]` layout collapses to a single column on screens smaller than 1024px with the globe card appearing below the text content.

---

### Requirement 9: Improve SEO, Accessibility, and Performance

**User Story:** As the business owner, I want the website to rank well in search results, be accessible to users with disabilities, and load fast so it attracts organic traffic and serves all visitors well.

#### Acceptance Criteria

9.1 THE system SHALL ensure that every `<img>` and `<Image>` element rendered on a public page has a non-empty, descriptive `alt` attribute; `aria-hidden="true"` is acceptable only for purely decorative elements.

9.2 THE system SHALL ensure the `HeroGlobe` Three.js canvas container has `aria-hidden="true"` (already in place) and that the surrounding landmark section has a valid `aria-labelledby` pointing to the visible `h1` heading.

9.3 THE system SHALL ensure that all focus-visible styles (`outline: 2px solid var(--accent)`) apply correctly in both dark and light mode.

9.4 THE system SHALL ensure page metadata `description` fields reference `siteConfig` for phone and email rather than hardcoding values, so a single change to `site.ts` propagates everywhere.

9.5 THE system SHALL ensure that `<details>/<summary>` FAQ elements on the homepage and `/faqs` page include a visible open/close indicator and are keyboard-navigable, meeting WCAG 2.1 AA for interactive controls.

9.6 THE system SHALL ensure the `<html lang="en-IN">` attribute is preserved on all pages (already in `layout.tsx`; must not be inadvertently removed).

9.7 WHEN a page renders structured data (JSON-LD), THE system SHALL verify that `breadcrumbJsonLd` calls include the correct path for that page.

9.8 THE system SHALL remove or conditionally load any third-party animation library imports (framer-motion `useMotionValue`, `useSpring`, `useTransform`) that are only used for 3D card tilt in `ServiceCardPremium`, replacing the effect with a lightweight CSS hover transform if the motion library dependency size justifies it.

---

### Requirement 10: Consistent Component API and Design Token Usage

**User Story:** As a developer working on the codebase, I want every component to use CSS token classes exclusively (no hardcoded hex colors), use the shared `Section`/`SectionHeader` primitives for layout, and follow a consistent naming and prop convention so the codebase is easy to extend and reason about.

#### Acceptance Criteria

10.1 THE system SHALL ensure all background color classes used in components are one of: `bg-background`, `bg-surface`, `bg-panel`, `bg-primary`, `bg-accent`, `bg-accent/{opacity}`, or a semantic Tailwind utility â€” never a hardcoded `bg-[#...]` value except for brand-specific one-off colors documented in a comment.

10.2 THE system SHALL ensure all text color classes used in components are one of: `text-foreground`, `text-primary`, `text-muted`, `text-secondary`, `text-accent`, `text-primary-foreground`, `text-accent-foreground`, or a Tailwind semantic utility â€” never a hardcoded `text-[#...]` except for brand-specific documented exceptions.

10.3 THE system SHALL ensure all border color classes used in components are one of: `border-border`, `border-border/60`, `border-accent/20`, `border-accent/30`, `border-primary-foreground/10`, or similar token-based opacity variants â€” never a hardcoded `border-[#...]`.

10.4 THE system SHALL ensure the `globe.tsx` globe mesh color adapts to the active theme by accepting a `color` prop or by reading a CSS custom property at runtime, so it is distinguishable in both light and dark backgrounds.

10.5 WHERE a section component in a page file duplicates the structure of an existing shared component (e.g., a one-off FAQ `<details>` block in a page that could use a shared `FaqAccordion`), THE system SHALL extract it into the shared component or reference the shared one.
