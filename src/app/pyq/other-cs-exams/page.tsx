import Link from "next/link";

export const metadata = {
  title: "Other CS Exams PYQ | PYQ Library | CS Compass",
  description:
    "Computer Science previous year question papers from other examinations on CS Compass.",
};

export default function OtherCsExamsPyqPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <nav className="mb-5 text-sm text-slate-500">
            <Link href="/pyq" className="hover:text-sky-600">
              PYQ Library
            </Link>
            <span className="mx-2">/</span>
            <span className="text-slate-800">Other CS Exams</span>
          </nav>

          <p className="text-sm font-bold uppercase tracking-[0.18em] text-sky-600">
            Previous Year Questions
          </p>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Other Computer Science Exams
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Additional Computer Science examination papers will be organized
            here as the CS Compass PYQ Library expands.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-50 text-3xl">
            📄
          </div>

          <p className="mt-6 text-sm font-extrabold uppercase tracking-[0.16em] text-sky-600">
            In Development
          </p>

          <h2 className="mt-3 text-2xl font-extrabold text-slate-900">
            More Computer Science exams are coming soon
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-600">
            This section will expand with verified original question papers
            from additional Computer Science examinations. No unverified or
            reconstructed papers will be presented as original PYQs.
          </p>

          <Link
            href="/pyq"
            className="mt-8 inline-flex items-center rounded-full bg-[#071A3D] px-6 py-3 text-sm font-extrabold text-white transition hover:bg-sky-600"
          >
            ← Back to PYQ Library
          </Link>
        </div>
      </section>
    </main>
  );
}