import { ExamCard, type Exam } from "./exam-card";

export const examGroups: {
  category: string;
  exams: Exam[];
}[] = [
  {
    category: "Higher Education & Research",
    exams: [
      {
        id: "ugc-net",
        name: "UGC NET",
        subjectLabel: "Computer Science & Applications",
        description:
          "Follow a structured Computer Science journey covering the examination, syllabus, analysis, strategy, knowledge, Exam Lens and practice.",
        status: "in-development",
      },
      {
  id: "gate",
  name: "GATE",
  subjectLabel: "Computer Science & Information Technology",
  description:
    "Follow a structured journey covering the exam profile, pattern, official syllabus, PYQ analysis, weightage, preparation strategy, CS knowledge, Exam Lens and practice.",
  status: "available",
  href: "/exams/gate",
},
    ],
  },
  {
    category: "Teaching & Recruitment",
    exams: [
      {
        id: "kvs",
        name: "KVS",
        subjectLabel: "Computer Science",
        description:
          "Explore Computer Science preparation for KVS teaching opportunities.",
        status: "planned",
      },
      {
        id: "nvs",
        name: "NVS",
        subjectLabel: "Computer Science",
        description:
          "Explore Computer Science preparation for NVS teaching opportunities.",
        status: "planned",
      },
      {
        id: "emrs",
        name: "EMRS",
        subjectLabel: "Computer Science",
        description:
          "Explore the Computer Science examination journey for EMRS.",
        status: "planned",
      },
    ],
  },
  {
    category: "State Teaching",
    exams: [
      {
        id: "up-lt-grade",
        name: "UP LT Grade",
        subjectLabel: "Computer Science",
        description:
          "Explore Computer Science preparation for UP LT Grade teaching opportunities.",
        status: "planned",
      },
    ],
  },
  {
    category: "Banking",
    exams: [
      {
        id: "sbi-so",
        name: "SBI SO",
        subjectLabel: "Computer Science / IT",
        description:
          "Explore Computer Science and IT preparation for SBI Specialist Cadre Officer opportunities.",
        status: "planned",
      },
      {
        id: "ibps-so",
        name: "IBPS SO",
        subjectLabel: "IT Officer",
        description:
          "Explore IT Officer preparation through the IBPS Specialist Officers recruitment pathway.",
        status: "planned",
      },
    ],
  },
  {
    category: "Development Banking / Specialist Recruitment",
    exams: [
      {
        id: "nabard-grade-a",
        name: "NABARD Grade A",
        subjectLabel: "Computer / Information Technology",
        description:
          "Explore Computer and Information Technology preparation for NABARD Grade A recruitment.",
        status: "planned",
      },
    ],
  },
  {
    category: "State Eligibility / Assistant Professor",
    exams: [
      {
        id: "mp-set",
        name: "MP SET",
        subjectLabel: "Computer Science & Applications",
        description:
          "Explore Computer Science and Applications preparation for the Madhya Pradesh State Eligibility Test.",
        status: "planned",
      },
      {
        id: "gujarat-set",
        name: "Gujarat SET",
        subjectLabel: "Computer Science & Applications",
        description:
          "Explore Computer Science and Applications preparation for the Gujarat State Eligibility Test.",
        status: "planned",
      },
      {
        id: "rajasthan-set",
        name: "Rajasthan SET",
        subjectLabel: "Computer Science & Applications",
        description:
          "Explore Computer Science and Applications preparation for the Rajasthan State Eligibility Test.",
        status: "planned",
      },
    ],
  },
];

export function ExamDirectory() {
  return (
    <section
      id="examinations"
      className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-600">
            Find Your Examination
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Explore Computer Science examinations and choose your path.
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600">
            Explore the examinations represented in the CS Compass competitive
            exam ecosystem and find the path you want to explore.
          </p>
        </div>

        <div className="mt-12 space-y-12">
          {examGroups.map((group) => (
            <div key={group.category}>
              <h3 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                {group.category}
              </h3>

              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {group.exams.map((exam) => (
                  <ExamCard key={exam.id} exam={exam} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}