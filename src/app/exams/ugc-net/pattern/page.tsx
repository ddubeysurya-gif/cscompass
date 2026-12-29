import Link from "next/link";

import { StageLayout } from "@/components/exams/ugc-net/stage-layout";
import { ugcNetStages } from "@/components/exams/ugc-net/journey-data";

export const metadata = {
  title: "UGC NET Examination Pattern | CS Compass",
  description:
    "Understand the UGC NET computer-based examination structure, papers, questions, marks, duration and marking scheme using the December 2026 NTA Information Bulletin.",
};

const stage = ugcNetStages.find((item) => item.id === "pattern");
const previousStage = ugcNetStages.find((item) => item.id === "about");
const nextStage = ugcNetStages.find((item) => item.id === "syllabus");

const bulletinUrl =
  "https://cdnbbsr.s3waas.gov.in/s301eee509ee2f68dc6014898c309e86bf/uploads/2026/10/20261016860019603.pdf";
const officialPortal = "https://ugcnet.nta.nic.in/information-bulletin/";

export default function UGCNetPatternPage() {
  if (!stage) return null;

  return (
    <StageLayout stage={stage} previousStage={previousStage} nextStage={nextStage}>
      <section aria-labelledby="pattern-at-a-glance" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-sky-600">Official examination structure</p>
        <h2 id="pattern-at-a-glance" className="mt-3 text-2xl font-bold text-slate-900">UGC-NET December 2026 at a glance</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
          The details on this page are transcribed from the NTA Information Bulletin for UGC-NET December 2026, updated 16 October 2026. Always check the bulletin applicable to your examination cycle for later amendments.
        </p>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Mode", "Computer Based Test (CBT)"],
            ["Papers", "Two — Part I and Part II"],
            ["Total questions", "150 compulsory MCQs"],
            ["Maximum marks", "300 marks"],
            ["Duration", "180 minutes (3 hours)"],
            ["Break", "No break between the two parts"],
            ["Marks per question", "2 marks"],
            ["Negative marking", "No negative marking"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl bg-slate-50 p-4">
              <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</dt>
              <dd className="mt-2 text-base font-bold text-slate-900">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="paper-structure" className="space-y-5">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-sky-600">Paper / section structure</p>
          <h2 id="paper-structure" className="mt-2 text-2xl font-bold text-slate-900">Two parts in one continuous examination</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">Both parts contain objective-type multiple-choice questions. The bulletin specifies no break between Part I and Part II, and all questions are compulsory.</p>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-600">
              <tr><th className="px-5 py-4">Part</th><th className="px-5 py-4">Questions</th><th className="px-5 py-4">Marks</th><th className="px-5 py-4">What it assesses</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              <tr><th scope="row" className="px-5 py-4 font-bold text-slate-900">Part I</th><td className="px-5 py-4">50</td><td className="px-5 py-4">100</td><td className="px-5 py-4 text-slate-600">Teaching/research aptitude, reasoning ability, reading comprehension, divergent thinking and general awareness.</td></tr>
              <tr><th scope="row" className="px-5 py-4 font-bold text-slate-900">Part II</th><td className="px-5 py-4">100</td><td className="px-5 py-4">200</td><td className="px-5 py-4 text-slate-600">Domain knowledge in the subject selected by the candidate.</td></tr>
              <tr className="bg-slate-50"><th scope="row" className="px-5 py-4 font-bold text-slate-900">Total</th><td className="px-5 py-4 font-bold">150</td><td className="px-5 py-4 font-bold">300</td><td className="px-5 py-4 text-slate-600">One continuous 180-minute examination.</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="marking-scheme" className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-sky-600">Scoring rules</p>
        <h2 id="marking-scheme" className="mt-2 text-2xl font-bold text-slate-900">Marking scheme</h2>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-sm leading-6 text-slate-700">
          <li>Each question carries 2 marks.</li>
          <li>A correct response receives 2 marks.</li>
          <li>No marks are deducted for an incorrect response.</li>
          <li>The bulletin states that questions attempted are evaluated irrespective of whether the response is correct or incorrect.</li>
        </ul>
        <p className="mt-4 text-sm leading-6 text-slate-600">Do not assume that unanswered questions receive marks; use the official marking instructions and the current bulletin.</p>
      </section>

      <section aria-labelledby="mode-medium" className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 id="mode-medium" className="text-2xl font-bold text-slate-900">Mode and question-paper medium</h2>
        <div className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
          <p><strong>Mode:</strong> Computer Based Test (CBT) only.</p>
          <p><strong>Medium:</strong> English and Hindi, except language papers. Candidates select the medium while completing the online application. For ambiguity in translation or construction, the English version is treated as final, as stated in the bulletin.</p>
        </div>
      </section>

      <section aria-labelledby="version-control" className="rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:p-8">
        <h2 id="version-control" className="text-xl font-bold text-slate-900">Version and update notice</h2>
        <p className="mt-3 text-sm leading-6 text-slate-700">This page reflects the NTA UGC-NET December 2026 Information Bulletin updated on 16 October 2026. Examination-cycle details can change through corrigenda or later bulletins. Before applying or appearing, verify the latest official notice for your cycle.</p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <a href={bulletinUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2">Read December 2026 Information Bulletin ↗</a>
          <a href={officialPortal} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2">Check latest NTA bulletins ↗</a>
        </div>
      </section>

      <section aria-labelledby="next-learning" className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
        <h2 id="next-learning" className="text-xl font-bold text-slate-900">Continue the UGC NET journey</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">The next stage explains the official subject coverage. Pattern describes how the examination is structured; Syllabus describes what the subject covers.</p>
        <Link href="/exams/ugc-net" className="mt-4 inline-flex rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2">Return to UGC NET journey</Link>
      </section>
    </StageLayout>
  );
}
