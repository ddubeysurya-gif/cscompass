import Link from "next/link";
import type { ReactNode } from "react";

import { StageLayout } from "@/components/exams/ugc-net/stage-layout";
import { ugcNetStages } from "@/components/exams/ugc-net/journey-data";

export const metadata = {
  title: "About UGC NET | CS Compass",
  description:
    "Understand the purpose of UGC NET, its conducting authority, qualification outcomes and the CS Compass nine-stage learning journey.",
};

const stage = ugcNetStages.find((item) => item.id === "about");
const nextStage = ugcNetStages.find((item) => item.id === "pattern");

const qualificationRoutes = [
  {
    title: "Category 1 — JRF and Assistant Professor",
    description:
      "Qualifying in this category makes a candidate eligible for the Junior Research Fellowship and Assistant Professor appointment, and for PhD admission, subject to the applicable rules.",
  },
  {
    title: "Category 2 — Assistant Professor and PhD admission",
    description:
      "Qualifying in this category provides eligibility for Assistant Professor appointment and PhD admission. It does not award the JRF.",
  },
  {
    title: "Category 3 — PhD admission only",
    description:
      "Qualifying in this category provides eligibility for PhD admission only. It does not provide JRF or Assistant Professor eligibility.",
  },
];

const journeyStages = [
  ["01", "About", "Understand the examination and the learning journey."],
  ["02", "Pattern", "Study the verified examination structure and marking rules."],
  ["03", "Syllabus", "Explore the official syllabus and its knowledge mapping."],
  ["04", "PYQ Analysis", "Learn from verified previous-year question evidence."],
  ["05", "Weightage & Trend", "Study historical distribution and trends."],
  ["06", "Preparation Strategy", "Turn evidence into a preparation approach."],
  ["07", "CS Knowledge", "Build reusable Computer Science knowledge."],
  ["08", "Exam Lens", "Apply canonical knowledge in the UGC NET context."],
  ["09", "Practice", "Apply, review and improve."],
] as const;

function Section({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}>
      <p className="text-sm font-bold uppercase tracking-[0.14em] text-sky-700">
        {eyebrow}
      </p>
      <h2
        id={title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
        className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
      >
        {title}
      </h2>
      <div className="mt-5 space-y-4 text-base leading-7 text-slate-700">
        {children}
      </div>
    </section>
  );
}

