import { getPdfUrl } from "@/lib/pyq/pdf-url";

import Link from "next/link";
import { getGateQuestions } from "@/lib/gate-solved-paper";
import { GateQuestionSidebar } from "@/components/exams/gate/gate-question-sidebar";
import { LearningActivityTracker } from "@/components/learning-activity/learning-activity-tracker";

export const metadata = {
  title: "GATE 2026 CS-2 Question Index | CS Compass",
  description:
    "Browse all 65 GATE 2026 CS-2 questions and open their detailed solutions.",
};

const pdfUrl =
  getPdfUrl("/assets/pyq/papers/Gate/PYQ%20Solution/2026_CS2_Solved_Analysis.pdf");

export default function Gate2026CS2QuestionIndexPage() {
  const questions = getGateQuestions();

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
     <LearningActivityTracker
  activity={{
    id: "gate-2026-cs2:index",
    type: "pyq-paper",
    title: "GATE 2026 CS-2 — Fully Solved Paper",
    href: "/exams/gate/pyq-analysis/gate-2026-cs2",
  }}
/>
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500">
        <Link href="/exams/gate" className="hover:text-sky-700">
          GATE
        </Link>
        <span className="mx-2">/</span>
        <span>Evidence</span>
        <span className="mx-2">/</span>
        <span className="text-slate-800">PYQ Analysis</span>
      </nav>

      <header className="mb-8 border-b border-slate-200 pb-7">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-700">
          CS Compass · PYQ Analysis
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          GATE 2026 CS-2 — Fully Solved Paper
        </h1>
        <p className="mt-3 max-w-3xl text-lg leading-8 text-slate-600">
          Select any question to read its original question, detailed solution,
          diagrams, and final answer.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={pdfUrl}
            download="2026_CS2_Solved_Analysis.pdf"
            className="inline-flex rounded-xl bg-[#071A3D] px-5 py-3 font-semibold text-white hover:bg-sky-800"
          >
            Download PDF ↓
          </a>
          <span className="inline-flex items-center text-sm text-slate-500">
            {questions.length} questions
          </span>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <GateQuestionSidebar questions={questions} />

        <section
          aria-labelledby="question-index-heading"
          className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7"
        >
          <h2
            id="question-index-heading"
            className="text-2xl font-extrabold text-slate-950"
          >
            Select a Question
          </h2>
          <p className="mt-2 mb-6 text-base leading-7 text-slate-600">
            Choose a number below. Your selected question opens on its own
            page, with navigation to the previous and next questions.
          </p>

          <div className="grid grid-cols-5 gap-3 sm:grid-cols-7 md:grid-cols-8 xl:grid-cols-10">
            {questions.map((question) => (
              <Link
                key={question.number}
                href={`/exams/gate/pyq-analysis/gate-2026-cs2/q${question.number}`}
                title={`Q${question.number}: ${question.title}`}
                className="flex aspect-square items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-lg font-bold text-slate-800 transition hover:border-sky-600 hover:bg-sky-50 hover:text-sky-900 focus:outline-none focus:ring-2 focus:ring-sky-600"
              >
                {question.number}
              </Link>
            ))}
          </div>

          {questions.length !== 65 && (
            <p className="mt-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
              Expected 65 questions, but the Markdown parser found{" "}
              {questions.length}. Check the source headings before publishing.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
