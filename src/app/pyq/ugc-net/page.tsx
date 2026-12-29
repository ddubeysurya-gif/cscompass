import Link from "next/link";

export const metadata = {
  title: "UGC NET Previous Year Questions | CS Compass",
  description:
    "Explore UGC NET previous year question papers for Paper I and Paper II.",
};

const papers = [
  {
    title: "Paper I",
    subtitle: "Teaching & Research Aptitude",
    description:
      "Explore UGC NET Paper I previous year question papers by year and session.",
    href: "/pyq/ugc-net/paper-i",
  },
  {
    title: "Paper II",
    subtitle: "Computer Science & Applications",
    description:
      "Explore UGC NET Computer Science & Applications previous year question papers by year and session.",
    href: "/pyq/ugc-net/paper-ii",
  },
];

export default function UGCNetPyqPage() {
  return (
    <main>
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-6 sm:px-8 lg:px-10">
          <nav
            aria-label="Breadcrumb"
            className="text-sm font-semibold text-slate-500"
          >
            <Link
              href="/pyq"
              className="transition hover:text-sky-600"
            >
              PYQ Library
            </Link>

            <span className="mx-2 text-slate-400">/</span>

            <span className="text-slate-900">UGC NET</span>
          </nav>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-sky-600">
              UGC NET
            </p>

            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Choose Your Paper
            </h1>

            <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
              Explore original UGC NET question papers by paper, year, and
              session. Choose the paper you want to practice.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {papers.map((paper) => (
              <Link
                key={paper.href}
                href={paper.href}
                className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 sm:p-8"
              >
                <div className="flex h-full flex-col">
                  <div className="flex items-start justify-between gap-5">
                    <div>
                      <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-600">
                        UGC NET
                      </p>

                      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
                        {paper.title}
                      </h2>

                      <p className="mt-2 text-lg font-bold text-slate-700">
                        {paper.subtitle}
                      </p>
                    </div>

                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-50 text-xl font-bold text-sky-700 transition group-hover:bg-sky-100">
                      →
                    </span>
                  </div>

                  <p className="mt-6 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
                    {paper.description}
                  </p>

                  <span className="mt-8 font-extrabold text-sky-600 transition group-hover:translate-x-1">
                    Explore {paper.title} →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}