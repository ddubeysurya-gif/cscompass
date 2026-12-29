import { ExaminationSnapshot } from "@/components/exams/ugc-net/examination-snapshot";
import { JourneyModel } from "@/components/exams/ugc-net/journey-model";
import { JourneyOverview } from "@/components/exams/ugc-net/journey-overview";
import { RelatedResources } from "@/components/exams/ugc-net/related-resources";
import { UGCNetHero } from "@/components/exams/ugc-net/ugc-net-hero";

export const metadata = {
  title: "UGC NET Computer Science | CS Compass",
  description:
    "Explore the UGC NET Computer Science & Applications preparation journey with CS Compass.",
};

export default function UGCNetPage() {
  return (
    <>
      <UGCNetHero />
      <ExaminationSnapshot />
      <JourneyOverview />
      <JourneyModel />
      <RelatedResources />
    </>
  );
}