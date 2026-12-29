
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  clearLearningActivity,
  readLearningActivity,
} from "./learning-activity-storage";
import type { LearningActivity } from "./learning-activity-types";

export function LearningActivityHomeSection() {
  const [activities, setActivities] = useState<LearningActivity[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [storageAvailable, setStorageAvailable] = useState(true);

  const refresh = useCallback(() => {
    try {
      setActivities(readLearningActivity());
      setStorageAvailable(true);
    } catch {
      setActivities([]);
      setStorageAvailable(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      refresh();
      setLoaded(true);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [refresh]);

  function handleClearHistory() {
    if (activities.length === 0) {
      return;
    }

    const confirmed = window.confirm(
      "Clear your CS Compass learning history on this browser? This cannot be undone.",
    );

    if (!confirmed) {
      return;
    }

    const cleared = clearLearningActivity();

    if (cleared) {
      setActivities([]);
      setStorageAvailable(true);
    } else {
      setStorageAvailable(false);
    }
  }

  if (!loaded) {
    return null;
  }

  const continueActivity = activities[0] ?? null;

  return (
    <section
      aria-labelledby="learning-activity-heading"
      className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
            Your learning
          </p>

          <h2
            id="learning-activity-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900"
          >
            Pick up where you left off
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Continue to your most recently viewed resource or revisit
            something you opened earlier.
          </p>
        </div>

        <button
          type="button"
          onClick={handleClearHistory}
          disabled={activities.length === 0}
          className="self-start rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:self-auto"
        >
          Clear history
        </button>
      </div>

      {!storageAvailable && (
        <p role="status" className="mt-4 text-sm text-amber-700">
          Browser storage is unavailable. Your learning history may not
          be saved or cleared.
        </p>
      )}

      {activities.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="text-lg font-bold text-slate-900">
            No learning history yet
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Open a chapter, section, available Master Note, or eligible
            previous-year question page. Your recent learning destinations
            will appear here.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_1.5fr]">
          {continueActivity && (
            <article className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
              <p className="text-sm font-semibold text-blue-800">
                Continue learning
              </p>

              <h3 className="mt-3 text-lg font-bold text-slate-900">
                {continueActivity.title}
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                Your latest eligible learning destination.
              </p>

              <a
                href={continueActivity.href}
                className="mt-5 inline-flex items-center rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Continue learning
                <span aria-hidden="true" className="ml-2">
                  →
                </span>
              </a>
            </article>
          )}

          <article className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-lg font-bold text-slate-900">
              Recently viewed
            </h3>

            <ul className="mt-4 divide-y divide-slate-100">
              {activities.map((activity) => (
                <li
                  key={activity.id}
                  className="py-3 first:pt-0 last:pb-0"
                >
                  <a
                    href={activity.href}
                    className="group flex items-start justify-between gap-4 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <span className="min-w-0">
                      <span className="block font-medium text-slate-800 group-hover:text-blue-700">
                        {activity.title}
                      </span>

                      <span className="mt-1 block text-xs text-slate-500">
                        {activity.type === "master-note"
                          ? "Master Note"
                          : activity.type === "chapter"
                            ? "Chapter"
                            : activity.type === "section"
                              ? "Section"
                              : activity.type.startsWith("pyq-")
                                ? "Previous-year questions"
                                : "Learning resource"}
                      </span>
                    </span>

                    <span
                      aria-hidden="true"
                      className="shrink-0 text-slate-400 group-hover:text-blue-700"
                    >
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </article>
        </div>
      )}
    </section>
  );
}
