import { getPdfUrl } from "@/lib/pyq/pdf-url";
import Link from "next/link";

const papers = [
  {
    date: "25 June 2025",
    shift: "Morning Shift",
    file: "25-June-2025-Morning-Shift-Paper-1-Question-Paper.pdf",
  },
  {
    date: "25 June 2025",
    shift: "Evening Shift",
    file: "25-June-2025-Evening-Shift-Paper-1-Question-Paper.pdf",
  },
  {
    date: "26 June 2025",
    shift: "Morning Shift",
    file: "26-June-2025-Morning-Shift-Paper-1-Question-Paper.pdf",
  },
  {
    date: "26 June 2025",
    shift: "Evening Shift",
    file: "26-June-2025-Evening-Shift-Paper-1-Question-Paper.pdf",
  },
  {
    date: "27 June 2025",
    shift: "Morning Shift",
    file: "27-June-2025-Morning-Shift-Paper-1-Question-Paper.pdf",
  },
  {
    date: "27 June 2025",
    shift: "Evening Shift",
    file: "27-June-2025-Evening-Shift-Paper-1-Question-Paper.pdf",
  },
  {
    date: "28 June 2025",
    shift: "Morning Shift",
    file: "28-June-2025-Morning-Shift-Paper-1-Question-Paper.pdf",
  },
  {
    date: "28 June 2025",
    shift: "Evening Shift",
    file: "28-June-2025-Evening-Shift-Paper-1-Question-Paper.pdf",
  },
  {
    date: "29 June 2025",
    shift: "Morning Shift",
    file: "29-June-2025-Morning-Shift-Paper-1-Question-Paper.pdf",
  },
  {
    date: "29 June 2025",
    shift: "Evening Shift",
    file: "29-June-2025-Evening-Shift-Paper-1-Question-Paper.pdf",
  },
];

export const metadata = {
  title: "UGC NET Paper I 2025 PYQs | CS Compass",
  description:
    "Original UGC NET Paper I question papers from the 2025 examination cycle.",
};

export default function UGCNetPaperI2025Page() {
  return (
    <main className="min-h-screen bg-white">
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-10 sm:px-8 lg:px-10">
          <nav className="mb-8 text-sm text-slate-500">
            <Link
              href="/pyq"
              className="transition hover:text-sky-600"
            >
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
            <span className="text-slate-700">2025</span>
          </nav>

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-600">
            UGC NET · PAPER I
          </p>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            2025
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
            Original UGC NET Paper I question papers from this examination
            cycle.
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
                href={getPdfUrl(`/assets/pyq/papers/ugc-net/paper-i/2025/${encodeURIComponent(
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