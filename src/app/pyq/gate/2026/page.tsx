import { getPdfUrl } from "@/lib/pyq/pdf-url";
import Link from "next/link";

const papers = [
  {
    name: "GATE 2026 — CS1",
    file: "2026_CS1.pdf",
  },
  {
    name: "GATE 2026 — CS2",
    file: "2026_CS2.pdf",
  },
];

export const metadata = {
  title: "GATE 2026 Computer Science PYQs | CS Compass",
  description:
    "Original GATE 2026 Computer Science and Information Technology question papers.",
};

export default function Gate2026Page() {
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
              href="/pyq/gate"
              className="transition hover:text-sky-600"
            >
              GATE
            </Link>
            <span className="mx-2">/</span>
            <span className="text-slate-700">2026</span>
          </nav>

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-600">
            GATE · COMPUTER SCIENCE &amp; INFORMATION TECHNOLOGY
          </p>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            GATE 2026
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
            Original GATE 2026 Computer Science and Information Technology
            question papers.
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

              <h2 className="mt-2 text-xl font-extrabold text-slate-900">
                {paper.name}
              </h2>

              <a
                href={getPdfUrl(`/assets/pyq/papers/gate/${encodeURIComponent(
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