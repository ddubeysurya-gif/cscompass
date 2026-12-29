
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { primaryNavigation } from "@/lib/navigation/navigation-config";

export function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div className="relative">
      <button
        ref={menuButtonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation-panel"
        onClick={() => setOpen((current) => !current)}
        className="inline-flex min-h-10 items-center justify-center rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2"
      >
        {open ? "Close" : "Menu"}
      </button>

      {open && (
        <div
          id="mobile-navigation-panel"
          className="absolute right-0 top-full mt-3 w-72 max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl"
        >
          <nav aria-label="Mobile navigation">
            <ul className="space-y-1">
              {primaryNavigation.flatMap((group) =>
                group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-400"
                    >
                      {item.label}
                    </Link>
                  </li>
                )),
              )}
            </ul>

            
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="mt-3 block rounded-xl border border-slate-300 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2"
            >
              Login
            </Link>

            <Link
              href="/register"
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-xl bg-blue-700 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2"
            >
              Create Student Account
            </Link>


            <Link
              href="/search"
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-xl border-t border-slate-200 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-400"
            >
              Search
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
