import { getPdfUrl } from "@/lib/pyq/pdf-url";
import Link from "next/link";

const papers = [
  {
    date: "July 2016",
    label: "Paper II",
    file: "UGC NET CS — July 2016 paper II.pdf",
  },
  {
    date: "July 2016",
    label: "Paper III",
    file: "UGC NET CS — July 2016 paper III.pdf",
  },
  {
    date: "August 2016",
    label: "Paper II",
    file: "UGC NET CS — August 2016 paper II.pdf",
  },
  {
    date: "August 2016",
    label: "Paper III",
    file: "UGC NET CS — August 2016 paper III.pdf",
  },
  {
    date: "January 2017",
    label: "Paper II",
    file: "UGC NET CS — January 2017 paper II.pdf",
  },
  {
    date: "January 2017",
    label: "Paper III",
    file: "UGC NET CS — January 2017 paper III.pdf",
  },
  {
    date: "November 2017",
    label: "Paper II",
    file: "UGC NET CS — November 2017 paper II.pdf",
  },
  {
    date: "November 2017",
    label: "Paper III",
    file: "UGC NET CS — November 2017 paper III.pdf",
  },
  {
    date: "July 2018",
    label: "Computer Science",
    file: "UGC_Comp_July2018.pdf",
  },
  {
    date: "December 2018",
    label: "Computer Science",
    file: "UGC_Comp_Dec2018.pdf",
  },
  {
    date: "June 2019",
    label: "Computer Science",
    file: "UGC_Comp_June2019.pdf",
  },
  {
    date: "December 2019",
    label: "Computer Science",
    file: "UGC_Comp_Dec2019.pdf",
  },
  {
    date: "November 2020",
    label: "Computer Science",
    file: "UGC_Comp_Nov2020.pdf",
  },
  {
    date: "November 2021",
    label: "Computer Science",
    file: "UGC_Comp_Nov2021.pdf",
  },
  {
    date: "September 2022",
    label: "Computer Science",
    file: "UGC_Comp_Sep2022.pdf",
  },
  {
    date: "December 2022",
    label: "Computer Science",
    file: "UGC_Comp_Dec2022.pdf",
  },
  {
    date: "December 2022",
    label: "Computer Science · Shift II",
    file: "UGC_Comp_Dec2022_ShiftII.pdf",
  },
  {
    date: "June 2023",
    label: "Computer Science",
    file: "UGC_Comp_June2023.pdf",
  },
  {
    date: "December 2023",
    label: "Computer Science",
    file: "UGC_Comp_Dec2023.pdf",
  },
  {
    date: "June 2024",
    label: "Computer Science · Cancelled",
    file: "UGC_Comp_June2024_Cancelled.pdf",
  },
  {
    date: "June 2024",
    label: "Computer Science · Re-Exam",
    file: "UGC_Comp_June2024_ReExam.pdf",
  },
  {
    date: "December 2024",
    label: "Computer Science",
    file: "UGC_Comp_Dec2024.pdf",
  },
  {
    date: "June 2025",
    label: "Computer Science",
    file: "UGC_Comp_June2025.pdf",
  },
];

export const metadata = {
  title: "UGC NET Paper II | CS Compass",
  description:
    "Explore original UGC NET Computer Science and Applications Paper II question papers.",
};

export default function UGCNetPaperIIPage() {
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
            <span className="text-slate-700">Paper II</span>
          </nav>

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-600">
            UGC NET · PAPER II
          </p>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Computer Science &amp; Applications
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
            Explore original UGC NET Computer Science and Applications
            question papers from the available examination cycles.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10 sm:px-8 lg:px-10">
        <div className="mb-8">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Original Question Papers
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Historical Paper II and Paper III files are preserved with their
            original filenames as part of the Paper II collection.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
                {paper.label}
              </p>

              <a
                href={getPdfUrl(`/assets/pyq/papers/ugc-net/paper-ii/${encodeURIComponent(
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