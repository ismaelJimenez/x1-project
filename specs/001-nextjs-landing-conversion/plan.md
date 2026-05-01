# Implementation Plan: Next.js Landing Page Conversion

**Branch**: `001-nextjs-landing-conversion` | **Date**: 2026-05-01 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `specs/001-nextjs-landing-conversion/spec.md`

## Summary

Convert the monolithic 1960-line `output/index.html` (Magnific AI Creative Platform landing page) into a production-ready Next.js 16 project using the App Router, React Server Components, TypeScript, and Tailwind CSS. The page contains 15 distinct sections including hero, product tabs, bento grid, pricing cards, FAQ accordion, testimonials, and footer — each to be decomposed into its own component.

## Technical Context

**Language/Version**: TypeScript 5.1+, Node.js 20.9+  
**Framework**: Next.js 16 (App Router, React Server Components by default, Turbopack)  
**Styling**: Tailwind CSS v4 (matching real Magnific stack) + CSS Modules for complex component-scoped styles  
**Fonts**: `next/font/google` for Inter typeface  
**Images**: `next/image` for all raster assets (WebP, PNG); raw SVGs as React components  
**Storage**: N/A (static content only)  
**Testing**: N/A for MVP (landing page, no logic to test beyond build verification)  
**Target Platform**: Modern browsers (Chrome, Firefox, Safari, Edge — latest 2 versions), SSG output  
**Project Type**: Static web application (landing page)  
**Performance Goals**: Lighthouse Performance 80+ on desktop, First Contentful Paint < 2s  
**Constraints**: Zero runtime server dependencies; fully static export; no JS shipped for non-interactive sections  
**Scale/Scope**: 1 page, ~15 components, ~20 static assets

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Constitution is unpopulated (template only) — no gates to enforce. Proceeding.

## Project Structure

### Documentation (this feature)

```text
specs/001-nextjs-landing-conversion/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (N/A — no external interfaces)
└── tasks.md             # Phase 2 output (/speckit-tasks)
```

### Source Code (repository root)

```text
app/
├── layout.tsx           # Root layout: metadata, fonts, global styles
├── page.tsx             # Landing page: composes all section components
├── globals.css          # Tailwind directives + custom CSS variables + base styles
└── favicon.ico

components/
├── AnnouncementBar.tsx
├── Navigation.tsx
├── Hero.tsx
├── ProductTabs.tsx       # "One place to create anything" tabbed section
├── ModelsShowcase.tsx    # "With all the latest models" carousel
├── BentoGrid.tsx         # "Start simple, scale when ready" bento layout
├── Showcase.tsx          # "From product shot to viral phenomenon" cards
├── Originals.tsx         # "Made with Magnific" horizontal scroll
├── TeamPlans.tsx         # Business / Enterprise plan cards
├── EnterpriseFeatures.tsx # Feature grid (dark section)
├── Testimonials.tsx      # Customer quotes
├── Pricing.tsx           # 3-tier pricing cards with toggle
├── FAQ.tsx               # Accordion Q&A
├── CTABanner.tsx         # "Be Magnific" CTA
└── Footer.tsx

public/
├── images/
│   ├── hero/             # Hero background images
│   ├── brands/           # Brand logos (Coca-Cola, Ogilvy, etc.)
│   ├── products/         # Product preview images
│   ├── showcase/         # Showcase card images
│   ├── enterprise/       # Enterprise feature images
│   └── testimonials/     # Company logos for testimonials
└── fonts/                # (managed by next/font, kept for reference)

tailwind.config.ts        # Tailwind configuration with custom theme
next.config.ts            # Next.js config (static export, image domains)
tsconfig.json             # TypeScript configuration
package.json              # Dependencies and scripts
```

**Structure Decision**: Single Next.js application using App Router conventions. All components are React Server Components by default (no `"use client"` unless interactivity requires it). Client-side interactivity is isolated to: `ProductTabs.tsx` (tab switching), `Pricing.tsx` (monthly/annual toggle), `FAQ.tsx` (accordion expand/collapse), and `Navigation.tsx` (mobile menu toggle).

## Complexity Tracking

No constitution violations — section not applicable.
