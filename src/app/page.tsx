import { HeroSection } from "@/components/home/hero-section";
import { FeaturedSection } from "@/components/home/featured-section";
import { CuratedPreviewSection } from "@/components/home/curated-preview-section";
import { FinalCtaSection } from "@/components/home/final-cta-section";
import { Reveal } from "@/components/ui/reveal";

export default function Home() {
  return (
    <>
      <HeroSection />
      <Reveal>
        <FeaturedSection />
      </Reveal>
      <Reveal>
        <CuratedPreviewSection />
      </Reveal>
      <Reveal>
        <FinalCtaSection />
      </Reveal>
    </>
  );
}
