# Tasks: Next.js Landing Page Conversion

**Input**: Design documents from `specs/001-nextjs-landing-conversion/`
**Prerequisites**: plan.md ✅, spec.md ✅, research.md ✅, data-model.md ✅, quickstart.md ✅

**Tests**: Not requested in the feature specification — test tasks omitted.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize Next.js 16 project with all dependencies and configuration

- [X] T001 Initialize Next.js 16 project with TypeScript, Tailwind CSS, ESLint, and App Router using `npx create-next-app@latest`
- [X] T002 Configure `next.config.ts` with static export (`output: 'export'`), `images: { unoptimized: true }`, and external media domains
- [X] T003 [P] Configure `tailwind.config.ts` with custom theme: colors (`cream: #f0ece4`, `dark: #080808`, `gradient-start: #f38334`, `gradient-end: #da2e7d`), font family (Inter), border-radius tokens, and spacing scale from original CSS
- [X] T004 [P] Configure `app/globals.css` with Tailwind directives, CSS custom properties for gradients, and base reset styles matching the original HTML (`scroll-behavior: smooth`, `overflow-x: hidden`, `line-height: 1.5`)
- [X] T005 [P] Configure `app/layout.tsx` with Inter font via `next/font/google` (weights 300-900), root metadata (title: "Magnific | The AI Creative Platform", description, Open Graph tags), and global CSS import
- [X] T006 Copy all static image assets from `input/web/html/Magnific (formerly Freepik) _ The AI Creative Platform_files/` into organized `public/images/` subdirectories (`hero/`, `brands/`, `products/`, `showcase/`, `enterprise/`, `testimonials/`)

**Checkpoint**: Running `npm run dev` shows the default Next.js page with correct fonts and Tailwind working

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Create the page shell and shared layout components that all sections compose into

**⚠️ CRITICAL**: No user story section components can be composed until this phase is complete

- [X] T007 Create `app/page.tsx` as the landing page entry point that imports and composes all section components in order (initially with placeholder `<div>` elements for each section)
- [X] T008 [P] Create `components/AnnouncementBar.tsx` as a Server Component — dark banner with centered text "Ranked #1 AI creative platform" and gradient arrow, matching original styles
- [X] T009 [P] Create `components/Footer.tsx` as a Server Component — logo, 4-column link grid (Creative Suite, Stock, Company, Resources), bottom bar with copyright and social links, matching original dark theme styles

**Checkpoint**: Page loads with announcement bar at top, empty section placeholders in middle, and footer at bottom

---

## Phase 3: User Story 1 — View Landing Page in Browser (Priority: P1) 🎯 MVP

**Goal**: All 15 page sections render with correct content, styling, and layout matching the original HTML on desktop viewports

**Independent Test**: Open `http://localhost:3000` and visually compare each section against `output/index.html` in a browser side-by-side

### Implementation for User Story 1

