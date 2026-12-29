import { getPdfUrl } from "@/lib/pyq/pdf-url";
import Link from "next/link";

const papers = [
  {
    date: "9 July 2022",
    shift: "Morning Shift",
    file: "09th-July-2022-Morning.pdf",
  },
  {
    date: "9 July 2022",
    shift: "Evening Shift",
    file: "09th-July-2022-Evening.pdf",
  },
  {
    date: "11 July 2022",
    shift: "Morning Shift",
    file: "11th-July-2022-Morning.pdf",
  },
  {
    date: "11 July 2022",
    shift: "Evening Shift",
    file: "11th-July-2022-Evening.pdf",
  },
  {
    date: "12 July 2022",
    shift: "Morning Shift",
    file: "12th-July-2022-Morning.pdf",
  },
  {
    date: "12 July 2022",
    shift: "Evening Shift",
    file: "12th-July-2022-Evening.pdf",
  },
  {
    date: "1 October 2022",
    shift: "Morning Shift",
    file: "01st-Oct-2022-Morning.pdf",
  },
  {
    date: "1 October 2022",
    shift: "Evening Shift",
    file: "01st-Oct-2022-Evening.pdf",
  },
  {
    date: "8 October 2022",
    shift: "Morning Shift",
    file: "08th-Oct-2022-Morning.pdf",
  },
  {
    date: "8 October 2022",
    shift: "Evening Shift",
    file: "08th-Oct-2022-Evening.pdf",
  },
  {
    date: "10 October 2022",
    shift: "Morning Shift",
    file: "10th-Oct-2022-Morning.pdf",
  },
  {
    date: "10 October 2022",
    shift: "Evening Shift",
    file: "10th-Oct-2022-Evening.pdf",
  },
  {
    date: "11 October 2022",
    shift: "Morning Shift",
    file: "11th-Oct-2022-Morning.pdf",
  },
  {
    date: "11 October 2022",
    shift: "Evening Shift",
    file: "11th-Oct-2022-Evening.pdf",
  },
  {
    date: "12 October 2022",
    shift: "Morning Shift",
    file: "12th-Oct-2022-Morning.pdf",
  },
  {
    date: "12 October 2022",
    shift: "Evening Shift",
    file: "12th-Oct-2022-Evening.pdf",
  },
  {
    date: "13 October 2022",
    shift: "Morning Shift",
    file: "13th-Oct-2022-Morning.pdf",
  },
  {
    date: "13 October 2022",
    shift: "Evening Shift",
    file: "13th-Oct-2022-Evening.pdf",
  },
  {
    date: "14 October 2022",
    shift: "Morning Shift",
    file: "14th-Oct-2022-Morning.pdf",
  },
  {
    date: "14 October 2022",
    shift: "Evening Shift",
    file: "14th-Oct-2022-Evening.pdf",
  },
  {
    date: "20 October 2022",
    shift: "Morning Shift",
    file: "20th-Oct-2022-Morning.pdf",
  },
  {
    date: "20 October 2022",
    shift: "Evening Shift",
    file: "20th-Oct-2022-Evening.pdf",
  },
  {
    date: "21 October 2022",
    shift: "Morning Shift",
    file: "21st-Oct-2022-Morning.pdf",
  },
  {
    date: "21 October 2022",
    shift: "Evening Shift",
    file: "21st-Oct-2022-Evening.pdf",
  },
  {
    date: "22 October 2022",
    shift: "Morning Shift",
    file: "22nd-Oct-2022-Morning.pdf",
  },
  {
    date: "22 October 2022",
    shift: "Evening Shift",
    file: "22nd-Oct-2022-Evening.pdf",
  },
  {
    date: "23 October 2022",
    shift: "Morning Shift",
    file: "23rd-Oct-2022-Morning.pdf",
  },
  {
    date: "23 October 2022",
    shift: "Evening Shift",
    file: "23rd-Oct-2022-Evening.pdf",
  },
  {
    date: "29 October 2022",
    shift: "Morning Shift",
    file: "29th-Oct-2022-Morning.pdf",
  },
  {
    date: "29 October 2022",
    shift: "Evening Shift",
    file: "29th-Oct-2022-Evening.pdf",
  },
];

export const metadata = {
  title: "UGC NET Paper I Dec 2021 & June 2022 PYQs | CS Compass",
  description:
    "Original UGC NET Paper I question papers from the December 2021 and June 2022 combined examination cycle.",
};

export default function UGCNetPaperIDec2021June2022Page() {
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
            <span className="text-slate-700">
              Dec 2021 &amp; June 2022
            </span>
          </nav>

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-600">
            UGC NET · PAPER I
          </p>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Dec 2021 &amp; June 2022
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
            Original UGC NET Paper I question papers from the December 2021
            and June 2022 combined examination cycle.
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
                href={getPdfUrl(`/assets/pyq/papers/ugc-net/paper-i/Dec%202021%20and%20June%202022%20Question%20Papers%20(Combined%20Cycle)%20-%20Paper%201/${encodeURIComponent(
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