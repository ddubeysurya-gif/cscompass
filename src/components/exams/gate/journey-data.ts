
export type GateStageStatus =
  | "available"
  | "in-development"
  | "planned";

export type GateJourneyGroup =
  | "Understand"
  | "Evidence"
  | "Prepare"
  | "Build Knowledge"
  | "Apply"
  | "Practice";

export type GateStage = {
  id: string;
  number: number;
  title: string;
  description: string;
  group: GateJourneyGroup;
  status: GateStageStatus;
  href?: string;
};

export const gateStages: GateStage[] = [
  {
    id: "about",
    number: 1,
    title: "Exam Profile / About",
    description:
      "Understand GATE, its purpose, eligibility context and uses of the score.",
    group: "Understand",
    status: "planned",
  },
  {
    id: "pattern",
    number: 2,
    title: "Exam Pattern",
    description:
      "Study the examination structure, question types, marks and scoring rules.",
    group: "Understand",
    status: "planned",
  },
  {
    id: "syllabus",
    number: 3,
    title: "Official Syllabus",
    description:
      "Explore the official GATE Computer Science and Information Technology syllabus.",
    group: "Understand",
    status: "planned",
  },

  {
    id: "pyq-analysis",
    number: 4,
    title: "PYQ Analysis",
    description:
      "Study previous-year questions through solved papers, step-by-step explanations and evidence-based question analysis.",
    group: "Evidence",
    status: "available",
    href: "/exams/gate/pyq-analysis/gate-2026-cs2",
  },

  {
    id: "weightage-trend",
    number: 5,
    title: "Weightage & Trend Analysis",
    description:
      "Examine topic-wise weightage and historical trends supported by a defined paper dataset.",
    group: "Evidence",
    status: "in-development",
  },
  {
    id: "preparation-strategy",
    number: 6,
    title: "Preparation Strategy",
    description:
      "Build a preparation approach informed by the syllabus, question analysis and practice.",
    group: "Prepare",
    status: "planned",
  },
  {
    id: "cs-knowledge",
    number: 7,
    title: "CS Knowledge",
    description:
      "Build reusable Computer Science knowledge connected to the examination syllabus.",
    group: "Build Knowledge",
    status: "planned",
  },
  {
    id: "exam-lens",
    number: 8,
    title: "Exam Lens",
    description:
      "Apply Computer Science concepts through the specific demands and patterns of GATE questions.",
    group: "Apply",
    status: "planned",
  },
  {
    id: "practice",
    number: 9,
    title: "Practice",
    description:
      "Apply knowledge, assess performance and identify areas that need further study.",
    group: "Practice",
    status: "planned",
  },
];

export const gateJourneyGroups: {
  id: GateJourneyGroup;
  description: string;
}[] = [
  {
    id: "Understand",
    description:
      "Establish a clear understanding of the examination and its official structure.",
  },
  {
    id: "Evidence",
    description:
      "Use previous-year questions and evidence-based analysis.",
  },
  {
    id: "Prepare",
    description:
      "Turn examination requirements and analysis into a preparation approach.",
  },
  {
    id: "Build Knowledge",
    description:
      "Develop reusable Computer Science knowledge.",
  },
  {
    id: "Apply",
    description:
      "Connect Computer Science knowledge to GATE-specific problem solving.",
  },
  {
    id: "Practice",
    description:
      "Test understanding, review performance and improve.",
  },
];

export const gateStatusLabels: Record<GateStageStatus, string> = {
  available: "Available",
  "in-development": "In Development",
  planned: "Planned",
};

export const gateStatusMessages: Record<GateStageStatus, string> = {
  available: "Explore stage",
  "in-development": "Content in development",
  planned: "Planned for a future release",
};
