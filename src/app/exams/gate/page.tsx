
import Link from "next/link";
import {
  gateStages,
  gateJourneyGroups,
  gateStatusLabels,
  gateStatusMessages,
} from "@/components/exams/gate/journey-data";

export default function GatePage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-sky-700">
          CS Compass · Competitive Exams
        </p>

        <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
          GATE Computer Science & Information Technology
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
          Follow a structured nine-stage journey: understand the examination,
          analyse previous-year questions and trends, prepare strategically,
          build Computer Science knowledge, and practise with purpose.
        </p>
      </header>

      <section
        aria-labelledby="gate-resources-heading"
        className="mb-12 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7"
      >
        <h2
          id="gate-resources-heading"
          className="text-xl font-semibold text-slate-950"
        >
          Existing GATE Resources
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
          Access the existing previous-year question paper library separately
          from the nine-stage preparation journey.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/pyq/gate"
            className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Browse GATE PYQ Library
          </Link>

          <Link
            href="/pyq/gate/2026"
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
          >
            View GATE 2026 Papers
          </Link>
        </div>
      </section>

      <section aria-labelledby="gate-journey-heading">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-sky-700">
            The preparation roadmap
          </p>

          <h2
            id="gate-journey-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl"
          >
            Your GATE Journey
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            The journey contains nine defined stages. A stage becomes clickable
            when its dedicated page is implemented and marked available.
          </p>
        </div>

        <div className="space-y-10">
          {gateJourneyGroups.map((group) => {
            const stages = gateStages.filter(
              (stage) => stage.group === group.id
            );

            if (stages.length === 0) {
              return null;
            }

            return (
              <section key={group.id} aria-labelledby={`group-${group.id}`}>
                <div className="mb-4">
                  <h3
                    id={`group-${group.id}`}
                    className="text-lg font-semibold text-slate-900"
                  >
                    {group.id}
                  </h3>

                  <p className="mt-1 text-sm text-slate-600">
                    {group.description}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {stages.map((stage) => {
                    const isNavigable =
                      stage.status === "available" &&
                      typeof stage.href === "string";

                    const cardContent = (
                      <div
                        className={`flex h-full flex-col rounded-2xl border p-5 transition ${
                          isNavigable
                            ? "border-slate-200 bg-white hover:border-sky-400 hover:shadow-md"
                            : "border-slate-200 bg-slate-50"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span className="text-sm font-bold tracking-wider text-sky-700">
                            {String(stage.number).padStart(2, "0")}
                          </span>

                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                              stage.status === "available"
                                ? "bg-emerald-100 text-emerald-800"
                                : stage.status === "in-development"
                                  ? "bg-amber-100 text-amber-800"
                                  : "bg-slate-200 text-slate-700"
                            }`}
                          >
                            {gateStatusLabels[stage.status]}
                          </span>
                        </div>

                        <h4 className="mt-4 text-lg font-semibold text-slate-950">
                          {stage.title}
                        </h4>

                        <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
                          {stage.description}
                        </p>

                        <p className="mt-4 text-xs font-medium text-slate-500">
                          {isNavigable
                            ? "Open stage →"
                            : gateStatusMessages[stage.status]}
                        </p>
                      </div>
                    );

                    return isNavigable ? (
                      <Link
                        key={stage.id}
                        href={stage.href!}
                        className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
                        aria-label={`Open stage ${stage.number}: ${stage.title}`}
                      >
                        {cardContent}
                      </Link>
                    ) : (
                      <div key={stage.id}>{cardContent}</div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </section>
    </main>
  );
}
