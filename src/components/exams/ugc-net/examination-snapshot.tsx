export function ExaminationSnapshot() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-600">
            Examination Snapshot
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Understand the destination before you begin.
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600">
            This hub gives you the structure of the CS Compass UGC NET
            journey. Detailed examination facts belong to their respective
            stages and will be added only after source verification.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-sky-600">
              Examination
            </p>
            <h3 className="mt-3 text-xl font-bold text-slate-900">
              UGC NET
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              University Grants Commission National Eligibility Test.
            </p>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-sky-600">
              Subject
            </p>
            <h3 className="mt-3 text-xl font-bold text-slate-900">
              Computer Science &amp; Applications
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              The Computer Science examination journey represented inside
              CS Compass.
            </p>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-sky-600">
              Journey
            </p>
            <h3 className="mt-3 text-xl font-bold text-slate-900">
              9 stages
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              A guided but flexible path from examination understanding to
              practice.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}