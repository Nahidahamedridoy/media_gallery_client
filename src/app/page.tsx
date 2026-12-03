import { HeroSection } from "@/components/home/hero-section";
import { FeaturedSection } from "@/components/home/featured-section";
import { CuratedPreviewSection } from "@/components/home/curated-preview-section";
import { AboutSection } from "@/components/home/about-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedSection />
      <CuratedPreviewSection />
      <AboutSection />
    </>
  );
}
