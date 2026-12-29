import Link from "next/link";

const directions = [
  {
    title: "Competitive Exams",
    description:
      "Prepare for Computer Science competitive examinations with structured learning and practice.",
    href: "/exams",
    number: "01",
  },
  {
    title: "College Studies",
    description:
      "Build strong Computer Science fundamentals through organized concepts and learning resources.",
    href: "/college-studies",
    number: "02",
  },
  {
    title: "Programming",
    description:
      "Learn programming concepts and develop practical problem-solving skills.",
    href: "/programming",
    number: "03",
  },
  {
    title: "Explore Computer Science",
    description:
      "Discover concepts, subjects, resources, and learning routes across Computer Science.",
    href: "/explore",
    number: "04",
  },
];

export function DirectionSection() {
  return (
    <section id="choose-your-direction" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-sky-600">
            Choose Your Direction
          </p>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Where do you want to go?
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
            Start from where you are and choose the direction that matches
            your Computer Science journey.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {directions.map((direction) => (
            <Link
              key={direction.href}
              href={direction.href}
              className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
            >
              <span className="text-sm font-bold text-sky-600">
                {direction.number}
              </span>

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                {direction.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {direction.description}
              </p>

              <span className="mt-6 inline-flex font-bold text-sky-600 transition group-hover:translate-x-1">
                Explore →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}