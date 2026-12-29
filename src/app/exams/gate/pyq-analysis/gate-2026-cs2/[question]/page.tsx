import { getPdfUrl } from "@/lib/pyq/pdf-url";

import Link from "next/link";
import { notFound } from "next/navigation";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { getGateQuestion, getGateQuestions } from "@/lib/gate-solved-paper";
import { GateQuestionSidebar } from "@/components/exams/gate/gate-question-sidebar";
import { LearningActivityTracker } from "@/components/learning-activity/learning-activity-tracker";

const basePath = "/exams/gate/pyq-analysis/gate-2026-cs2";
const pdfUrl =
  getPdfUrl("/assets/pyq/papers/Gate/PYQ%20Solution/2026_CS2_Solved_Analysis.pdf");
const pageMapPath = path.join(
  process.cwd(),
  "src/content/pyq-analysis/gate-2026-cs2-page-map.json"
);

type PageRange = { start: number; end: number };
type PageMap = Record<string, PageRange>;

type Props = {
  params: Promise<{ question: string }>;
};

async function getPageMap(): Promise<PageMap> {
  const contents = await readFile(pageMapPath, "utf8");
  return JSON.parse(contents) as PageMap;
}

export function generateStaticParams() {
  return getGateQuestions().map((question) => ({
    question: `q${question.number}`,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { question: slug } = await params;
  const match = /^q(\d+)$/.exec(slug);

  if (!match) return { title: "Question Not Found | CS Compass" };

  const question = getGateQuestion(Number(match[1]));

  return {
    title: question
      ? `GATE 2026 CS-2 Q${question.number} — ${question.title} | CS Compass`
      : "Question Not Found | CS Compass",
  };
}

export default async function GateQuestionPage({ params }: Props) {
  const { question: slug } = await params;
  const match = /^q(\d+)$/.exec(slug);

  if (!match) notFound();

  const questionNumber = Number(match[1]);
  const questions = getGateQuestions();
  const question = questions.find((item) => item.number === questionNumber);

  if (!question) notFound();

  const pageMap = await getPageMap();
  const range = pageMap[String(questionNumber)];

  if (
    !range ||
    !Number.isInteger(range.start) ||
    !Number.isInteger(range.end) ||
    range.start < 1 ||
    range.end < range.start ||
    range.end > 227
  ) {
    notFound();
  }

  const previous = questions.find((item) => item.number === questionNumber - 1);
  const next = questions.find((item) => item.number === questionNumber + 1);
  const pdfPages = Array.from(
    { length: range.end - range.start + 1 },
    (_, index) => range.start + index
  );

  return (
    <main className="mx-auto min-h-screen w-full max-w-[1800px] px-4 py-6 sm:px-6 lg:px-10">
<LearningActivityTracker
  activity={{
    id: `gate-2026-cs2:q${question.number}`,
    type: "pyq-paper",
    title: `GATE 2026 CS-2 — Q${question.number}: ${question.title}`,
    href: `${basePath}/q${question.number}`,
  }}
/>
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500">
        <Link href="/exams/gate" className="hover:text-sky-700">GATE</Link>
        <span className="mx-2">/</span>
        <Link href={basePath} className="hover:text-sky-700">PYQ Analysis</Link>
        <span className="mx-2">/</span>
        <span className="text-slate-800">Q{question.number}</span>
      </nav>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[240px_minmax(0,1fr)] xl:gap-8">
        <aside className="min-w-0">
          <GateQuestionSidebar
            questions={questions}
            currentQuestion={question.number}
          />
        </aside>

        <div className="min-w-0">
          <header className="mb-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
            <p className="text-sm font-bold uppercase tracking-wider text-sky-800">
              GATE 2026 · CS-2 · Question {question.number} of {questions.length}
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Question {question.number}
            </h1>
            <p className="mt-2 text-lg leading-8 text-slate-600">
              {question.title}
            </p>
            <p className="mt-3 text-sm text-slate-500">
              Original solved-paper pages {range.start}–{range.end}
            </p>
            <a
              href={pdfUrl}
              download="2026_CS2_Solved_Analysis.pdf"
              className="mt-5 inline-block text-sm font-semibold text-sky-800 underline underline-offset-4 hover:text-sky-950"
            >
              Download the complete solved-paper PDF
            </a>
          </header>

          <section
            aria-label={`Original PDF pages for Question ${question.number}`}
            className="min-w-0 space-y-5"
          >
            {pdfPages.map((pageNumber) => {
              const pageLabel = String(pageNumber).padStart(3, "0");

              return (
                <figure
                  key={pageNumber}
                  className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
                >
                  <img
                    src={`/assets/pyq/analysis/gate-2026-cs2/pdf-pages/page-${pageLabel}.jpg`}
                    alt={`GATE 2026 CS-2 Question ${question.number}, original solved-paper PDF page ${pageNumber}`}
                    loading={pageNumber === range.start ? "eager" : "lazy"}
                    className="mx-auto block h-auto w-full"
                  />
                  <figcaption className="border-t border-slate-100 px-3 py-2 text-center text-xs text-slate-500">
                    Original PDF page {pageNumber} of 227
                  </figcaption>
                </figure>
              );
            })}
          </section>

          <nav
            aria-label="Previous and next questions"
            className="my-7 grid grid-cols-1 gap-3 sm:grid-cols-3"
          >
            {previous ? (
              <Link
                href={`${basePath}/q${previous.number}`}
                className="rounded-xl border border-slate-300 bg-white p-4 font-semibold text-slate-800 hover:border-sky-600 hover:bg-sky-50"
              >
                <span className="block text-sm text-slate-500">← Previous</span>
                <span>Q{previous.number}</span>
              </Link>
            ) : <div />}

            <Link
              href={basePath}
              className="rounded-xl border border-slate-300 bg-white p-4 text-center font-semibold text-slate-800 hover:bg-slate-50"
            >
              All Questions
            </Link>

            {next ? (
              <Link
                href={`${basePath}/q${next.number}`}
                className="rounded-xl border border-[#071A3D] bg-[#071A3D] p-4 text-right font-semibold text-white hover:bg-sky-900"
              >
                <span className="block text-sm text-slate-300">Next →</span>
                <span>Q{next.number}</span>
              </Link>
            ) : <div />}
          </nav>
        </div>
      </div>
    </main>
  );
}
