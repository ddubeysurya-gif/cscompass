import type { Curriculum } from "./types";

export const curricula: Curriculum[] = [
  {
    id: "ignou-bca-new-july-2024",
    programmeId: "ignou-bca",
    title: "BCA_NEW Curriculum",
    version: "Version 2.0 - July 2026 Programme Guide",
    academicSession: "July 2024 admission cycle",
    structureType: "semester",
    totalCredits: 120,
    minimumDurationMonths: 36,
    maximumDurationMonths: 72,
    sourceReferenceId: "ignou-bca-new-guide-2026",
    verificationStatus: "review",
  },
  {
    id: "ignou-mca-new-july-2025",
    programmeId: "ignou-mca",
    title: "MCA_NEW Curriculum",
    version: "July 2025 Programme Guide",
    academicSession: "July 2025 admission cycle",
    structureType: "semester",
    totalCredits: 80,
    minimumDurationMonths: 24,
    maximumDurationMonths: 48,
    sourceReferenceId: "ignou-mca-new-guide-2025",
    verificationStatus: "review",
  },
];
