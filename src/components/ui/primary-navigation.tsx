
import Link from "next/link";

import { primaryNavigation } from "@/lib/navigation/navigation-config";

export function PrimaryNavigation() {
  return (
    <nav aria-label="Primary navigation">
      <ul className="flex items-center gap-7">
        {primaryNavigation.map((group) =>
          group.items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="whitespace-nowrap text-sm font-medium text-slate-700 transition-colors hover:text-blue-600"
              >
                {item.label}
              </Link>
            </li>
          )),
        )}

                <li>
          <Link
            href="/login"
            className="inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-full border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2"
          >
            Login
          </Link>
        </li>

        <li>
          <Link
            href="/register"
            className="inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-full bg-blue-700 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2"
          >
            Register
          </Link>
        </li>
      </ul>
    </nav>
  );
}
