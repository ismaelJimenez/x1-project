# Feature Specification: Next.js Landing Page Conversion

**Feature Branch**: `001-nextjs-landing-conversion`  
**Created**: 2026-05-01  
**Status**: Draft  
**Input**: User description: "Convert output/index.html into a proper Next.js 16 project"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - View Landing Page in Browser (Priority: P1)

A visitor navigates to the site and sees the complete Magnific landing page rendered correctly — announcement bar, sticky navigation, hero section with background image and CTAs, brand logos, and all content sections — matching the visual fidelity of the original `output/index.html`.

**Why this priority**: Without a faithfully rendered landing page, no other feature matters. This is the core deliverable.

**Independent Test**: Can be fully tested by opening the running site in a browser and visually comparing every section against the original HTML. Delivers the complete visual experience.

**Acceptance Scenarios**:

1. **Given** the Next.js app is running, **When** a visitor loads the root URL, **Then** the page displays all 12 sections (announcement bar, navigation, hero, "One place to create anything", "With all the latest models", "Start simple / Scale when you're ready" bento grid, "From product shot to viral phenomenon" showcase, "Made with Magnific" originals, team plans, enterprise features, testimonials, pricing, FAQ, CTA, and footer) in the correct order with correct content.
2. **Given** the page is loaded, **When** the visitor scrolls through the page, **Then** all visual effects work correctly: sticky navigation, gradient overlays on hero, hover states on cards, and smooth scroll behavior.
3. **Given** the page is loaded, **When** the visitor views the page on a desktop screen (1280px+), **Then** all layouts, spacing, typography, and colors match the original design.

---

### User Story 2 - Componentized Architecture (Priority: P1)

A developer opens the project and finds the monolithic HTML cleanly decomposed into reusable, well-organized React components following Next.js 16 App Router conventions, making the codebase maintainable and extensible.

**Why this priority**: A proper component architecture is the fundamental reason for converting from static HTML to Next.js. Without this, the conversion adds no value.

**Independent Test**: Can be tested by inspecting the project structure and verifying each major page section is its own component. The page still renders correctly when components are composed together.

**Acceptance Scenarios**:

1. **Given** a developer opens the project, **When** they inspect the file structure, **Then** they find separate components for: AnnouncementBar, Navigation, Hero, ProductTabs, ModelsShowcase, BentoGrid, Showcase, Originals, TeamPlans, EnterpriseFeatures, Testimonials, Pricing, FAQ, CTA, and Footer.
2. **Given** the project uses Next.js 16 App Router, **When** a developer inspects the routing, **Then** the landing page is served from `app/page.tsx` (or `.jsx`) and the root layout includes shared elements (metadata, fonts, global styles).
3. **Given** a developer wants to modify a section, **When** they edit a single component file, **Then** changes are isolated to that section without affecting others.

---

### User Story 3 - Responsive and Accessible Experience (Priority: P2)

A visitor accesses the site on various devices (mobile, tablet, desktop) and the layout adapts gracefully. Screen reader users can navigate the page meaningfully.

**Why this priority**: Modern web projects must support multiple viewports. While the original HTML targets desktop, the Next.js conversion should establish a responsive foundation.

**Independent Test**: Can be tested by resizing the browser and using accessibility audit tools (Lighthouse, axe) against the running application.

**Acceptance Scenarios**:

1. **Given** a visitor opens the site on a mobile device (< 768px), **When** they view the page, **Then** the navigation collapses appropriately, content stacks vertically, and text remains readable without horizontal scrolling.
2. **Given** a visitor opens the site on a tablet (768px–1024px), **When** they view the page, **Then** grid layouts adjust column counts and spacing adapts proportionally.
3. **Given** a screen reader user navigates the page, **When** they traverse the content, **Then** all images have meaningful alt text, headings follow a logical hierarchy, and interactive elements are keyboard-accessible.

---

### User Story 4 - Optimized Asset Loading (Priority: P2)

The site loads quickly with images, fonts, and videos optimized using Next.js built-in capabilities (next/image, next/font, lazy loading).

**Why this priority**: Performance is critical for landing pages where bounce rate correlates directly with load time. Next.js provides built-in optimization that should be leveraged.

**Independent Test**: Can be tested by running a Lighthouse audit and verifying that images use `next/image`, fonts use `next/font`, and video elements load lazily below the fold.

**Acceptance Scenarios**:

1. **Given** the page is loaded, **When** images are inspected in the DOM, **Then** all raster images use the `next/image` component with appropriate `sizes`, `priority` (for above-the-fold), and `alt` attributes.
2. **Given** the page is loaded, **When** font loading is inspected, **Then** the Inter font (and any other fonts) are loaded via `next/font/google` with font-display swap behavior.
3. **Given** the page is loaded, **When** below-the-fold video elements are inspected, **Then** they are lazy-loaded and do not block initial page render.

