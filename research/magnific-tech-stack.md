# Magnific.com — Tech Stack Analysis

> Source: Full saved page of `https://www.magnific.com` (HTML + all downloaded JS/CSS assets)

## Framework & Runtime

- **Next.js (Pages Router)** — `_next/static/`, `__NEXT_DATA__`, `_buildManifest.js`, `_ssgManifest.js`, `pages/_app`, `pages/index`
- **React + ReactDOM** — `framework-*.js` chunk contains react-dom, `jsx-*` class IDs
- **Webpack** — `webpack-*.js` chunk (Next.js default bundler)

## Styling

- **Tailwind CSS** — confirmed via `--tw-*` CSS custom properties throughout stylesheets
- **Styled JSX** — `__jsx-1535561987` (Next.js built-in CSS-in-JS, used alongside Tailwind)

## UI Components

- **Radix UI** — Popover, Dialog primitives (`data-radix-popper-content-wrapper`, `data-state`, `data-side`); present in multiple JS chunks
- **Keen Slider** — carousel component (`keen-slider`, `keen-slider__slide`)

## State Management & Data Fetching

- **Jotai** — atomic state management (found in `_app` chunk)
- **TanStack Query (React Query)** — `QueryClient` reference in `_app` chunk

## Fonts

- **Geist** (`__geist_0a28cc`) — primary sans-serif font
- **Klarheit** (`__klarheit_89dfb4`) — alternate/display font
- Loaded via `next/font` (`data-next-font="size-adjust"`)

## Internationalization (i18n)

- **next-i18next** — `_nextI18Next` key in `__NEXT_DATA__`
- 20+ locale alternates (`en`, `de`, `es`, `fr`, `it`, `ja`, `ko`, `nl`, `pl`, `pt`, `ru`, `zh`, `hi`, `cs`, `da`, `fi`, `nb`, `sv`, `tr`, `id`, `vi`, `th`, `zh-CN`)

## Analytics & Tracking

- **Google Tag Manager** — `GTM-NC7VC6W`
- **Google Analytics** — via gtag / googletagmanager
- **Amplitude** — product analytics
- **PostHog** — product analytics / session replay
- **Segment** — customer data platform
- **Heap** — auto-capture analytics

## Error Monitoring

- **Sentry** — debug IDs embedded in every JS chunk (`_sentryDebugIds`)
- **Rollbar** — error tracking (found in `_app` and dedicated chunks)

## Consent & Privacy

- **OneTrust** — cookie consent SDK (`otSDKStub.js`, `optanon`)

## Customer Engagement

- **HubSpot** — CRM / marketing (referenced in `_app` chunk)
- **Drift** — conversational marketing / chat widget

## CDN / Infrastructure

- **Custom CDN** — `cdn.magnific.com` (static assets at `/fkf/_next/static/`)
- **Image CDN** — `img.magnific.com`
- **Media CDN** — `media.magnific.com`
- **Akamai** — referenced in main chunk (likely underlying CDN provider)
- **Vercel** — referenced in app code (likely deployment/hosting or analytics)
- **Netlify** — referenced in app code

## Payments

- **PayPal** — referenced in i18n translation strings

## Rendering Strategy

- **SSG (Static Site Generation)** — confirmed by `_ssgManifest.js`

## Structured Data

- **JSON-LD** (`application/ld+json`) — `WebPage`, `WebSite`, `Organization` schema with `SearchAction`
