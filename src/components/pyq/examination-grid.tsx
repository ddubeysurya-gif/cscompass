
"use client";

import { useState } from "react";

import { ExaminationCard } from "./examination-card";
import { pyqDestinations } from "./examination-data";

export function ExaminationGrid() {
  const [searchQuery, setSearchQuery] = useState("");

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredDestinations = pyqDestinations.filter((destination) => {
    const searchableText = [
      destination.name,
      destination.subjectLabel,
      destination.description,
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });

  return (
    <section
      id="examinations"
      className="bg-white px-4 py-10 sm:px-6 sm:py-14 lg:px-8"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-sky-700">
              PYQ Library
            </p>

            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Select an Examination
            </h2>
          </div>

          <div className="w-full sm:max-w-sm">
            <label
              htmlFor="examination-search"
              className="sr-only"
            >
              Search examinations
            </label>

            <div className="flex items-center rounded-full border border-slate-200 bg-white px-4 py-2.5 shadow-sm">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="mr-3 h-5 w-5 shrink-0 text-sky-800"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>

              <input
                id="examination-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search examinations..."
                autoComplete="off"
                className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
              />
            </div>
          </div>
        </div>

        {filteredDestinations.length > 0 ? (
          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {filteredDestinations.map((destination) => (
              <ExaminationCard
                key={destination.id}
                destination={destination}
              />
            ))}
          </div>
        ) : (
          <div
            className="mt-7 rounded-2xl border border-dashed border-slate-300 px-6 py-12 text-center"
            role="status"
            aria-live="polite"
          >
            <h3 className="text-lg font-bold text-slate-900">
              No examinations found
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Try another examination name or subject keyword.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
