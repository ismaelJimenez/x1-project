# Magnific — The AI Creative Platform

A Next.js 16 landing page for Magnific, built with the App Router, React Server Components, Tailwind CSS v4, and TypeScript.

## Tech Stack

- **Next.js 16.2** — App Router, React Server Components, Turbopack
- **TypeScript** — Strict typing with 17 shared interfaces
- **Tailwind CSS v4** — Utility-first styling with custom design tokens
- **Static Export** — Pre-rendered HTML, deployable anywhere

## Quick Start

```bash
npm install
npm run dev        # Development server at http://localhost:3000
npm run build      # Static export to out/
```

## Project Structure

```
app/
  layout.tsx       # Root layout (Inter font, metadata)
  page.tsx         # Landing page composing 15 section components
  globals.css      # Tailwind v4 theme + Magnific design tokens
components/        # 15 section components (11 Server, 4 Client)
lib/
  types.ts         # Shared TypeScript interfaces
  data/            # Extracted data constants (9 files)
public/images/     # Optimized image assets
```

## Architecture

- **15 section components**: AnnouncementBar, Navigation, Hero, ProductTabs, ModelsShowcase, BentoGrid, Showcase, Originals, TeamPlans, EnterpriseFeatures, Testimonials, Pricing, FAQ, CTABanner, Footer
- **4 Client Components** (interactive): Navigation, ProductTabs, Pricing, FAQ
- **11 Server Components** (static): Everything else
- **Data separated from UI**: All content lives in `lib/data/`, typed with `lib/types.ts`

## Deployment

The project is configured for static export (`output: "export"` in `next.config.ts`). After building, serve the `out/` directory with any static host:

```bash
npx serve out
```
