import { Header } from "@/components/landing/headernavbarwithoutlogin/Header";
import { HeroSection } from "@/components/landing/herosection/Hero";
import { LogosSection } from "@/components/landing/herosection/logos-section";
import { FeatureSection } from "@/components/landing/features/FeatureSection";
import { PricingSection  } from "@/components/landing/pricing/PricingSection";
import { TestimonialsSection } from "@/components/landing/testimonials/TestimonialsSection";
import { Footer } from "@/components/landing/footer/Footer";

export default function HomePage() {
  return (
    <>
    <Header />
    <HeroSection />
		<LogosSection />
    <FeatureSection /> 
    <PricingSection />
    <TestimonialsSection />
    <Footer />
    </>
  );
}