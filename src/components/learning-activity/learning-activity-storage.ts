
import {
  LEARNING_ACTIVITY_LIMIT,
  LEARNING_ACTIVITY_STORAGE_KEY,
  type LearningActivity,
  type LearningActivityInput,
} from "./learning-activity-types";

function isLearningActivity(value: unknown): value is LearningActivity {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const item = value as Record<string, unknown>;

  const validTypes = [
    "chapter",
    "section",
    "master-note",
    "pyq-exam",
    "pyq-paper",
    "pyq-year",
    "pyq-session",
  ];

  return (
    typeof item.id === "string" &&
    item.id.trim().length > 0 &&
    typeof item.type === "string" &&
    validTypes.includes(item.type) &&
    typeof item.title === "string" &&
    item.title.trim().length > 0 &&
    typeof item.href === "string" &&
    item.href.startsWith("/") &&
    !item.href.startsWith("//") &&
    typeof item.lastViewedAt === "number" &&
    Number.isFinite(item.lastViewedAt) &&
    item.lastViewedAt >= 0
  );
}

/**
 * Reads browser-local history defensively.
 * Returns an empty list if storage is unavailable or the data is invalid.
 */
export function readLearningActivity(): LearningActivity[] {
  try {
    const raw = window.localStorage.getItem(
      LEARNING_ACTIVITY_STORAGE_KEY,
    );

    if (!raw) {
      return [];
    }

    const parsed: unknown = JSON.parse(raw);

    if (!Array.isArray(parsed)) {
      return [];
    }

    const validItems = parsed.filter(isLearningActivity);
    const uniqueItems = new Map<string, LearningActivity>();

    for (const item of validItems) {
      // Keep the most recently viewed entry for each stable ID.
      const existing = uniqueItems.get(item.id);

      if (
        !existing ||
        item.lastViewedAt >= existing.lastViewedAt
      ) {
        uniqueItems.set(item.id, item);
      }
    }

    return [...uniqueItems.values()]
      .sort((a, b) => b.lastViewedAt - a.lastViewedAt)
      .slice(0, LEARNING_ACTIVITY_LIMIT);
  } catch {
    // Covers malformed JSON and browser storage access failures.
    return [];
  }
}

/**
 * Records a view, moves the resource to the top, and limits history to 10.
 */
export function recordLearningActivity(
  input: LearningActivityInput,
): LearningActivity[] {
  const activity: LearningActivity = {
    ...input,
    lastViewedAt: Date.now(),
  };

  try {
    const current = readLearningActivity();
    const updated = [
      activity,
      ...current.filter((item) => item.id !== activity.id),
    ]
      .sort((a, b) => b.lastViewedAt - a.lastViewedAt)
      .slice(0, LEARNING_ACTIVITY_LIMIT);

    window.localStorage.setItem(
      LEARNING_ACTIVITY_STORAGE_KEY,
      JSON.stringify(updated),
    );

    return updated;
  } catch {
    // The UI can continue working when localStorage is blocked or full.
    return readLearningActivity();
  }
}

/**
 * Removes only CS Compass learning history under this versioned key.
 */
export function clearLearningActivity(): boolean {
  try {
    window.localStorage.removeItem(LEARNING_ACTIVITY_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}
