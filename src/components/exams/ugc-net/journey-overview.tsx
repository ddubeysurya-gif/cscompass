import Link from "next/link";
import {
  ugcNetJourneyGroups,
  ugcNetStages,
  ugcNetStatusLabels,
  ugcNetStatusMessages,
} from "./journey-data";

export function JourneyOverview() {
  return (
    <section
      id="journey"
      className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-600">
            Complete Journey
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Nine stages. One connected learning journey.
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600">
            The recommended path is structured, but you can revisit stages
            directly whenever your preparation needs require it.
          </p>
        </div>

        <div className="mt-10 space-y-12">
          {ugcNetJourneyGroups.map((group) => {
            const stages = ugcNetStages.filter(
              (stage) => stage.group === group.id,
            );

            return (
              <section key={group.id}>
                <div className="max-w-3xl">
                  <h3 className="text-2xl font-bold text-slate-900">
                    {group.id}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {group.description}
                  </p>
                </div>

                <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {stages.map((stage) => {
                    const isAvailable =
                      stage.status === "available" &&
                      typeof stage.href === "string";

                    const card = (
                      <article
                        className={[
                          "flex h-full flex-col rounded-2xl border bg-white p-6 shadow-sm",
                          isAvailable
                            ? "border-slate-200 transition hover:-translate-y-0.5 hover:shadow-md"
                            : "border-slate-200",
                        ].join(" ")}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <span className="text-sm font-bold text-sky-600">
                            {String(stage.number).padStart(2, "0")}
                          </span>

                          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                            {ugcNetStatusLabels[stage.status]}
                          </span>
                        </div>

                        <h4 className="mt-5 text-xl font-bold text-slate-900">
                          {stage.title}
                        </h4>

                        <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                          {stage.description}
                        </p>

                        <p
                          className={[
                            "mt-6 text-sm font-semibold",
                            isAvailable
                              ? "text-sky-700"
                              : "text-slate-400",
                          ].join(" ")}
                        >
                          {ugcNetStatusMessages[stage.status]}
                          {isAvailable ? " →" : ""}
                        </p>
                      </article>
                    );

                    if (
                      isAvailable &&
                      typeof stage.href === "string"
                    ) {
                      return (
                        <Link
                          key={stage.id}
                          href={stage.href}
                          className="block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
                        >
                          {card}
                        </Link>
                      );
                    }

                    return (
                      <div key={stage.id}>
                        {card}
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}