export default function UGCNetAboutPage() {
  if (!stage) {
    return null;
  }

  return (
    <StageLayout
      stage={stage}
      nextStage={nextStage}
      contextualResources={
        <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
          <li>
            <a
              href="https://ugcnet.nta.nic.in/"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-sky-800 underline underline-offset-4"
            >
              Official UGC-NET examination portal (NTA)
            </a>
          </li>
          <li>
            <a
              href="https://www.nta.gov.in/exams/ugc-net/"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-sky-800 underline underline-offset-4"
            >
              NTA UGC-NET overview and candidate information
            </a>
          </li>
          <li>
            <a
              href="https://www.nta.gov.in/cms/uploads/202610161905649093_10704d6197.pdf"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-sky-800 underline underline-offset-4"
            >
              UGC-NET December 2026 Information Bulletin (PDF)
            </a>
          </li>
        </ul>
      }
    >
      <div className="space-y-12">
        <section className="rounded-3xl border border-sky-100 bg-sky-50 p-6 sm:p-8">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-sky-800">
            Start here
          </p>
          <p className="mt-3 max-w-4xl text-lg leading-8 text-slate-800">
            UGC-NET is a national-level test used to determine eligibility for
            specified academic and research pathways in Indian universities
            and colleges. This page introduces the examination and helps you
            understand what the result categories mean before you explore the
            detailed stages of preparation.
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            This is an orientation page. It is not a substitute for the current
            NTA Information Bulletin, UGC regulations or the recruitment and
            admission rules of an individual institution.
          </p>
        </section>

        <Section eyebrow="01 / Introduction" title="What is UGC-NET?">
          <p>
            The University Grants Commission–National Eligibility Test
            (UGC-NET) determines whether candidates meet the prescribed
            eligibility for particular academic and research outcomes. The
            examination is relevant to candidates considering a career in
            higher-education teaching, research or doctoral study.
          </p>
          <p>
            UGC-NET is not itself an appointment letter, a PhD admission offer
            or a guarantee of a fellowship. It establishes eligibility under
            the category and rules applicable to the candidate; universities,
            colleges and other institutions apply their own relevant
            recruitment or admission processes.
          </p>
        </Section>

        <Section eyebrow="02 / Purpose" title="Why does the examination matter?">
          <p>
            The test provides a common national assessment for specified
            eligibility pathways. Depending on the category in which a
            candidate qualifies, it can support progression towards a Junior
            Research Fellowship, eligibility for Assistant Professor
            appointment, and/or admission to a PhD programme.
          </p>
          <p>
            The applicable outcome depends on the official result category,
            subject and category-wise cut-offs, and the rules of the institution
            where the candidate later seeks employment or admission.
          </p>
        </Section>

        <Section eyebrow="03 / Authority" title="Who conducts UGC-NET?">
          <p>
            The National Testing Agency (NTA) conducts UGC-NET on behalf of the
            University Grants Commission (UGC). The UGC is the statutory body
            concerned with coordination and maintenance of standards in
            university education; NTA is the testing agency entrusted with
            conducting the examination.
          </p>
          <p>
            For applications, notices, admit cards, answer-key notices and
            results, use the official NTA UGC-NET portal. For eligibility and
            examination-specific conditions, consult the Information Bulletin
            for the examination cycle you intend to take.
          </p>
        </Section>

        <Section eyebrow="04 / Intended candidates" title="Who should consider appearing?">
          <p>UGC-NET may be relevant if you are:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Planning to pursue eligibility for Assistant Professor roles.</li>
            <li>Interested in applying for the Junior Research Fellowship.</li>
            <li>Considering PhD admission through a UGC-NET qualification route.</li>
            <li>Studying Computer Science and Applications and intend to appear in that subject, subject to the official subject and qualification rules.</li>
          </ul>
          <p>
            This is an orientation list, not a determination that any
            individual candidate is eligible. Check the current bulletin and
            the subject-specific requirements before applying.
          </p>
        </Section>

        <Section eyebrow="05 / Eligibility overview" title="Understand eligibility before applying">
          <p>
            Eligibility depends on the qualification route, marks, category,
            subject and examination-cycle rules. Under the December 2026
            Information Bulletin, the general qualifying-examination route
            refers to a recognised Master’s degree or equivalent, with at
            least 55% marks for General/Unreserved and General-EWS candidates
            and 50% for the specified reserved and other listed categories.
            Candidates pursuing the qualifying Master’s degree or awaiting
            results may also apply provisionally, subject to the bulletin’s
            conditions.
          </p>
          <p>
            The bulletin also describes a four-year/eight-semester
            undergraduate degree route for specified outcomes. A qualification
            through that route does not establish eligibility for appointment
            as Assistant Professor. The exact conditions, age rules, relaxations,
            subject requirements and documentary requirements must be checked
            in the applicable bulletin.
          </p>
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-950">
            <strong>Important:</strong> Do not rely on this summary to decide
            whether you personally qualify. Eligibility rules can be amended.
            Read the latest official Information Bulletin and relevant UGC
            regulations before submitting an application.
          </div>
        </Section>

        <Section eyebrow="06 / Qualification outcomes" title="What does qualifying UGC-NET mean?">
          <p>
            The December 2026 Information Bulletin describes three result
            categories. Their outcomes are different:
          </p>
          <div className="grid gap-4">
            {qualificationRoutes.map((route) => (
              <article
                key={route.title}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <h3 className="font-bold text-slate-900">{route.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {route.description}
                </p>
              </article>
            ))}
          </div>
          <p>
            Qualifying in a category does not bypass institutional selection,
            recruitment criteria, PhD admission procedures or any other
            applicable regulations. For the precise conditions attached to
            each category, refer to the current bulletin.
          </p>
        </Section>

        <Section eyebrow="07 / CS Compass journey" title="How to use the nine-stage journey">
          <p>
            CS Compass organizes the UGC-NET learning experience into nine
            connected stages. The journey is guided but flexible: you can
            revisit available destinations as your preparation develops.
          </p>
          <ol className="grid gap-3 sm:grid-cols-2">
            {journeyStages.map(([number, title, description]) => (
              <li
                key={number}
                className="rounded-2xl border border-slate-200 bg-white p-4"
              >
                <p className="text-xs font-bold tracking-[0.12em] text-sky-700">
                  STAGE {number}
                </p>
                <h3 className="mt-1 font-bold text-slate-900">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {description}
                </p>
              </li>
            ))}
          </ol>
        </Section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-sky-700">
            08 / Continue your journey
          </p>
          <h2 className="mt-2 text-2xl font-bold text-slate-900">
            Next: Pattern
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
            The Pattern stage is the next planned destination. It will cover
            the examination structure, question format and marking framework
            after those details have been verified against the applicable
            official documents. The stage is currently marked Planned; this
            page does not imply that it is already available.
          </p>
          <Link
            href="/exams/ugc-net#journey"
            className="mt-6 inline-flex rounded-xl bg-sky-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
          >
            Return to the UGC NET journey
          </Link>
        </section>

        <p className="text-xs leading-5 text-slate-500">
          Content reference baseline: UGC-NET December 2026 Information
          Bulletin. Always check the latest official notice for subsequent
          examination cycles. This educational page is an orientation resource,
          not legal, recruitment or admission advice.
        </p>
      </div>
    </StageLayout>
  );
}
