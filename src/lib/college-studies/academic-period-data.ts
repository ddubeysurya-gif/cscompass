import type { AcademicPeriod } from "./types";

export const academicPeriods: AcademicPeriod[] = [
  ...Array.from({ length: 6 }, (_, index) => ({
    id: `ignou-bca-semester-${index + 1}`,
    curriculumId: "ignou-bca-new-july-2024",
    type: "semester" as const,
    number: index + 1,
    label: `Semester ${index + 1}`,
    order: index + 1,
  })),
  ...Array.from({ length: 4 }, (_, index) => ({
    id: `ignou-mca-semester-${index + 1}`,
    curriculumId: "ignou-mca-new-july-2025",
    type: "semester" as const,
    number: index + 1,
    label: `Semester ${index + 1}`,
    order: index + 1,
  })),
];
