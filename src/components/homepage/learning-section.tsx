import Link from "next/link";

export function LearningSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="rounded-3xl border border-slate-200 bg-white px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-sky-700">
              Keep Exploring
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Continue Your Learning Journey
            </h2>

            <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
              Explore structured Computer Science notes and browse subjects
              to find the concepts you want to study next.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <Link
              href="/subjects"
              className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
            >
              <span className="text-sm font-bold uppercase tracking-wide text-sky-700">
                Study
              </span>

              <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-900">
                Explore Subjects
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                Browse the Computer Science subject directory and choose
                a topic to study.
              </p>

              <span className="mt-5 inline-block text-sm font-bold text-sky-700 transition group-hover:text-sky-500">
                Browse Subjects →
              </span>
            </Link>

            <Link
              href="/subjects/database-management-systems/chapter-7-relational-database-design/master-notes/normalization"
              className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
            >
              <span className="text-sm font-bold uppercase tracking-wide text-sky-700">
                Featured Resource
              </span>

              <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-900">
                Normalization Master Note
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                Explore relational database design and normalization
                through a structured learning resource.
              </p>

              <span className="mt-5 inline-block text-sm font-bold text-sky-700 transition group-hover:text-sky-500">
                Read Master Note →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}