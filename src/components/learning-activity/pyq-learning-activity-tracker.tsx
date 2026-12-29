
"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { getEligiblePyqActivity } from "./learning-activity-eligibility";
import { recordLearningActivity } from "./learning-activity-storage";

export function PyqLearningActivityTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) {
      return;
    }

    const activity = getEligiblePyqActivity(pathname);

    if (!activity) {
      return;
    }

    recordLearningActivity(activity);
  }, [pathname]);

  return null;
}
