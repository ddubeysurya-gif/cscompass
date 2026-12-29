import {
  JourneySelector,
  type JourneyOption,
} from "./journey-selector";

const journeys: JourneyOption[] = [
  {
    id: "ugc-net",
    name: "UGC NET",
    subjectLabel: "Computer Science & Applications",
    status: "in-development",
    description:
      "Follow a structured journey from understanding the examination to building Computer Science knowledge, applying an exam-specific lens, and practicing what you learn.",
    stages: [
      "About",
      "Pattern",
      "Syllabus",
      "PYQ Analysis",
      "Weightage & Trend",
      "Preparation Strategy",
      "CS Knowledge",
      "Exam Lens",
      "Practice",
    ],
  },
  {
    id: "gate",
    name: "GATE",
    subjectLabel: "Computer Science & Information Technology",
    status: "planned",
    description:
      "The GATE Computer Science journey will be defined through its own verified examination content and preparation structure.",
    stages: [
      "Journey",
      "To Be Defined",
    ],
  },
  {
    id: "kvs",
    name: "KVS",
    subjectLabel: "Computer Science",
    status: "planned",
    description:
      "The KVS Computer Science journey will be defined when its dedicated examination content is developed.",
    stages: [
      "Journey",
      "To Be Defined",
    ],
  },
  {
    id: "nvs",
    name: "NVS",
    subjectLabel: "Computer Science",
    status: "planned",
    description:
      "The NVS Computer Science journey will be defined when its dedicated examination content is developed.",
    stages: [
      "Journey",
      "To Be Defined",
    ],
  },
  {
    id: "emrs",
    name: "EMRS",
    subjectLabel: "Computer Science",
    status: "planned",
    description:
      "The EMRS Computer Science journey will be defined when its dedicated examination content is developed.",
    stages: [
      "Journey",
      "To Be Defined",
    ],
  },
  {
    id: "up-lt-grade",
    name: "UP LT Grade",
    subjectLabel: "Computer Science",
    status: "planned",
    description:
      "The UP LT Grade Computer Science journey will be defined when its dedicated examination content is developed.",
    stages: [
      "Journey",
      "To Be Defined",
    ],
  },
];

export function CompleteJourney() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-600">
            Start a Complete Journey
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Start a Complete Journey
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600">
            Select an examination to see how its preparation journey is
            structured inside CS Compass.
          </p>
        </div>

        <JourneySelector journeys={journeys} />
      </div>
    </section>
  );
}