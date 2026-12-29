export const metadata = {
  title: "Resources | CS Compass",
  description:
    "Explore Computer Science learning resources through CS Compass.",
};

export default function ResourcesPage() {
  return (
    <main>
      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-600">
            Resources
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Find useful Computer Science resources in one place.
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            CS Compass will bring together useful learning resources and
            connect them with the Computer Science journeys they support.
          </p>

          <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-sky-600">
              Coming next
            </p>

            <h2 className="mt-3 text-2xl font-bold text-slate-900">
              The resource library is being developed.
            </h2>

            <p className="mt-4 text-base leading-7 text-slate-600">
              Resources will be organized around learning goals, examinations,
              Computer Science subjects, and structured learning paths as the
              relevant content becomes available.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}