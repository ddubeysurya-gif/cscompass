export const metadata = {
  title: "Learning Paths | CS Compass",
  description:
    "Follow structured learning paths through Computer Science with CS Compass.",
};

export default function LearningPathsPage() {
  return (
    <main>
      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-600">
            Learning Paths
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Follow a structured path through Computer Science.
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Learning Paths will connect Computer Science concepts, resources,
            practice, and goals into structured routes that help you move from
            where you are to where you want to go.
          </p>

          <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-sky-600">
              Coming next
            </p>

            <h2 className="mt-3 text-2xl font-bold text-slate-900">
              Structured learning journeys are being developed.
            </h2>

            <p className="mt-4 text-base leading-7 text-slate-600">
              CS Compass will gradually introduce learning paths for
              competitive exams, Computer Science studies, programming, and
              other learning goals.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}