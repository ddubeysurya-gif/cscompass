import Link from "next/link";

const directions = [
  {
    id: "competitive-exams",
    title: "Competitive Exams",
    description:
      "Prepare for Computer Science competitive examinations with structured journeys, analysis, knowledge and practice.",
    href: "/exams",
    status: "Explore",
    statusClass: "bg-sky-100 text-sky-700",
  },
  {
    id: "college-studies",
    title: "College Studies",
    description:
      "Build strong Computer Science foundations through structured academic learning and subject resources.",
    href: "/college-studies",
    status: "Coming Soon",
    statusClass: "bg-amber-100 text-amber-700",
  },
  {
    id: "programming",
    title: "Programming",
    description:
      "Learn programming concepts and develop practical coding skills through structured learning paths.",
    href: "/programming",
    status: "Coming Soon",
    statusClass: "bg-emerald-100 text-emerald-700",
  },
  {
    id: "explore-computer-science",
    title: "Explore Computer Science",
    description:
      "Discover concepts, topics, resources and the wider Computer Science landscape.",
    href: "/explore",
    status: "Coming Soon",
    statusClass: "bg-orange-100 text-orange-700",
  },
];

const icons = ["▣", "▤", "</>", "◇"];

export function LearningPath() {
  return (
    <div className="mt-10">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {directions.map((direction, index) => (
          <Link
            key={direction.id}
            href={direction.href}
            className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-sm transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sm font-bold text-sky-700">
                {icons[index]}
              </span>

              <span
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${direction.statusClass}`}
              >
                {direction.status}
              </span>
            </div>

            <h3 className="mt-5 text-lg font-bold tracking-tight">
              {direction.title}
            </h3>

            <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
              {direction.description}
            </p>

            <span className="mt-5 text-sm font-bold text-sky-700 transition group-hover:text-sky-500">
              {direction.status === "Explore"
                ? "Explore →"
                : "Coming Soon →"}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}