import Link from "next/link";

export function UGCNetHero() {
  return (
    <section className="border-b border-slate-200 bg-slate-50 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <nav
          aria-label="Breadcrumb"
          className="text-sm text-slate-500"
        >
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link
                href="/"
                className="hover:text-sky-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href="/exams"
                className="hover:text-sky-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
              >
                Competitive Exams
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-medium text-slate-700">
              UGC NET
            </li>
          </ol>
        </nav>

        <div className="mt-10 max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-600">
            UGC NET — Computer Science &amp; Applications
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Your UGC NET Computer Science Journey
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Follow a structured journey from understanding the examination
            through evidence, preparation, Computer Science knowledge,
            examination context and practice.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="#journey"
              className="inline-flex rounded-xl bg-sky-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-sky-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
            >
              Explore the Journey
            </Link>

            <Link
              href="/exams"
              className="inline-flex rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
            >
              Back to Competitive Exams
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}