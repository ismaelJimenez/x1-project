# Data Model: Next.js Landing Page Conversion

**Feature**: 001-nextjs-landing-conversion  
**Date**: 2026-05-01

## Overview

This is a static landing page with no database or API. The "data model" describes the content structures rendered by each component. All data is hardcoded in component files or co-located data constants.

## Entities

### NavigationItem

Represents a link in the top navigation bar.

| Field | Type | Description |
|-------|------|-------------|
| label | string | Display text (e.g., "Image", "Video") |
| href | string | Navigation target URL |

### HeroFeatureItem

Represents a feature bullet in the hero's right-side list.

| Field | Type | Description |
|-------|------|-------------|
| label | string | Feature text (e.g., "Stay on brand", "Upscale to 4K") |
| isActive | boolean | Whether this item is visually highlighted |

### BrandLogo

Represents a trusted-by brand logo in the hero section.

| Field | Type | Description |
|-------|------|-------------|
| name | string | Company name for alt text |
| src | string | Path to SVG logo image |

### ProductTab

Represents a tab in the "One place to create anything" section.

| Field | Type | Description |
|-------|------|-------------|
| id | string | Tab identifier |
| label | string | Tab button text ("Creative Suite", "Developer API", "Stock") |
| sidebarItems | SidebarItem[] | Left sidebar navigation items |
| title | string | Main content heading |
| description | string | Main content paragraph |
| mediaUrl | string | Video or image URL for preview |
| posterUrl | string | Poster/fallback image URL |

### SidebarItem

| Field | Type | Description |
|-------|------|-------------|
| label | string | Item name (e.g., "Image", "Video", "Audio") |
| isActive | boolean | Whether currently selected |

### ModelCard

Represents an AI model in the "With all the latest models" section.

| Field | Type | Description |
|-------|------|-------------|
| name | string | Model name (e.g., "GPT Image 2", "Seedance") |
| videoUrl | string | Preview video URL |
| posterUrl | string | Fallback image URL |
| isActive | boolean | Whether currently featured |

### BentoCard

Represents a card in the bento grid layout.

| Field | Type | Description |
|-------|------|-------------|
| title | string | Card heading |
| description | string | Card body text |
| imageUrl | string | Optional card image |
| variant | "white" \| "dark" | Visual style |

### ToolChip

Represents a tool in the "Every tool, ready to go" card.

| Field | Type | Description |
|-------|------|-------------|
| label | string | Tool name (e.g., "Image Generator", "Voice Cloning") |
| category | "ALL" \| "IMAGE" \| "VIDEO" | Filter category |

### ShowcaseCard

Represents a use-case card in the showcase grid.

| Field | Type | Description |
|-------|------|-------------|
| title | string | Use case name (e.g., "Advertising", "Product shots") |
| description | string | Short description |
| imageUrl | string | Background image URL |
| isWide | boolean | Whether card spans full width |

### OriginalCard

Represents a "Made with Magnific" original production.

| Field | Type | Description |
|-------|------|-------------|
| title | string | Production title |
| description | string | Production description |
| imageUrl | string \| null | Thumbnail image (null = gradient placeholder) |
| gradientStyle | string \| null | CSS gradient for placeholder |

### TeamPlan

Represents a team plan card (Business / Enterprise).

| Field | Type | Description |
|-------|------|-------------|
| name | string | Plan name |
| description | string | Plan description |
| ctaLabel | string | Button text |
| ctaHref | string | Button link |

### EnterpriseFeature

Represents a feature in the enterprise features grid.

| Field | Type | Description |
|-------|------|-------------|
| icon | string | Emoji or icon identifier |
| title | string | Feature name |
| description | string | Feature description |

### Testimonial

Represents a customer testimonial.

| Field | Type | Description |
|-------|------|-------------|
| companyLogo | string | Path to company logo SVG |
| companyName | string | Company name for alt text |
| quote | string | Testimonial text |
| authorName | string | Person's name |
| authorRole | string | Person's title and company |

### PricingPlan

Represents a pricing tier.

| Field | Type | Description |
|-------|------|-------------|
| name | string | Plan name ("Premium", "Premium+", "Pro") |
| description | string | Short tagline |
| priceOld | number | Original price (struck through) |
| priceCurrent | number | Current price |
| currency | string | Currency symbol ("€") |
| period | string | Billing period ("/month") |
| billedNote | string | Billing note ("Billed annually") |
| credits | string | Credits allocation |
| creditsNote | string | Additional credits info |
| features | string[] | List of included features |
| badge | string \| null | Badge text ("Best value", "Expert choice") |
| ctaLabel | string | Button text |
| variant | "default" \| "best" \| "expert" | Visual style |

### FAQEntry

Represents a question-answer pair.

| Field | Type | Description |
|-------|------|-------------|
| question | string | The question text |
| answer | string | The answer (may contain HTML links) |

### FooterColumn

Represents a column in the footer links grid.

| Field | Type | Description |
|-------|------|-------------|
| title | string | Column heading |
| links | FooterLink[] | Links in this column |

### FooterLink

| Field | Type | Description |
|-------|------|-------------|
| label | string | Link text |
| href | string | Link URL |

## Relationships

```
Landing Page
├── AnnouncementBar (static text)
├── Navigation → NavigationItem[]
├── Hero → HeroFeatureItem[], BrandLogo[]
├── ProductTabs → ProductTab[] → SidebarItem[]
├── ModelsShowcase → ModelCard[]
├── BentoGrid → BentoCard[], ToolChip[]
├── Showcase → ShowcaseCard[]
├── Originals → OriginalCard[]
├── TeamPlans → TeamPlan[]
├── EnterpriseFeatures → EnterpriseFeature[]
├── Testimonials → Testimonial[]
├── Pricing → PricingPlan[]
├── FAQ → FAQEntry[]
├── CTABanner (static text)
└── Footer → FooterColumn[] → FooterLink[]
```

## State Transitions

### FAQ Accordion
- States: `collapsed` (default) | `expanded`
- Transition: Click on question toggles between states
- Only one item expanded at a time (accordion behavior)

### Product Tabs
- States: `creative-suite` (default) | `developer-api` | `stock`
- Transition: Click on tab switches active content panel

### Pricing Toggle
- Segment states: `individual` (default) | `teams`
- Billing states: `monthly` | `annual` (default)
- Transition: Click toggles between states, prices update accordingly
