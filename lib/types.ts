export interface NavigationItem {
  label: string;
  href: string;
}

export interface HeroFeatureItem {
  label: string;
  active: boolean;
}

export interface BrandLogo {
  name: string;
  src: string;
}

export interface ProductTab {
  id: string;
  label: string;
}

export interface SidebarItem {
  label: string;
  active: boolean;
}

export interface ModelCard {
  name: string;
  videoUrl?: string;
  poster: string;
  active: boolean;
}

export interface BentoCard {
  title: string;
  description: string;
  imageUrl?: string;
  variant: "white" | "dark";
}

export interface ToolChip {
  label: string;
  category: "ALL" | "IMAGE" | "VIDEO";
}

export interface ShowcaseCard {
  title: string;
  description: string;
  imageUrl: string;
  wide: boolean;
}

export interface OriginalCard {
  title: string;
  description: string;
  imageUrl: string | null;
  gradient: string | null;
}

export interface TeamPlan {
  name: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface EnterpriseFeature {
  icon: string;
  title: string;
  description: string;
}

export interface Testimonial {
  logo: string;
  company: string;
  quote: string;
  authorName: string;
  authorRole: string;
}

export interface PricingPlan {
  name: string;
  description: string;
  priceOld: number;
  price: number;
  currency: string;
  period: string;
  billedNote: string;
  credits: string;
  creditsNote: string;
  features: string[];
  badge: string | null;
  ctaLabel: string;
  variant: "default" | "best" | "expert";
}

export interface FAQEntry {
  question: string;
  answer: string;
}

export interface FooterColumn {
  title: string;
  links: string[];
}
