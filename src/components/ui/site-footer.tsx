import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-10">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link
              href="/"
              aria-label="CS Compass home"
              className="inline-flex items-center gap-3"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white">
                <img
                  src="/assets/brand/cs-compass-logo.png"
                  alt=""
                  className="h-11 w-11 object-contain"
                />
              </span>

              <span>
                <span className="block text-lg font-extrabold">
                  CS Compass
                </span>

                <span className="mt-1 block text-xs text-slate-400">
                  Your personal navigator through the CS Ocean
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-6 text-slate-400">
              Explore, learn, practice, and master Computer Science through a
              connected learning journey.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.15em] text-sky-300">
              Explore
            </h2>

            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>
                <Link
                  href="/exams"
                  className="transition hover:text-white"
                >
                  Competitive Exams
                </Link>
              </li>

              <li>
                <Link
                  href="/college-studies"
                  className="transition hover:text-white"
                >
                  College Studies
                </Link>
              </li>

              <li>
                <Link
                  href="/programming"
                  className="transition hover:text-white"
                >
                  Programming
                </Link>
              </li>

              <li>
                <Link
                  href="/explore"
                  className="transition hover:text-white"
                >
                  Explore Computer Science
                </Link>
              </li>
            </ul>
          </div>

          {/* Discover */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.15em] text-sky-300">
              Discover
            </h2>

            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>
                <Link
                  href="/learning-paths"
                  className="transition hover:text-white"
                >
                  Learning Paths
                </Link>
              </li>

              <li>
                <Link
                  href="/resources"
                  className="transition hover:text-white"
                >
                  Resources
                </Link>
              </li>

              <li>
                <Link
                  href="/search"
                  className="transition hover:text-white"
                >
                  Search
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 CS Compass. All rights reserved.</p>

          <p>Explore. Learn. Practice. Master Computer Science.</p>
        </div>
      </div>
    </footer>
  );
}