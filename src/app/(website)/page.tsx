import { BestSellerSection } from "@/components/home/BestSellerSection";
import { HeroSection } from "@/components/home/HeroSection";
import { IntroductionSection } from "@/components/home/IntroductionSection";
import { OurSpaceSection } from "@/components/home/OurSpaceSection";
import { PromotionSection } from "@/components/home/PromotionSection";
import { VisitUsSection } from "@/components/home/VisitUsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroductionSection />
      <BestSellerSection />
      <OurSpaceSection />
      <PromotionSection />
      <VisitUsSection />
    </>
  );
}
