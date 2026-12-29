import { ExaminationGrid } from "@/components/pyq/examination-grid";
import { PyqHero } from "@/components/pyq/pyq-hero";

export const metadata = {
  title: "Previous Year Questions | CS Compass",
  description:
    "Explore Computer Science previous-year question papers by examination, paper, and year.",
};

export default function PyqPage() {
  return (
    <>
      <PyqHero />
      <ExaminationGrid />
    </>
  );
}