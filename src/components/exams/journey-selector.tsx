"use client";

import { useState } from "react";

export type JourneyOption = {
  id: string;
  name: string;
  subjectLabel: string;
  description: string;
  status: "available" | "in-development" | "planned";
  stages: string[];
};

type JourneySelectorProps = {
  journeys: JourneyOption[];
};

export function JourneySelector({
  journeys,
}: JourneySelectorProps) {
  const [selectedId, setSelectedId] = useState(journeys[0]?.id ?? "");

  const selected =
    journeys.find((journey) => journey.id === selectedId) ?? journeys[0];

  if (!selected) {
    return null;
  }

  return (
    <div className="mt-10">
      <label
        htmlFor="exam-journey-selector"
        className="block text-sm font-semibold text-slate-700"
      >
        Choose your examination
      </label>

      <select
        id="exam-journey-selector"
        value={selected.id}
        onChange={(event) => setSelectedId(event.target.value)}
        className="mt-2 w-full max-w-xl rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-semibold text-slate-900 shadow-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
      >
        {journeys.map((journey) => (
          <option key={journey.id} value={journey.id}>
            {journey.name} — {journey.subjectLabel}
          </option>
        ))}
      </select>

      <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-600">
          Selected Examination
        </p>

        <h3 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          {selected.name}
        </h3>

        <p className="mt-1 font-medium text-slate-500">
          {selected.subjectLabel}
        </p>

        <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600">
          {selected.description}
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {selected.stages.map((stage, index) => (
            <div
              key={stage}
              className="rounded-xl bg-slate-50 p-4"
            >
              <p className="text-xs font-bold text-sky-600">
                {String(index + 1).padStart(2, "0")}
              </p>

              <p className="mt-2 text-sm font-semibold text-slate-800">
                {stage}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8">
          {selected.status === "available" ? (
            <span className="inline-flex rounded-xl bg-sky-600 px-5 py-3 font-semibold text-white">
              Explore Journey →
            </span>
          ) : (
            <span className="inline-flex rounded-xl bg-slate-100 px-5 py-3 font-semibold text-slate-500">
              Journey in development
            </span>
          )}
        </div>
      </div>
    </div>
  );
}