import Link from "next/link";

export function RelatedResources() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-600">
            Related Resources
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            Continue exploring CS Compass.
          </h2>

          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
            UGC NET is part of the wider Computer Science competitive
            examination ecosystem. Explore the broader examination layer or
            return to the CS Compass home page.
          </p>

          <div className="mt-7 flex flex-wrap gap-4">
            <Link
              href="/exams"
              className="rounded-xl bg-sky-600 px-5 py-3 font-semibold text-white transition hover:bg-sky-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
            >
              Explore Competitive Exams
            </Link>

            <Link
              href="/"
              className="rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
            >
              Back to CS Compass
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}