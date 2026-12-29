
import type { ReactNode } from "react";
import { PyqLearningActivityTracker } from "@/components/learning-activity/pyq-learning-activity-tracker";

type PyqLayoutProps = {
  children: ReactNode;
};

export default function PyqLayout({ children }: PyqLayoutProps) {
  return (
    <>
      <PyqLearningActivityTracker />
      {children}
    </>
  );
}
