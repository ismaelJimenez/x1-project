# Research: Next.js Landing Page Conversion

**Feature**: 001-nextjs-landing-conversion  
**Date**: 2026-05-01

## R1: Next.js 16 App Router for Static Landing Pages

**Decision**: Use Next.js 16 with App Router and static export (`output: 'export'` in next.config.ts)

**Rationale**:
- Next.js 16 makes React Server Components the default, meaning zero client-side JS for static sections
- Turbopack is now the default bundler — faster dev builds and HMR
- `params` and `searchParams` are now Promises (async APIs), but this landing page has no dynamic routes so this doesn't apply
- Static export produces a fully static site deployable anywhere (S3, Vercel, Netlify, etc.)
- The real Magnific site uses Next.js with SSG, validating this approach

**Alternatives considered**:
- **Pages Router**: Legacy approach, would work but misses Server Components benefits
- **Astro**: Great for static sites but the spec explicitly requests Next.js 16
- **Vite + React**: No SSG/SSR framework benefits, manual optimization needed

## R2: Styling Approach — Tailwind CSS v4

**Decision**: Use Tailwind CSS v4 as the primary styling system, with a custom theme extending the design tokens from the original HTML

**Rationale**:
- The real Magnific site uses Tailwind CSS (confirmed via `--tw-*` CSS custom properties in research)
- Tailwind v4 is the latest stable version for Next.js 16 projects
- The original HTML uses inline `<style>` with ~1200 lines of CSS; Tailwind utility classes will replace most of it
- Complex animations and pseudo-elements will use Tailwind's `@apply` or small CSS Module files
- Design tokens to extract: cream background `#f0ece4`, dark `#080808`, gradient `#f38334 → #da2e7d`, border-radius patterns

**Alternatives considered**:
- **CSS Modules only**: More verbose, doesn't provide utility-class DX
- **Styled Components / Emotion**: CSS-in-JS conflicts with React Server Components
- **Vanilla CSS**: No design system enforcement or consistency

## R3: Component Decomposition Strategy

**Decision**: 15 section-level Server Components + 4 interactive Client Components

**Rationale**:
- The HTML has 15 clearly delineated sections (identified by `<section>`, `<nav>`, `<footer>`, and `<div>` with semantic class names)
- Most sections are purely presentational → Server Components (zero client JS)
- Only 4 sections need interactivity requiring `"use client"`:
  1. **Navigation** — mobile menu toggle
  2. **ProductTabs** — tab switching between Creative Suite / Developer API / Stock
  3. **Pricing** — Monthly/Annual toggle + Individual/Teams segment switcher
  4. **FAQ** — accordion expand/collapse
- Keep client components as leaf nodes, wrapping only the interactive parts

**Alternatives considered**:
- **Atomic component decomposition** (Button, Card, Typography primitives): Over-engineering for a single landing page
- **Single monolithic page component**: Defeats the purpose of the conversion

## R4: Image and Asset Handling

**Decision**: Use `next/image` for all raster images; inline SVGs as React components; preserve external video URLs

**Rationale**:
- `next/image` provides automatic WebP/AVIF optimization, responsive srcsets, and lazy loading
- The original HTML references ~20 image assets (WebP format) from a saved page directory
- SVG logos (brand logos, icons) are small and benefit from being inline React components for styling control
- Videos reference `media.magnific.com` CDN URLs — keep these as external sources with `<video>` element and poster image fallback
- Hero background image should use `priority` prop for above-the-fold LCP optimization

**Alternatives considered**:
- **External image CDN (Cloudinary, imgix)**: Unnecessary complexity for static assets
- **CSS background images**: Lose `next/image` optimization benefits

## R5: Font Loading Strategy

**Decision**: Use `next/font/google` for Inter with weights 300–900

**Rationale**:
- The original HTML loads Inter via Google Fonts CDN with weights 300, 400, 500, 600, 700, 800, 900
- `next/font/google` self-hosts the font, eliminating render-blocking external requests
- Automatic `font-display: swap` behavior prevents layout shift
- The real Magnific site uses Geist and Klarheit fonts, but our HTML clone uses Inter — we preserve the clone's design

**Alternatives considered**:
- **Google Fonts `<link>`**: External request, render-blocking, no self-hosting
- **Local font files**: More setup, `next/font/google` handles this automatically

## R6: Static Export Configuration

**Decision**: Configure `output: 'export'` in `next.config.ts` for fully static output

**Rationale**:
- Landing page has zero dynamic/server-side requirements
- Static export produces plain HTML/CSS/JS files deployable to any static host
- Must configure `images.unoptimized: true` when using static export (no image optimization server)
- Alternative: use `next/image` with `loader` prop for a CDN-based optimizer, but for simplicity we'll use unoptimized with pre-optimized WebP source images

**Alternatives considered**:
- **Server-side deployment (Vercel/Node)**: Overkill for a static landing page
- **Incremental Static Regeneration**: No dynamic content to revalidate
