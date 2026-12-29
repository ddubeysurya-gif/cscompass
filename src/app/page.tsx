import { DirectionSection } from "@/components/homepage/direction-section";
import { ExploreSection } from "@/components/homepage/explore-section";
import { HeroSection } from "@/components/homepage/hero-section";
import { LearningSection } from "@/components/homepage/learning-section";
import { MethodSection } from "@/components/homepage/method-section";
import { LearningActivityHomeSection } from "@/components/learning-activity/learning-activity-home-section";
import { Daily5HomeSection } from "@/components/daily-5/daily-5-home-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <DirectionSection />
      <MethodSection />
      <LearningSection />
      <LearningActivityHomeSection />
      <Daily5HomeSection />
      <ExploreSection />
    </>
  );
}