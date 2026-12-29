import { getPdfUrl } from "@/lib/pyq/pdf-url";
import Link from "next/link";

const papers = [
  {
    date: "24 September 2020",
    shift: "Morning Shift",
    file: "24-09-20-Mor_merged.pdf",
  },
  {
    date: "24 September 2020",
    shift: "Evening Shift",
    file: "24-09-20-Eve_merged.pdf",
  },
  {
    date: "25 September 2020",
    shift: "Morning Shift",
    file: "25-09-20-Mor_merged.pdf",
  },
  {
    date: "25 September 2020",
    shift: "Evening Shift",
    file: "25-09-20-Eve_merged.pdf",
  },
  {
    date: "29 September 2020",
    shift: "Morning Shift",
    file: "29-09-20-Mor_merged.pdf",
  },
  {
    date: "29 September 2020",
    shift: "Evening Shift",
    file: "29-09-20-Eve_merged.pdf",
  },
  {
    date: "30 September 2020",
    shift: "Morning Shift",
    file: "30-09-20-Mor_merged.pdf",
  },
  {
    date: "30 September 2020",
    shift: "Evening Shift",
    file: "30-09-20-Eve_merged.pdf",
  },
  {
    date: "1 October 2020",
    shift: "Morning Shift",
    file: "01-10-20-Mor_merged.pdf",
  },
  {
    date: "1 October 2020",
    shift: "Evening Shift",
    file: "01-10-20-Eve_merged.pdf",
  },
  {
    date: "9 October 2020",
    shift: "Morning Shift",
    file: "09-10-20-Mor_merged.pdf",
  },
  {
    date: "17 October 2020",
    shift: "Morning Shift",
    file: "17-10-20-Mor_merged.pdf",
  },
  {
    date: "17 October 2020",
    shift: "Evening Shift",
    file: "17-10-20-Eve_merged.pdf",
  },
  {
    date: "4 November 2020",
    shift: "Morning Shift",
    file: "04-11-20-Mor_merged.pdf",
  },
  {
    date: "4 November 2020",
    shift: "Evening Shift",
    file: "04-11-20-Eve_merged.pdf",
  },
  {
    date: "5 November 2020",
    shift: "Morning Shift",
    file: "05-11-20-Mor_merged.pdf",
  },
  {
    date: "5 November 2020",
    shift: "Evening Shift",
    file: "05-11-20-Eve_merged.pdf",
  },
  {
    date: "11 November 2020",
    shift: "Morning Shift",
    file: "11-11-20-Mor_merged.pdf",
  },
  {
    date: "11 November 2020",
    shift: "Evening Shift",
    file: "11-11-20-Eve_merged.pdf",
  },
  {
    date: "12 November 2020",
    shift: "Morning Shift",
    file: "12-11-20-Mor_merged.pdf",
  },
  {
    date: "12 November 2020",
    shift: "Evening Shift",
    file: "12-11-20-Eve_merged.pdf",
  },
  {
    date: "13 November 2020",
    shift: "Morning Shift",
    file: "13-11-20-Mor_merged.pdf",
  },
  {
    date: "13 November 2020",
    shift: "Evening Shift",
    file: "13-11-20-Eve_merged.pdf",
  },
];

export const metadata = {
  title: "UGC NET Paper I June 2020 PYQs | CS Compass",
  description:
    "Original UGC NET Paper I question papers from the June 2020 examination cycle.",
};

export default function UGCNetPaperIJune2020Page() {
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
            <span className="text-slate-700">June 2020</span>
          </nav>

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-600">
            UGC NET · PAPER I
          </p>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            June 2020
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
            Original UGC NET Paper I question papers from the June 2020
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
                href={getPdfUrl(`/assets/pyq/papers/ugc-net/paper-i/June%202020/${encodeURIComponent(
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