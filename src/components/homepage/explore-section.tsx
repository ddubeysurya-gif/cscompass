import Link from "next/link";

const exploreItems = [
  {
    title: "Learning Paths",
    description: "Follow structured routes through Computer Science.",
    href: "/learning-paths",
    comingSoon: true,
  },
  {
    title: "Resources",
    description: "Find useful learning resources in one place.",
    href: "/resources",
    comingSoon: true,
  },
  {
    title: "Previous Year Questions",
    description: "Practice and learn from previous examination questions.",
    href: "/pyq",
    comingSoon: false,
  },
  {
    title: "Computer Science Knowledge",
    description: "Explore connected Computer Science concepts.",
    href: "/explore",
    comingSoon: true,
  },
];

export function ExploreSection() {
  return (
    <section className="bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-sky-600">
              Explore More
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Keep exploring the CS Ocean
            </h2>

            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
              Continue your journey through the connected areas of CS Compass.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {exploreItems.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
            >
              {item.comingSoon && (
  <span className="mb-3 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
    Coming Soon
  </span>
)}

              <h3 className="text-lg font-bold text-slate-900">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {item.description}
              </p>

              <span className="mt-5 inline-flex font-bold text-sky-600 transition group-hover:translate-x-1">
                Explore →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}