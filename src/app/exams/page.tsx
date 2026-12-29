import { CompleteJourney } from "@/components/exams/complete-journey";
import { ExamDirectory } from "@/components/exams/exam-directory";
import { ExamSupportSection } from "@/components/exams/exam-support-section";
import { ExamsHero } from "@/components/exams/exams-hero";
import { GoalSection } from "@/components/exams/goal-section";

export const metadata = {
  title: "Competitive Exams | CS Compass",
  description:
    "Explore Computer Science competitive examinations and their preparation journeys with CS Compass.",
};

export default function ExamsPage() {
  return (
    <>
      <ExamsHero />
      <ExamDirectory />
      <GoalSection />
      <CompleteJourney />
      <ExamSupportSection />
    </>
  );
}