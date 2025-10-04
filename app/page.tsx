// app/page.tsx

import HeroSection from "@/components/hero-section-animated"; // or whatever you named it
import ProblemSection from "@/components/problem-section";
import DarkToLightTransition from "@/components/dark-to-light-transition";
import HowWeWorkSection from "@/components/how-we-work-section";
import ServicesGrid from "@/components/ServicesGrid";
import MiddleCTASection from "@/components/middle-cta-section"; // ADD THIS
import ObjectionsSection from "@/components/objections-section"; // ADD THIS
import FeaturedBlogPosts from "@/components/FeaturedBlogPosts";
//import FounderSection from "@/components/founder-section";
import FinalCTASection from "@/components/final-cta-section";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <DarkToLightTransition />
      <HowWeWorkSection />
      <ServicesGrid />
      <MiddleCTASection /> {/* ADD: After Services, before anything else */}
      <ObjectionsSection /> {/* ADD: After Middle CTA */}
      <FeaturedBlogPosts /> {/* Featured blog posts section */}
      <FinalCTASection />
      <Footer />
    </>
  );
}
