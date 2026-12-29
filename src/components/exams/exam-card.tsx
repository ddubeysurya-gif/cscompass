import Link from "next/link";

export type ExamStatus = "available" | "in-development" | "planned";

export type Exam = {
  id: string;
  name: string;
  subjectLabel: string;
  description: string;
  status: ExamStatus;
  href?: string;
};

const statusLabels: Record<ExamStatus, string> = {
  available: "Available",
  "in-development": "In Development",
  planned: "Planned",
};

const actionLabels: Record<ExamStatus, string> = {
  available: "Explore examination →",
  "in-development": "Journey in development",
  planned: "Planned for a future release",
};

export function ExamCard({ exam }: { exam: Exam }) {
  const isAvailable = exam.status === "available";

  const content = (
    <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h4 className="text-xl font-bold text-slate-900">{exam.name}</h4>

          <p className="mt-1 text-sm font-medium text-slate-500">
            {exam.subjectLabel}
          </p>
        </div>

        <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          {statusLabels[exam.status]}
        </span>
      </div>

      <p className="mt-5 flex-1 text-sm leading-6 text-slate-600">
        {exam.description}
      </p>

      <div className="mt-6">
        <span
          className={
            isAvailable
              ? "font-semibold text-sky-700"
              : "text-sm font-semibold text-slate-400"
          }
        >
          {actionLabels[exam.status]}
        </span>
      </div>
    </div>
  );

  if (isAvailable && exam.href) {
    return (
      <Link
        href={exam.href}
        className="group block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
      >
        {content}
      </Link>
    );
  }

  return <div>{content}</div>;
}