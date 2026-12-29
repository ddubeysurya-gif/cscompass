
"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { searchIndex } from "@/components/subjects/knowledge/search-index";
import { searchRecords } from "@/components/subjects/knowledge/search-utils";
import type { SearchResultType } from "@/components/subjects/knowledge/search-types";

type SearchFilter = SearchResultType | "all";

const filters: { label: string; value: SearchFilter }[] = [
  { label: "All results", value: "all" },
  { label: "Subjects", value: "subject" },
  { label: "Learning", value: "learning" },
  { label: "Master Notes", value: "master-note" },
  { label: "PYQ", value: "pyq" },
];

function isSearchFilter(value: string | null): value is SearchFilter {
  return (
    value === "all" ||
    value === "subject" ||
    value === "learning" ||
    value === "master-note" ||
    value === "pyq"
  );
}

function SearchPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const urlQuery = searchParams.get("q") ?? "";
  const urlType = searchParams.get("type");

  const activeFilter: SearchFilter =
    isSearchFilter(urlType) ? urlType : "all";

  const [query, setQuery] = useState(urlQuery);

    useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setQuery(urlQuery);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [urlQuery]);

  const results = useMemo(() => {
    if (!urlQuery.trim()) return [];

    return searchRecords(searchIndex, {
      query: urlQuery,
      type: activeFilter,
      limit: 100,
    });
  }, [urlQuery, activeFilter]);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const params = new URLSearchParams(searchParams.toString());
    const trimmedQuery = query.trim();

    if (trimmedQuery) {
      params.set("q", trimmedQuery);
    } else {
      params.delete("q");
    }

    if (activeFilter === "all") {
      params.delete("type");
    } else {
      params.set("type", activeFilter);
    }

    const queryString = params.toString();
    router.push(queryString ? `/search?${queryString}` : "/search");
  }

  function changeFilter(filter: SearchFilter) {
    const params = new URLSearchParams(searchParams.toString());
    const trimmedQuery = query.trim();

    if (trimmedQuery) {
      params.set("q", trimmedQuery);
    } else {
      params.delete("q");
    }

    if (filter === "all") {
      params.delete("type");
    } else {
      params.set("type", filter);
    }

    const queryString = params.toString();
    router.push(queryString ? `/search?${queryString}` : "/search");
  }

  function clearSearch() {
    setQuery("");
    router.push("/search");
  }

  return (
    <main className="min-h-screen bg-white">
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-5xl px-6 py-12 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
            CS Compass
          </p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Search and Discover
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
            Find Computer Science subjects, chapters, sections, and
            previous-year examination destinations.
          </p>

          <form onSubmit={submitSearch} className="mt-8">
            <label
              htmlFor="site-search"
              className="mb-2 block text-sm font-semibold text-slate-800"
            >
              What are you looking for?
            </label>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="site-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Try normalization, operating systems, GATE..."
                className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              <button
                type="submit"
                className="rounded-xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-10 lg:px-8">
        <div
          className="flex flex-wrap gap-2"
          aria-label="Filter search results"
        >
          {filters.map((filter) => {
            const selected = activeFilter === filter.value;

            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => changeFilter(filter.value)}
                aria-pressed={selected}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                  selected
                    ? "border-slate-950 bg-slate-950 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8" aria-live="polite">
          {!urlQuery.trim() ? (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8">
              <h2 className="text-xl font-semibold text-slate-900">
                Start exploring
              </h2>
              <p className="mt-2 leading-7 text-slate-600">
                Enter a topic, subject, chapter, or examination name to find
                matching content.
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8">
              <h2 className="text-xl font-semibold text-slate-900">
                No results found
              </h2>
              <p className="mt-2 leading-7 text-slate-600">
                No matches were found for “{urlQuery}”. Try a shorter search
                term or choose another filter.
              </p>
              <button
                type="button"
                onClick={clearSearch}
                className="mt-5 text-sm font-semibold text-blue-700 underline underline-offset-4 hover:text-blue-900"
              >
                Clear search
              </button>
            </div>
          ) : (
            <>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-semibold text-slate-950">
                  Search results
                </h2>
                <p className="text-sm text-slate-500">
                  {results.length}{" "}
                  {results.length === 1 ? "result" : "results"} for “{urlQuery}”
                </p>
              </div>

              <div className="space-y-4">
                {results.map((result) => (
                  <article
                    key={result.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-sm sm:p-6"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                        {result.type === "subject"
                          ? "Subject"
                          : result.type === "learning"
                            ? "Learning"
                            : result.type === "master-note"
                              ? "Master Note"
                              : "PYQ"}
                      </span>

                      {result.metadata?.subject &&
                        result.type !== "subject" && (
                          <span className="text-xs text-slate-500">
                            {result.metadata.subject}
                          </span>
                        )}
                    </div>

                    <h3 className="mt-3 text-lg font-semibold text-slate-950">
                      <a
                        href={result.href}
                        className="underline decoration-transparent underline-offset-4 transition hover:text-blue-700 hover:decoration-current"
                      >
                        {result.title}
                      </a>
                    </h3>

                    {result.description && (
                      <p className="mt-2 leading-7 text-slate-600">
                        {result.description}
                      </p>
                    )}

                    {result.metadata?.examination && (
                      <p className="mt-2 text-sm text-slate-500">
                        Examination: {result.metadata.examination}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export default function SearchPageClient() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto min-h-screen max-w-5xl px-6 py-12">
          <p className="text-slate-600">Loading search...</p>
        </main>
      }
    >
      <SearchPageContent />
    </Suspense>
  );
}
