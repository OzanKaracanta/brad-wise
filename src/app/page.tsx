import { BrandIntroSection } from "@/components/sections/brand-intro-section";
import { ConsultingCtaSection } from "@/components/sections/consulting-cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { LibraryPreviewSection } from "@/components/sections/library-preview-section";
import { MusicPreviewSection } from "@/components/sections/music-preview-section";
import { NewsletterSection } from "@/components/sections/newsletter-section";
import { PlaybookPreviewSection } from "@/components/sections/playbook-preview-section";
import { PodcastPreviewSection } from "@/components/sections/podcast-preview-section";
import { ThemesGridSection } from "@/components/sections/themes-grid-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandIntroSection />
      <ThemesGridSection />
      <PodcastPreviewSection />
      <LibraryPreviewSection />
      <PlaybookPreviewSection />
      <ConsultingCtaSection />
      <MusicPreviewSection />
      <NewsletterSection />
    </>
  );
}