- [X] T010 [US1] Create `components/Navigation.tsx` as a Client Component (`"use client"`) — sticky nav with logo (SVG), nav links (Image, Video, Audio, 3D, Spaces, Stock, AI Apps, Pricing), search button, Login button, and Sign Up button with `backdrop-filter: blur(16px)` dark glass effect
- [X] T011 [P] [US1] Create `components/Hero.tsx` as a Server Component — hero section with background image (`hero/magnific-hero-01-2x.webp`), vignette overlay, gradient fade-bottom, badge ("Ranked #1"), title ("The creative platform to direct your best work"), subtitle, two CTA buttons, right-side feature list with 7 items, and brand logos bar (Coca-Cola, Ogilvy, RGA, Wonder, GUESS, Delivery Hero, Nu Bank)
- [X] T012 [P] [US1] Create `components/ProductTabs.tsx` as a Client Component (`"use client"`) — "One place to create anything" section with 3 tab buttons (Creative Suite, Developer API, Stock), left sidebar with 5 items (Image, Video, Audio, 3D, Spaces), main content area with heading/description/link, and video preview with poster fallback image
- [X] T013 [P] [US1] Create `components/ModelsShowcase.tsx` as a Server Component — "With all the latest models" section with heading/description, horizontal scrolling model cards (each with video preview and poster), and featured model large image
- [X] T014 [P] [US1] Create `components/BentoGrid.tsx` as a Server Component — "Start simple. Scale when you're ready" bento layout: top row with title block (containing tools filter buttons and tool chips grid) + dark card ("Your entire creative process"); bottom row with 3 cards (team collaboration, workflow, API) each with image
- [X] T015 [P] [US1] Create `components/Showcase.tsx` as a Server Component — "From product shot to viral phenomenon" section with split header (heading left, description + CTA right), 3-column card grid (Advertising, Product shots, Brand campaigns) with image overlays, and full-width Filmmaking card
- [X] T016 [P] [US1] Create `components/Originals.tsx` as a Server Component — "Made with Magnific" section with heading, horizontal scrollable card row (3 cards: Puma X Manchester City, Chronicles of Bone, The Patchwright), each with thumbnail/gradient placeholder, badge, title, description, and "Watch the video" link
- [X] T017 [P] [US1] Create `components/TeamPlans.tsx` as a Server Component — "Team plans built for creative work at scale" dark section with 2 cards (Business and Enterprise), each with title, description paragraph, and CTA button
- [X] T018 [P] [US1] Create `components/EnterpriseFeatures.tsx` as a Server Component — dark section with 2 large panels (AI tools + Unlimited users) with images, feature grid title, and 6 feature cards (Legal indemnification, Security & compliance, Admin control, You own everything, Dedicated support, Scale without limits) each with emoji icon
- [X] T019 [P] [US1] Create `components/Testimonials.tsx` as a Server Component — dark section with 3-column testimonial grid, each with company logo, quote text, author name, and author role
- [X] T020 [P] [US1] Create `components/Pricing.tsx` as a Client Component (`"use client"`) — cream section with heading, segment control (Individual/Teams), billing toggle (Monthly/Annual with "Save 25%" badge), and 3 pricing cards (Premium €12/mo, Premium+ €27/mo "Best value", Pro €172.50/mo "Expert choice") each with old price strikethrough, credits, feature list with checkmarks
- [X] T021 [P] [US1] Create `components/FAQ.tsx` as a Client Component (`"use client"`) — "Answers to your top questions" section with 5 accordion items (expand/collapse on click, one open at a time): Magnific/Freepik rebrand, magnific.ai subscription, stock content availability, existing plan status, content ownership. Include "Contact support" button footer
- [X] T022 [P] [US1] Create `components/CTABanner.tsx` as a Server Component — dark gradient section with subtitle "The AI creative platform for image, video, and audio.", heading "Be Magnific.", and primary CTA button "Start creating for free"
- [X] T023 [US1] Wire all section components into `app/page.tsx` replacing placeholder divs — compose in order: AnnouncementBar, Navigation, Hero, ProductTabs, ModelsShowcase, BentoGrid, Showcase, Originals, TeamPlans, EnterpriseFeatures, Testimonials, Pricing, FAQ, CTABanner, Footer
- [X] T024 [US1] Verify complete page renders correctly: run `npm run dev`, visually inspect all 15 sections at 1280px+ viewport, confirm correct section order, content, colors, spacing, typography, and hover states

**Checkpoint**: Full landing page renders on desktop matching `output/index.html` — all sections visible, interactive tabs/toggle/accordion working

---

## Phase 4: User Story 2 — Componentized Architecture (Priority: P1)

**Goal**: Codebase is clean, maintainable, and follows Next.js 16 App Router conventions with no component exceeding 200 lines

**Independent Test**: Inspect project structure and verify each section is its own file; check no component file exceeds 200 lines; modify one component and verify changes are isolated

### Implementation for User Story 2

- [X] T025 [P] [US2] Extract hardcoded content data from all components into co-located data constants — create `lib/data/navigation.ts` (nav links), `lib/data/hero.ts` (feature items, brand logos), `lib/data/models.ts` (model cards), `lib/data/pricing.ts` (plans with features), `lib/data/faq.ts` (Q&A pairs), `lib/data/footer.ts` (footer columns/links), `lib/data/testimonials.ts` (quotes), `lib/data/showcase.ts` (cards), `lib/data/originals.ts` (productions), `lib/data/enterprise.ts` (features), `lib/data/team-plans.ts` (plans), `lib/data/bento.ts` (cards and tools)
- [X] T026 [P] [US2] Create TypeScript interfaces in `lib/types.ts` for all data entities: `NavigationItem`, `HeroFeatureItem`, `BrandLogo`, `ProductTab`, `SidebarItem`, `ModelCard`, `BentoCard`, `ToolChip`, `ShowcaseCard`, `OriginalCard`, `TeamPlan`, `EnterpriseFeature`, `Testimonial`, `PricingPlan`, `FAQEntry`, `FooterColumn`, `FooterLink`
- [X] T027 [US2] Refactor all components to import types from `lib/types.ts` and data from `lib/data/*.ts` — verify each component receives data via props or imports and no component exceeds 200 lines
- [X] T028 [US2] Verify architecture: confirm all components use Server Components by default (only Navigation, ProductTabs, Pricing, FAQ have `"use client"`), file structure matches plan.md, and `npm run build` succeeds with zero errors

