import Link from "next/link";

import type { UGCNetStage } from "./journey-data";

type StageNavigationProps = {
  previousStage?: UGCNetStage;
  nextStage?: UGCNetStage;
};

function isNavigable(stage: UGCNetStage | undefined) {
  return (
    stage?.status === "available" &&
    typeof stage.href === "string"
  );
}

export function StageNavigation({
  previousStage,
  nextStage,
}: StageNavigationProps) {
  const canGoPrevious = isNavigable(previousStage);
  const canGoNext = isNavigable(nextStage);

  return (
    <nav
      aria-label="UGC NET journey navigation"
      className="border-t border-slate-200 pt-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-stretch sm:justify-between">
        <div className="flex-1">
          {canGoPrevious && previousStage?.href ? (
            <Link
              href={previousStage.href}
              className="block rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-sky-200 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
            >
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">
                Previous
              </p>

              <p className="mt-2 font-bold text-slate-900">
                {previousStage.title}
              </p>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}
        </div>

        <div className="flex-1">
          {canGoNext && nextStage?.href ? (
            <Link
              href={nextStage.href}
              className="block rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-sky-200 hover:shadow-md sm:text-right focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
            >
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">
                Next
              </p>

              <p className="mt-2 font-bold text-slate-900">
                {nextStage.title}
              </p>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <Link
          href="/exams/ugc-net"
          className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
        >
          Return to UGC NET Journey
        </Link>
      </div>
    </nav>
  );
}