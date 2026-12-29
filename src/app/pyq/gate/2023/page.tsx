import { getPdfUrl } from "@/lib/pyq/pdf-url";
import Link from "next/link";

const papers = [
  {
    name: "GATE 2023 — CS",
    file: "2023_CS.pdf",
  },
];

export const metadata = {
  title: "GATE 2023 | PYQ Library | CS Compass",
  description: "GATE 2023 Computer Science previous year question paper.",
};

export default function Gate2023Page() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <nav className="mb-4 text-sm text-slate-500">
            <Link href="/pyq" className="hover:text-sky-600">
              PYQ Library
            </Link>
            <span className="mx-2">/</span>
            <Link href="/pyq/gate" className="hover:text-sky-600">
              GATE
            </Link>
            <span className="mx-2">/</span>
            <span className="text-slate-800">2023</span>
          </nav>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            GATE 2023
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Original GATE Computer Science question paper.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {papers.map((paper) => (
            <article
              key={paper.file}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h2 className="text-lg font-bold text-slate-900">
                {paper.name}
              </h2>

              <Link
                href={getPdfUrl(`/assets/pyq/papers/gate/${encodeURIComponent(
                  paper.file,
                )}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center rounded-full bg-[#071A3D] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-sky-600"
              >
                Open Paper →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}