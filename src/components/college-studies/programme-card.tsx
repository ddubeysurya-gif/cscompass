import Link from "next/link";

import type {
  AcademicPeriod,
  Curriculum,
  Programme,
} from "@/lib/college-studies";

type ProgrammeCardProps = {
  programme: Programme;
  curriculum: Curriculum;
  academicPeriods: AcademicPeriod[];
};

function formatDuration(months?: number) {
  if (!months) {
    return "Duration not specified";
  }

  const years = months / 12;

  return `${years} ${years === 1 ? "year" : "years"}`;
}

export function ProgrammeCard({
  programme,
  curriculum,
  academicPeriods,
}: ProgrammeCardProps) {
  const duration = [
    formatDuration(curriculum.minimumDurationMonths),
    formatDuration(curriculum.maximumDurationMonths),
  ].join(" – ");

  return (
    <Link
      href={`/college-studies/${programme.slug === "bca" || programme.slug === "mca" ? "ignou" : programme.universityId}/${programme.slug}`}
      className="group block rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-blue-700">
            {programme.code}
          </p>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-950">
            {programme.slug.toUpperCase()}
          </h2>

          <p className="mt-2 text-sm font-medium leading-6 text-slate-700">
            {programme.name}
          </p>
        </div>

        <span
          aria-hidden="true"
          className="text-2xl text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-700"
        >
          →
        </span>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-5">
        <div>
          <p className="text-xs text-slate-500">Academic periods</p>
          <p className="mt-1 font-semibold text-slate-900">
            {academicPeriods.length} semesters
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">Total credits</p>
          <p className="mt-1 font-semibold text-slate-900">
            {curriculum.totalCredits}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">Delivery mode</p>
          <p className="mt-1 font-semibold text-slate-900">
            {programme.deliveryMode}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">Duration</p>
          <p className="mt-1 text-sm font-semibold text-slate-900">
            {duration}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800">
          Curriculum under review
        </span>
      </div>
    </Link>
  );
}