---

### User Story 5 - Static Export and Deployment Readiness (Priority: P3)

The project can be built and statically exported for deployment to any hosting platform, producing a production-ready bundle.

**Why this priority**: A landing page should be deployable as static content for maximum performance and simplicity.

**Independent Test**: Can be tested by running `next build` successfully and verifying the output.

**Acceptance Scenarios**:

1. **Given** a developer runs the build command, **When** the build completes, **Then** it finishes without errors and produces a production-ready output.
2. **Given** the project is built, **When** a developer inspects the output, **Then** all pages are statically generated (SSG) with no server-side dependencies.

---

### Edge Cases

- What happens when hero background images fail to load? The hero section should still display text content on a solid dark background fallback.
- What happens when external video URLs (media.magnific.com) are unavailable? Video elements should show their poster image fallback gracefully.
- What happens when Google Fonts CDN is unreachable? The font stack falls back to system fonts (`-apple-system, BlinkMacSystemFont, sans-serif`) without layout shift.
- What happens on browsers that don't support `backdrop-filter`? The sticky nav should still have an opaque background fallback.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST render all 15 distinct page sections from the original HTML in the correct visual order
- **FR-002**: System MUST use Next.js 16 App Router (`app/` directory) with Server Components as the default rendering strategy
- **FR-003**: System MUST decompose the monolithic HTML into at least 15 separate React components, one per major page section
- **FR-004**: System MUST preserve all CSS styling including colors (`#f0ece4` cream, `#080808` dark), typography (Inter font family), spacing, and layout patterns (CSS Grid, Flexbox)
- **FR-005**: System MUST use `next/image` for all raster images (WebP, PNG, SVG) with appropriate sizing and optimization
- **FR-006**: System MUST use `next/font` for loading the Inter typeface
- **FR-007**: System MUST preserve all interactive UI patterns: tabbed content switcher ("Creative Suite / Developer API / Stock"), pricing toggle (Monthly/Annual), FAQ accordion expand/collapse, and hover states
- **FR-008**: System MUST include proper HTML metadata (title, description, Open Graph tags) via Next.js Metadata API
- **FR-009**: System MUST support static site generation (SSG) with no runtime server dependencies
- **FR-010**: System MUST organize static assets (images, SVGs) in the `public/` directory with a logical folder structure
- **FR-011**: System MUST use TypeScript for type safety across all components and configuration files
- **FR-012**: System MUST include a working development server (`npm run dev`) and production build (`npm run build`) configuration

### Key Entities

- **Page Section**: A visually distinct block of the landing page (Hero, Pricing, FAQ, etc.) — each maps to one React component
- **Navigation Item**: A link in the sticky navbar — label and destination
- **Pricing Plan**: A product tier with name, price, billing cycle, credits, and feature list
- **FAQ Entry**: A question-answer pair displayed in an expandable accordion
- **Testimonial**: A customer quote with company logo, person name, and role
- **Model Card**: An AI model showcase item with name, preview media, and description
- **Showcase Card**: A use-case card with image, title, and description overlay

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All 15 page sections render correctly and match the original HTML design when viewed side-by-side in a desktop browser
- **SC-002**: The project builds successfully with zero errors using `next build`
- **SC-003**: The development server starts and serves the page within 5 seconds using `next dev`
- **SC-004**: The page achieves a Lighthouse Performance score of 80+ on desktop
- **SC-005**: No component file exceeds 200 lines, demonstrating proper decomposition
- **SC-006**: All interactive elements (tabs, toggles, accordion, hover states) function identically to the original HTML behavior
- **SC-007**: The page renders without horizontal scrolling on viewports from 375px to 1920px wide
- **SC-008**: All images display correctly with appropriate fallbacks when originals are unavailable

## Assumptions

- The conversion targets the landing page only (single-page scope); internal pages, authentication flows, and backend functionality are out of scope
- The original `output/index.html` is the single source of truth for design — pixel-perfect replication on desktop viewports is the goal
- Image and media assets referenced in the HTML will be copied into the Next.js `public/` directory; external CDN URLs (media.magnific.com) will be preserved as-is for video content
- The project will use CSS Modules or Tailwind CSS for styling (consistent with the real Magnific tech stack which uses Tailwind); inline styles from the HTML will be migrated to a structured styling approach
- No backend API integration is needed — all content is static/hardcoded matching the HTML
- The project targets modern evergreen browsers (Chrome, Firefox, Safari, Edge — latest 2 versions)
- Node.js 18+ is available in the development environment
- The pricing section displays static content; no actual payment processing or plan switching logic is needed
- Analytics, consent management (OneTrust), and third-party integrations (GTM, Amplitude, PostHog, etc.) are out of scope for this conversion
