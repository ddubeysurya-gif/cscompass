import { getPdfUrl } from "@/lib/pyq/pdf-url";
import Link from "next/link";

const papers = [
  {
    date: "1 March 2023",
    shift: "Morning Shift",
    file: "1st-Mar-2023-Morning.pdf",
  },
  {
    date: "1 March 2023",
    shift: "Evening Shift",
    file: "1st-Mar-2023-Evening.pdf",
  },
  {
    date: "2 March 2023",
    shift: "Morning Shift",
    file: "2nd-Mar-2023-Morning.pdf",
  },
  {
    date: "2 March 2023",
    shift: "Evening Shift",
    file: "2nd-Mar-2023-Evening.pdf",
  },
  {
    date: "3 March 2023",
    shift: "Morning Shift",
    file: "3rd-Mar-2023-Morning.pdf",
  },
  {
    date: "3 March 2023",
    shift: "Evening Shift",
    file: "3rd-Mar-2023-Evening.pdf",
  },
  {
    date: "4 March 2023",
    shift: "Morning Shift",
    file: "4th-Mar-2023-Morning.pdf",
  },
  {
    date: "4 March 2023",
    shift: "Evening Shift",
    file: "4th-Mar-2023-Evening.pdf",
  },
  {
    date: "5 March 2023",
    shift: "Morning Shift",
    file: "5th-Mar-2023-Morning.pdf",
  },
  {
    date: "5 March 2023",
    shift: "Evening Shift",
    file: "5th-Mar-2023-Evening.pdf",
  },
  {
    date: "6 March 2023",
    shift: "Morning Shift",
    file: "6th-Mar-2023-Morning.pdf",
  },
  {
    date: "6 March 2023",
    shift: "Evening Shift",
    file: "6th-Mar-2023-Evening.pdf",
  },
  {
    date: "11 March 2023",
    shift: "Morning Shift",
    file: "11th-Mar-2023-Morning.pdf",
  },
  {
    date: "11 March 2023",
    shift: "Evening Shift",
    file: "11th-Mar-2023-Evening.pdf",
  },
  {
    date: "12 March 2023",
    shift: "Evening Shift",
    file: "12th-Mar-2023-Evening.pdf",
  },
  {
    date: "13 March 2023",
    shift: "Morning Shift",
    file: "13th-Mar-2023-Morning.pdf",
  },
  {
    date: "13 March 2023",
    shift: "Evening Shift",
    file: "13th-Mar-2023-Evening.pdf",
  },
  {
    date: "14 March 2023",
    shift: "Morning Shift",
    file: "14th-Mar-2023-Morning.pdf",
  },
  {
    date: "14 March 2023",
    shift: "Evening Shift",
    file: "14th-Mar-2023-Evening.pdf",
  },
  {
    date: "15 March 2023",
    shift: "Morning Shift",
    file: "15th-Mar-2023-Morning.pdf",
  },
  {
    date: "16 March 2023",
    shift: "Morning Shift",
    file: "16th-Mar-2023-Morning.pdf",
  },
  {
    date: "21 March 2023",
    shift: "Morning Shift",
    file: "21st-Mar-2023-Morning.pdf",
  },
  {
    date: "21 March 2023",
    shift: "Evening Shift",
    file: "21st-Mar-2023-Evening.pdf",
  },
  {
    date: "22 March 2023",
    shift: "Morning Shift",
    file: "22nd-Mar-2023-Morning.pdf",
  },
  {
    date: "22 March 2023",
    shift: "Evening Shift",
    file: "22nd-Mar-2023-Evening.pdf",
  },
  {
    date: "23 March 2023",
    shift: "Morning Shift",
    file: "23rd-Mar-2023-Morning.pdf",
  },
  {
    date: "23 March 2023",
    shift: "Evening Shift",
    file: "23rd-Mar-2023-Evening.pdf",
  },
  {
    date: "24 March 2023",
    shift: "Morning Shift",
    file: "24th-Mar-2023-Morning.pdf",
  },
  {
    date: "24 March 2023",
    shift: "Evening Shift",
    file: "24th-Mar-2023-Evening.pdf",
  },
  {
    date: "28 March 2023",
    shift: "Morning Shift",
    file: "28th-Mar-2023-Morning.pdf",
  },
  {
    date: "28 March 2023",
    shift: "Evening Shift",
    file: "28th-Mar-2023-Evening.pdf",
  },
];

export const metadata = {
  title: "UGC NET Paper I Dec 2022 PYQs | CS Compass",
  description:
    "Original UGC NET Paper I question papers from the December 2022 examination cycle.",
};

export default function UGCNetPaperIDec2022Page() {
  return (
    <main className="min-h-screen bg-white">
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-10 sm:px-8 lg:px-10">
          <nav className="mb-8 text-sm text-slate-500">
            <Link href="/pyq" className="transition hover:text-sky-600">
              PYQ Library
            </Link>
            <span className="mx-2">/</span>
            <Link
              href="/pyq/ugc-net"
              className="transition hover:text-sky-600"
            >
              UGC NET
            </Link>
            <span className="mx-2">/</span>
            <Link
              href="/pyq/ugc-net/paper-i"
              className="transition hover:text-sky-600"
            >
              Paper I
            </Link>
            <span className="mx-2">/</span>
            <span className="text-slate-700">Dec 2022</span>
          </nav>

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-600">
            UGC NET · PAPER I
          </p>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Dec 2022
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
            Original UGC NET Paper I question papers from the December 2022
            examination cycle.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10 sm:px-8 lg:px-10">
        <div className="grid gap-5 sm:grid-cols-2">
          {papers.map((paper) => (
            <article
              key={paper.file}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-600">
                Original Question Paper
              </p>

              <h2 className="mt-2 text-lg font-extrabold text-slate-900">
                {paper.date}
              </h2>

              <p className="mt-1 text-sm font-medium text-slate-500">
                {paper.shift}
              </p>

              <a
                href={getPdfUrl(`/assets/pyq/papers/ugc-net/paper-i/Dec%202022/${encodeURIComponent(
                  paper.file
                )}`)}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center rounded-full bg-[#071A3D] px-4 py-2 text-xs font-extrabold text-white transition hover:bg-sky-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
              >
                Open Original Paper
                <span className="ml-2">→</span>
              </a>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}