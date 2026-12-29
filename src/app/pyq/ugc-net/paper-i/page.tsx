import Link from "next/link";

export const metadata = {
  title: "UGC NET Paper I PYQs | CS Compass",
  description:
    "Explore original UGC NET Paper I previous year question papers by examination cycle.",
};

const paperICycles = [
  {
    id: "2026",
    title: "2026",
    count: 11,
  },
  {
    id: "2025",
    title: "2025",
    count: 10,
  },
  {
    id: "2024",
    title: "2024",
    count: 22,
  },
  {
    id: "2023",
    title: "2023",
    count: 27,
  },
  {
    id: "dec-2022",
    title: "Dec 2022",
    count: 31,
  },
  {
    id: "dec-2021-june-2022",
    title: "Dec 2021 & June 2022",
    count: 30,
  },
  {
    id: "dec-2020-june-2021",
    title: "Dec 2020 & June 2021",
    count: 27,
  },
  {
    id: "june-2020",
    title: "June 2020",
    count: 23,
  },
];

export default function UGCNetPaperIPage() {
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

            <span className="text-slate-900">Paper I</span>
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
              Choose an Examination Cycle
            </h1>

            <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
              Explore original UGC NET Paper I question papers organized by
              examination cycle.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {paperICycles.map((cycle) => (
              <Link
                key={cycle.id}
                href={`/pyq/ugc-net/paper-i/${cycle.id}`}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-2xl font-extrabold tracking-tight text-slate-900">
                      {cycle.title}
                    </p>

                    <p className="mt-2 text-sm font-semibold text-slate-500">
                      {cycle.count} original papers
                    </p>
                  </div>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 font-bold text-sky-700 transition group-hover:bg-sky-100">
                    →
                  </span>
                </div>

                <p className="mt-6 font-bold text-sky-600 transition group-hover:translate-x-1">
                  View Papers →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}