**Checkpoint**: Clean architecture with typed data layer, all components under 200 lines, build passes

---

## Phase 5: User Story 3 — Responsive and Accessible Experience (Priority: P2)

**Goal**: Page adapts gracefully from 375px to 1920px viewports; meets basic accessibility standards

**Independent Test**: Resize browser through mobile/tablet/desktop breakpoints; run Lighthouse accessibility audit

### Implementation for User Story 3

- [X] T029 [P] [US3] Add responsive styles to `components/Navigation.tsx` — mobile hamburger menu toggle (hidden on desktop, visible below 768px), collapsible nav links drawer, proper touch targets (min 44px)
- [X] T030 [P] [US3] Add responsive styles to `components/Hero.tsx` — stack layout vertically on mobile, reduce title font size, hide feature list below 768px, stack brand logos in 2 rows on mobile
- [X] T031 [P] [US3] Add responsive styles to `components/ProductTabs.tsx` — stack sidebar above content on mobile, horizontal scroll for tabs on small screens
- [X] T032 [P] [US3] Add responsive styles to `components/BentoGrid.tsx` — single column on mobile, 2 columns on tablet, full bento on desktop
- [X] T033 [P] [US3] Add responsive styles to `components/Showcase.tsx` — single column card stack on mobile, 2-column on tablet, 3+1 grid on desktop
- [X] T034 [P] [US3] Add responsive styles to `components/Pricing.tsx` — horizontal scroll or single-column stack for pricing cards on mobile
- [X] T035 [P] [US3] Add responsive styles to `components/Testimonials.tsx`, `components/TeamPlans.tsx`, `components/EnterpriseFeatures.tsx` — single column on mobile, original grid on desktop
- [X] T036 [P] [US3] Add responsive styles to `components/Footer.tsx` — 2-column link grid on tablet, single column on mobile
- [X] T037 [US3] Add accessibility attributes across all components — meaningful `alt` text on all images, logical heading hierarchy (single `h1` in Hero, `h2` per section, `h3` for cards), `aria-expanded` on FAQ accordion, `role="tablist"`/`role="tab"` on ProductTabs, keyboard navigation for interactive elements (focus styles, Enter/Space activation)
- [X] T038 [US3] Verify responsiveness: test at 375px, 768px, 1024px, 1440px, 1920px viewports — no horizontal scrolling, text readable, layouts adapt correctly at each breakpoint

**Checkpoint**: Page works across all viewports; keyboard-navigable; Lighthouse accessibility score 80+

---

## Phase 6: User Story 4 — Optimized Asset Loading (Priority: P2)

**Goal**: Images use `next/image`, fonts use `next/font`, videos lazy-load — Lighthouse Performance 80+

**Independent Test**: Run Lighthouse performance audit; inspect DOM to verify `next/image` usage and lazy loading

### Implementation for User Story 4

- [X] T039 [P] [US4] Replace all `<img>` tags with `next/image` in Hero (brand logos with `width`/`height`, hero background with `fill` + `priority`), Showcase, BentoGrid, EnterpriseFeatures, Originals, and Testimonials components — set appropriate `sizes` prop for responsive images, `priority` for above-the-fold images only
- [X] T040 [P] [US4] Optimize video elements in `components/ProductTabs.tsx` and `components/ModelsShowcase.tsx` — add `loading="lazy"` to below-the-fold videos, ensure `poster` attribute points to local WebP images, add `preload="none"` for offscreen videos
- [X] T041 [US4] Verify asset optimization: run `npm run build` and Lighthouse audit — confirm Performance score 80+, images served from `/_next/image` paths (or unoptimized local paths for static export), no render-blocking resources

