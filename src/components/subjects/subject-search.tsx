"use client";

import { useMemo, useState } from "react";
import type { Subject } from "./subject-data";
import { SubjectCard } from "./subject-card";

type SubjectSearchProps = {
  subjects: Subject[];
};

export function SubjectSearch({ subjects }: SubjectSearchProps) {
  const [query, setQuery] = useState("");

  const filteredSubjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return subjects;
    }

    return subjects.filter((subject) => {
      return (
        subject.name.toLowerCase().includes(normalizedQuery) ||
        subject.category.toLowerCase().includes(normalizedQuery) ||
        subject.description.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [query, subjects]);

  return (
    <section aria-labelledby="search-subjects-heading">
      <div className="max-w-3xl">
        <h2
          id="search-subjects-heading"
          className="text-2xl font-semibold tracking-tight text-slate-950"
        >
          Search Subjects
        </h2>

        <label htmlFor="subject-search" className="sr-only">
          Search subjects
        </label>

        <input
          id="subject-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search subjects..."
          className="mt-5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {query.trim() && (
        <p className="mt-5 text-sm text-slate-600" aria-live="polite">
          {filteredSubjects.length}{" "}
          {filteredSubjects.length === 1 ? "subject" : "subjects"} found
        </p>
      )}

      {query.trim() && filteredSubjects.length > 0 && (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredSubjects.map((subject) => (
            <SubjectCard key={subject.slug} subject={subject} />
          ))}
        </div>
      )}

      {query.trim() && filteredSubjects.length === 0 && (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <h3 className="text-lg font-semibold text-slate-950">
            No subjects found
          </h3>

          <p className="mt-2 text-sm text-slate-600">
            Try a different subject name or search term.
          </p>
        </div>
      )}
    </section>
  );
}