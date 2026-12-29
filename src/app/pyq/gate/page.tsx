import Link from "next/link";

const gateYears = [
  { id: "2026", title: "2026", count: 2 },
  { id: "2025", title: "2025", count: 2 },
  { id: "2024", title: "2024", count: 2 },
  { id: "2023", title: "2023", count: 1 },
  { id: "2022", title: "2022", count: 1 },
  { id: "2021", title: "2021", count: 1 },
  { id: "2020", title: "2020", count: 1 },
  { id: "2019", title: "2019", count: 1 },
  { id: "2018", title: "2018", count: 1 },
  { id: "2017", title: "2017", count: 2 },
  { id: "2016", title: "2016", count: 1 },
  { id: "2015", title: "2015", count: 1 },
  { id: "2014", title: "2014", count: 1 },
  { id: "2013", title: "2013", count: 1 },
  { id: "2012", title: "2012", count: 1 },
  { id: "2011", title: "2011", count: 1 },
  { id: "2010", title: "2010", count: 1 },
  { id: "2009", title: "2009", count: 1 },
  { id: "2008", title: "2008", count: 1 },
  { id: "2007", title: "2007", count: 1 },
];

export const metadata = {
  title: "GATE Computer Science PYQs | CS Compass",
  description:
    "Explore original GATE Computer Science and Information Technology question papers by year.",
};

export default function GatePyqPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-10 sm:px-8 lg:px-10">
          <nav className="mb-8 text-sm text-slate-500">
            <Link href="/pyq" className="transition hover:text-sky-600">
              PYQ Library
            </Link>
            <span className="mx-2">/</span>
            <span className="text-slate-700">GATE</span>
          </nav>

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-600">
            GATE · COMPUTER SCIENCE &amp; INFORMATION TECHNOLOGY
          </p>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            GATE Computer Science PYQs
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
            Explore original GATE Computer Science and Information Technology
            question papers by examination year.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10 sm:px-8 lg:px-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {gateYears.map((year) => (
            <Link
              key={year.id}
              href={`/pyq/gate/${year.id}`}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
            >
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-600">
                GATE CS
              </p>

              <div className="mt-2 flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900">
                    {year.title}
                  </h2>

                  <p className="mt-2 text-sm font-medium text-slate-500">
                    {year.count}{" "}
                    {year.count === 1 ? "paper" : "papers"}
                  </p>
                </div>

                <span className="text-2xl text-slate-300 transition group-hover:translate-x-1 group-hover:text-sky-500">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}