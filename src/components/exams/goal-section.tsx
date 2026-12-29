const goals = [
  {
    title: "Higher Education & Research",
    description:
      "Build a pathway toward higher education, research and advanced Computer Science opportunities.",
    exams: "GATE · UGC NET",
  },
  {
    title: "Teaching Career",
    description:
      "Prepare for Computer Science teaching and recruitment opportunities.",
    exams: "KVS · NVS · EMRS · UP LT Grade",
  },
  {
    title: "Banking & Specialist IT",
    description:
      "Explore specialist Computer Science and IT recruitment opportunities in banking and development institutions.",
    exams: "SBI SO · IBPS SO · NABARD Grade A",
  },
  {
    title: "Assistant Professor / Eligibility",
    description:
      "Explore eligibility-test pathways for Assistant Professor opportunities.",
    exams: "UGC NET · MP SET · Gujarat SET · Rajasthan SET",
  },
];

export function GoalSection() {
  return (
    <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-600">
            Explore by Goal
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Find another way into your examination journey.
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600">
            Explore Computer Science examination pathways by the academic or
            career direction you want to pursue.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {goals.map((goal) => (
            <article
              key={goal.title}
              className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-lg font-bold text-slate-900">
                {goal.title}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                {goal.description}
              </p>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
                  Relevant examinations
                </p>

                <p className="mt-2 text-sm font-semibold leading-6 text-sky-700">
                  {goal.exams}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}