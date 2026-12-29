import { ugcNetJourneyModel } from "./journey-data";

export function JourneyModel() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-600">
            How the Journey Works
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Guided without locking you into a rigid sequence.
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600">
            CS Compass recommends a connected learning path while allowing
            you to revisit individual stages whenever your preparation needs
            change.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ugcNetJourneyModel.map((model, index) => (
            <article
              key={model}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <p className="text-sm font-bold text-sky-600">
                {String(index + 1).padStart(2, "0")}
              </p>

              <h3 className="mt-3 text-xl font-bold text-slate-900">
                {model}
              </h3>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-sky-100 bg-sky-50 p-6">
          <p className="text-sm leading-6 text-slate-700">
            The journey is a recommended path, not a completion lock.
            You can move directly between available destinations and return
            to the hub whenever needed.
          </p>
        </div>
      </div>
    </section>
  );
}