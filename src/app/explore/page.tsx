import Link from "next/link";

export const metadata = {
  title: "Explore Computer Science | CS Compass",
  description:
    "Explore Computer Science resources are coming soon to CS Compass.",
};

export default function ExplorePage() {
  return (
    <main className="min-h-[60vh] bg-white">
      <section className="mx-auto flex max-w-4xl flex-col items-center px-6 py-24 text-center sm:py-32">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-sky-600">
          Explore Computer Science
        </p>

        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Coming Soon
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
          The Explore Computer Science destination is under development.
          Discover concepts, topics and the wider Computer Science landscape
          here soon.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex rounded-xl bg-sky-500 px-6 py-3 font-bold text-white transition hover:bg-sky-400"
        >
          Back to CS Compass
        </Link>
      </section>
    </main>
  );
}