
"use client";

import Link from "next/link";
import { useState } from "react";

type QuestionItem = {
  number: number;
  title: string;
};

type Props = {
  questions: QuestionItem[];
  currentQuestion?: number;
};

export function GateQuestionSidebar({
  questions,
  currentQuestion,
}: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const questionHref = (number: number) =>
    `/exams/gate/pyq-analysis/gate-2026-cs2/q${number}`;

  return (
    <>
      <button
        type="button"
        onClick={() => setMobileOpen((open) => !open)}
        className="mb-4 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-left font-semibold text-slate-900 lg:hidden"
        aria-expanded={mobileOpen}
      >
        {mobileOpen ? "Hide question index" : "☰ Question index (Q1–Q65)"}
      </button>

      <aside
        className={[
          "rounded-2xl border border-slate-200 bg-white p-4",
          "lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto",
          mobileOpen ? "block" : "hidden lg:block",
        ].join(" ")}
      >
        <div className="mb-4">
          <h2 className="text-lg font-extrabold text-slate-950">
            Question Index
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {questions.length} questions
          </p>
        </div>

        <nav aria-label="GATE question navigation">
          <div className="grid grid-cols-5 gap-2 sm:grid-cols-8 lg:grid-cols-4">
            {questions.map((question) => {
              const active = question.number === currentQuestion;

              return (
                <Link
                  key={question.number}
                  href={questionHref(question.number)}
                  title={`Q${question.number}: ${question.title}`}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={[
                    "flex min-h-10 items-center justify-center rounded-lg",
                    "border text-sm font-bold transition-colors",
                    active
                      ? "border-[#071A3D] bg-[#071A3D] text-white"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-500 hover:bg-sky-50",
                  ].join(" ")}
                >
                  {question.number}
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="mt-5 border-t border-slate-200 pt-4">
          <Link
            href="/exams/gate/pyq-analysis/gate-2026-cs2"
            className="text-sm font-semibold text-sky-800 hover:underline"
          >
            View all questions
          </Link>
        </div>
      </aside>
    </>
  );
}
