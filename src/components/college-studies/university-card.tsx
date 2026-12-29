import Link from "next/link";

import type { University } from "@/lib/college-studies";

type UniversityCardProps = {
  university: University;
};

export function UniversityCard({
  university,
}: UniversityCardProps) {
  return (
    <Link
      href={`/college-studies/${university.slug}`}
      className="group block rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
            University
          </p>

          <h2 className="mt-3 text-xl font-bold tracking-tight text-slate-950">
            {university.name}
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-600">
            Explore available programmes, curriculum structures, courses and
            learning resources.
          </p>
        </div>

        <span
          aria-hidden="true"
          className="text-2xl text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-700"
        >
          →
        </span>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
          Open and Distance Learning
        </span>

        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          Explore university
        </span>
      </div>
    </Link>
  );
}