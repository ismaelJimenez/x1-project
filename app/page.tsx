import AnnouncementBar from "@/components/AnnouncementBar";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ProductTabs from "@/components/ProductTabs";
import ModelsShowcase from "@/components/ModelsShowcase";
import BentoGrid from "@/components/BentoGrid";
import Showcase from "@/components/Showcase";
import Originals from "@/components/Originals";
import TeamPlans from "@/components/TeamPlans";
import EnterpriseFeatures from "@/components/EnterpriseFeatures";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Navigation />
      <Hero />
      <ProductTabs />
      <ModelsShowcase />
      <BentoGrid />
      <Showcase />
      <Originals />
      <TeamPlans />
      <EnterpriseFeatures />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTABanner />
      <Footer />
    </>
  );
}
