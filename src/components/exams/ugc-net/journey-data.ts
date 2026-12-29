export type UGCNetStageStatus =
  | "available"
  | "in-development"
  | "planned";

export type UGCNetJourneyGroup =
  | "Understand"
  | "Evidence"
  | "Prepare"
  | "Build Knowledge"
  | "Apply"
  | "Practice";

export type UGCNetStage = {
  id: string;
  number: number;
  title: string;
  description: string;
  group: UGCNetJourneyGroup;
  status: UGCNetStageStatus;
  href?: string;
};

export const ugcNetStages: UGCNetStage[] = [
  {
    id: "about",
    number: 1,
    title: "About",
    description:
      "Understand the UGC NET Computer Science & Applications examination and how the CS Compass journey is organized.",
    group: "Understand",
    status: "available",
    href: "/exams/ugc-net/about",
  },
  {
    id: "pattern",
    number: 2,
    title: "Pattern",
    description:
      "Understand the examination structure, question format, marking framework and other verified pattern information.",
    group: "Understand",
    status: "available",
    href: "/exams/ugc-net/pattern",
  },
  {
    id: "syllabus",
    number: 3,
    title: "Syllabus",
    description:
      "Explore the official syllabus and its relationship with the canonical Computer Science knowledge structure.",
    group: "Understand",
    status: "planned",
  },
  {
    id: "pyq-analysis",
    number: 4,
    title: "PYQ Analysis",
    description:
      "Study verified previous-year questions through a structured evidence-based analysis.",
    group: "Evidence",
    status: "planned",
  },
  {
    id: "weightage-trend",
    number: 5,
    title: "Weightage & Trend",
    description:
      "Explore historical question distribution and trends across defined periods.",
    group: "Evidence",
    status: "planned",
  },
  {
    id: "preparation-strategy",
    number: 6,
    title: "Preparation Strategy",
    description:
      "Build an adaptive preparation approach using syllabus, evidence, knowledge and practice.",
    group: "Prepare",
    status: "planned",
  },
  {
    id: "cs-knowledge",
    number: 7,
    title: "CS Knowledge",
    description:
      "Build reusable Computer Science knowledge that can support multiple examinations and learning paths.",
    group: "Build Knowledge",
    status: "planned",
  },
  {
    id: "exam-lens",
    number: 8,
    title: "Exam Lens",
    description:
      "Understand how canonical Computer Science knowledge should be interpreted and applied specifically for UGC NET.",
    group: "Apply",
    status: "planned",
  },
  {
    id: "practice",
    number: 9,
    title: "Practice",
    description:
      "Apply what you have learned, receive feedback and loop back into weaker areas for improvement.",
    group: "Practice",
    status: "planned",
  },
];

export const ugcNetJourneyGroups: {
  id: UGCNetJourneyGroup;
  description: string;
}[] = [
  {
    id: "Understand",
    description:
      "Build a clear understanding of the examination and its official structure.",
  },
  {
    id: "Evidence",
    description:
      "Use verified previous-year evidence and historical analysis.",
  },
  {
    id: "Prepare",
    description:
      "Turn examination evidence into an adaptive preparation approach.",
  },
  {
    id: "Build Knowledge",
    description:
      "Develop reusable Computer Science knowledge.",
  },
  {
    id: "Apply",
    description:
      "Connect canonical knowledge with the UGC NET examination context.",
  },
  {
    id: "Practice",
    description:
      "Apply knowledge, review performance and improve continuously.",
  },
];

export const ugcNetJourneyModel = [
  "Guided",
  "Flexible",
  "Contextual",
  "Cyclical",
] as const;

export const ugcNetStatusLabels: Record<UGCNetStageStatus, string> = {
  available: "Available",
  "in-development": "In Development",
  planned: "Planned",
};

export const ugcNetStatusMessages: Record<UGCNetStageStatus, string> = {
  available: "Explore stage",
  "in-development": "Journey in development",
  planned: "Planned for a future release",
};
