
import Link from "next/link";

export function SearchEntry() {
  return (
    <Link
      href="/search"
      aria-label="Search CS Compass"
      className="inline-flex h-10 items-center rounded-full border border-slate-200 px-4 text-sm font-medium text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-600"
    >
      Search
    </Link>
  );
}
