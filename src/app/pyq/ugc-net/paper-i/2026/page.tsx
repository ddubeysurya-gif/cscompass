import { getPdfUrl } from "@/lib/pyq/pdf-url";
import Link from "next/link";

export const metadata = {
  title: "UGC NET Paper I 2026 PYQs | CS Compass",
  description:
    "Explore original UGC NET Paper I question papers from the 2026 examination cycle.",
};

const papers = [
  {
    id: "31-dec-2025-morning",
    date: "31 December 2025",
    shift: "Morning Shift",
    file: "31-Dec-2025-Morning-Question-Paper.pdf",
  },
  {
    id: "02-jan-2026-morning",
    date: "2 January 2026",
    shift: "Morning Shift",
    file: "02-Jan-2026-Morning-Question-Paper.pdf",
  },
  {
    id: "02-jan-2026-evening",
    date: "2 January 2026",
    shift: "Evening Shift",
    file: "02-Jan-2026-Eevening-Question-Paper.pdf",
  },
  {
    id: "03-jan-2026-morning",
    date: "3 January 2026",
    shift: "Morning Shift",
    file: "03-Jan-2026-Morning-Question-Paper.pdf",
  },
  {
    id: "03-jan-2026-evening",
    date: "3 January 2026",
    shift: "Evening Shift",
    file: "03-Jan-2026-Eevening-Question-Paper.pdf",
  },
  {
    id: "05-jan-2026-morning",
    date: "5 January 2026",
    shift: "Morning Shift",
    file: "05-Jan-2026-Morning-Question-Paper.pdf",
  },
  {
    id: "05-jan-2026-evening",
    date: "5 January 2026",
    shift: "Evening Shift",
    file: "05-Jan-2026-Eevening-Question-Paper.pdf",
  },
  {
    id: "06-jan-2026-morning",
    date: "6 January 2026",
    shift: "Morning Shift",
    file: "06Jan-2026-Morning-Question-Paper.pdf",
  },
  {
    id: "06-jan-2026-evening",
    date: "6 January 2026",
    shift: "Evening Shift",
    file: "06-Jan-2026-Eevening-Question-Paper.pdf",
  },
  {
    id: "07-jan-2026-morning",
    date: "7 January 2026",
    shift: "Morning Shift",
    file: "07-Jan-2026-Morning-Question-Paper.pdf",
  },
  {
    id: "07-jan-2026-evening",
    date: "7 January 2026",
    shift: "Evening Shift",
    file: "07-Jan-2026-Eevening-Question-Paper.pdf",
  },
];

export default function UGCNetPaperI2026Page() {
  return (
    <main>
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-6 sm:px-8 lg:px-10">
          <nav
            aria-label="Breadcrumb"
            className="text-sm font-semibold text-slate-500"
          >
            <Link href="/pyq" className="hover:text-sky-600">
              PYQ Library
            </Link>

            <span className="mx-2 text-slate-400">/</span>

            <Link href="/pyq/ugc-net" className="hover:text-sky-600">
              UGC NET
            </Link>

            <span className="mx-2 text-slate-400">/</span>

            <Link
              href="/pyq/ugc-net/paper-i"
              className="hover:text-sky-600"
            >
              Paper I
            </Link>

            <span className="mx-2 text-slate-400">/</span>

            <span className="text-slate-900">2026</span>
          </nav>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-sky-600">
              UGC NET · Paper I
            </p>

            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              2026
            </h1>

            <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
              Original UGC NET Paper I question papers from this examination
              cycle.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {papers.map((paper) => (
              <article
                key={paper.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-7"
              >
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-sky-600">
                  Original Question Paper
                </p>

                <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900">
                  {paper.date}
                </h2>

                <p className="mt-2 text-base font-semibold text-slate-600">
                  {paper.shift}
                </p>

                <a
                  href={getPdfUrl(`/assets/pyq/papers/ugc-net/paper-i/2026/${encodeURIComponent(
                    paper.file,
                  )}`)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex items-center rounded-full bg-[#071A3D] px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-sky-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
                >
                  Open Original Paper
                  <span className="ml-2">→</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}