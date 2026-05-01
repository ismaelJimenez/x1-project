import type { HeroFeatureItem, BrandLogo } from "@/lib/types";

export const featureItems: HeroFeatureItem[] = [
  { label: "Stay on brand", active: false },
  { label: "Upscale to 4K", active: false },
  { label: "Draft storyboards", active: false },
  { label: "Scale campaigns", active: true },
  { label: "Generate images", active: false },
  { label: "Shoot cinematic videos", active: false },
  { label: "Build workflows", active: false },
];

export const brandLogos: BrandLogo[] = [
  { name: "Coca-Cola", src: "/images/brands/coca-cola.svg" },
  { name: "Ogilvy", src: "/images/brands/ogilvy.svg" },
  { name: "RGA", src: "/images/brands/rga.svg" },
  { name: "Wonder", src: "/images/brands/wonder.svg" },
  { name: "GUESS", src: "/images/brands/guess.svg" },
  { name: "Delivery Hero", src: "/images/brands/deliveryhero.svg" },
  { name: "Nu Bank", src: "/images/brands/nu-bank.svg" },
];
