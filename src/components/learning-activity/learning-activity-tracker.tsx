
"use client";

import { useEffect } from "react";
import {
  recordLearningActivity,
} from "./learning-activity-storage";
import type { LearningActivityInput } from "./learning-activity-types";

interface LearningActivityTrackerProps {
  activity: LearningActivityInput;
}

/**
 * Records an eligible resource after the component mounts in the browser.
 *
 * This component intentionally renders nothing, avoiding server/client
 * markup differences caused by browser-local history.
 */
export function LearningActivityTracker({
  activity,
}: LearningActivityTrackerProps) {
  const { id, type, title, href } = activity;

  useEffect(() => {
    recordLearningActivity({ id, type, title, href });
  }, [id, type, title, href]);

  return null;
}