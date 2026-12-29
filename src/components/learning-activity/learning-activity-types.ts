
export const LEARNING_ACTIVITY_STORAGE_KEY =
  "cs-compass:learning-activity:v1";

export const LEARNING_ACTIVITY_LIMIT = 10;

export type LearningActivityType =
  | "chapter"
  | "section"
  | "master-note"
  | "pyq-exam"
  | "pyq-paper"
  | "pyq-year"
  | "pyq-session";

export interface LearningActivity {
  /** Stable identifier for this resource, independent of its display title. */
  id: string;

  type: LearningActivityType;

  title: string;

  /** Internal, same-origin CS Compass path. */
  href: string;

  /** Unix timestamp in milliseconds. */
  lastViewedAt: number;
}

export type LearningActivityInput = Omit<
  LearningActivity,
  "lastViewedAt"
>;