**Checkpoint**: Lighthouse Performance 80+ on desktop; all images optimized; fonts self-hosted

---

## Phase 7: User Story 5 — Static Export and Deployment Readiness (Priority: P3)

**Goal**: Project builds and exports as fully static files deployable to any hosting platform

**Independent Test**: Run `npm run build`, verify `out/` directory contains complete static site

### Implementation for User Story 5

- [X] T042 [US5] Run `npm run build` and verify zero errors — fix any build-time issues (missing imports, type errors, image configuration)
- [X] T043 [US5] Verify static output: confirm `out/` directory contains `index.html` and all static assets; serve with `npx serve out` and verify page loads correctly at `http://localhost:3000`
- [X] T044 [US5] Add a `README.md` at project root with: project description, prerequisites (Node.js 20.9+), setup instructions (`npm install && npm run dev`), build instructions (`npm run build`), and deployment notes

**Checkpoint**: `npm run build` succeeds; static `out/` directory serves complete landing page

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Final quality improvements across all sections

- [X] T045 [P] Review and remove any unused Tailwind classes, dead CSS, or commented-out code across all components
- [X] T046 [P] Ensure consistent code style — verify all files use consistent naming conventions, import ordering, and TypeScript strict mode
- [X] T047 Run full validation: `npm run build` succeeds, `npm run lint` passes, all 15 sections render, interactive elements work (tabs, toggle, accordion, hover states), responsive at 375px–1920px
- [X] T048 Run quickstart.md validation — follow all steps in `specs/001-nextjs-landing-conversion/quickstart.md` from scratch and confirm they work

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Phase 1 — BLOCKS all user stories
- **US1 (Phase 3)**: Depends on Phase 2 — core page rendering
- **US2 (Phase 4)**: Depends on Phase 3 — refactors existing components
- **US3 (Phase 5)**: Depends on Phase 3 — adds responsive/a11y to existing components
- **US4 (Phase 6)**: Depends on Phase 3 — optimizes existing assets
- **US5 (Phase 7)**: Depends on Phases 3–6 — validates complete build
- **Polish (Phase 8)**: Depends on all prior phases

### User Story Dependencies

- **US1 (P1)**: Can start after Phase 2 — no dependencies on other stories
- **US2 (P1)**: Depends on US1 completion (refactors US1's components)
- **US3 (P2)**: Can start after US1 — adds to existing components (can parallel with US2)
- **US4 (P2)**: Can start after US1 — modifies image/video tags (can parallel with US2/US3)
- **US5 (P3)**: Depends on US1–US4 — final build validation

### Parallel Opportunities

- **Phase 1**: T003, T004, T005, T006 can all run in parallel
- **Phase 2**: T008, T009 can run in parallel
- **Phase 3**: T010–T022 can ALL run in parallel (each is a separate component file)
- **Phase 4**: T025, T026 can run in parallel
- **Phase 5**: T029–T036 can ALL run in parallel (each modifies a different component)
- **Phase 6**: T039, T040 can run in parallel

---

## Parallel Example: User Story 1

```text
# All section components can be built simultaneously (different files):
T010: Navigation.tsx
T011: Hero.tsx
T012: ProductTabs.tsx
T013: ModelsShowcase.tsx
T014: BentoGrid.tsx
T015: Showcase.tsx
T016: Originals.tsx
T017: TeamPlans.tsx
T018: EnterpriseFeatures.tsx
T019: Testimonials.tsx
T020: Pricing.tsx
T021: FAQ.tsx
T022: CTABanner.tsx

# Then wire them together sequentially:
T023: Compose all components in app/page.tsx
T024: Visual verification
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001–T006)
2. Complete Phase 2: Foundational (T007–T009)
3. Complete Phase 3: User Story 1 (T010–T024)
4. **STOP and VALIDATE**: Full page renders on desktop matching original HTML
5. Deploy/demo if ready — this is the core deliverable

### Incremental Delivery

1. Setup + Foundational → Next.js app scaffold ready
2. Add US1 → Complete page rendering → **MVP!**
3. Add US2 → Clean architecture with typed data layer
4. Add US3 → Responsive + accessible
5. Add US4 → Performance optimized
6. Add US5 → Deployment ready
7. Each story adds value without breaking previous stories

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- No test tasks included — spec did not request TDD/testing approach
- Components T010–T022 are the most parallelizable batch (13 independent files)
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
