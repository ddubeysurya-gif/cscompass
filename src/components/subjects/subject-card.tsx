import Link from "next/link";
import type { Subject } from "./subject-data";

type SubjectCardProps = {
  subject: Subject;
};

export function SubjectCard({ subject }: SubjectCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-slate-300 hover:shadow-md">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
          {subject.category}
        </p>
      </div>

      <h3 className="text-xl font-semibold tracking-tight text-slate-950">
        {subject.name}
      </h3>

      <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
        {subject.description}
      </p>

      <div className="mt-6">
        <Link
          href={`/subjects/${subject.slug}`}
          className="inline-flex items-center text-sm font-semibold text-slate-950 transition group-hover:text-blue-700"
        >
          Explore Subject
          <span aria-hidden="true" className="ml-2 transition-transform group-hover:translate-x-1">
            →
          </span>
        </Link>
      </div>
    </article>
  );
}