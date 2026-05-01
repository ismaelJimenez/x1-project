# Quickstart: Next.js Landing Page Conversion

**Feature**: 001-nextjs-landing-conversion  
**Date**: 2026-05-01

## Prerequisites

- Node.js 20.9+ installed
- npm or pnpm package manager

## Setup

```bash
# 1. Initialize Next.js 16 project (from repository root)
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*" --turbopack

# 2. Start development server
npm run dev
```

The app will be available at `http://localhost:3000`.

## Project Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with Turbopack |
| `npm run build` | Production build (static export) |
| `npm run start` | Serve production build locally |
| `npm run lint` | Run ESLint |

## Key Files to Edit

| File | Purpose |
|------|---------|
| `app/layout.tsx` | Root layout — fonts, metadata, global styles |
| `app/page.tsx` | Landing page — composes all section components |
| `app/globals.css` | Tailwind directives + custom theme tokens |
| `next.config.ts` | Static export config, image domains |
| `tailwind.config.ts` | Custom colors, fonts, spacing extensions |

## Architecture Notes

- **Server Components by default**: Don't add `"use client"` unless the component needs interactivity (useState, onClick, etc.)
- **Client Components needed for**: Navigation (mobile menu), ProductTabs (tab switch), Pricing (toggle), FAQ (accordion)
- **Images**: Place in `public/images/` subdirectories, reference via `next/image` with `src="/images/..."` 
- **Static export**: `output: 'export'` in `next.config.ts` means `next/image` requires `images: { unoptimized: true }`

## Verification

```bash
# Build should complete with zero errors
npm run build

# Check output directory exists
ls -la out/
```
