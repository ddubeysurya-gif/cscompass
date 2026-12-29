import type { ReactNode } from "react";

import { Breadcrumb } from "@/components/ui/breadcrumb";

import type { UGCNetStage } from "./journey-data";
import { ContextualResources } from "./contextual-resources";
import { StageHeader } from "./stage-header";
import { StageNavigation } from "./stage-navigation";

type StageLayoutProps = {
  stage: UGCNetStage;
  previousStage?: UGCNetStage;
  nextStage?: UGCNetStage;
  children: ReactNode;
  contextualResources?: ReactNode;
};

export function StageLayout({
  stage,
  previousStage,
  nextStage,
  children,
  contextualResources,
}: StageLayoutProps) {
  return (
    <div className="px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mx-auto max-w-5xl">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Competitive Exams", href: "/exams" },
            { label: "UGC NET", href: "/exams/ugc-net" },
            { label: stage.title },
          ]}
        />

        <div className="mt-10">
          <StageHeader
            group={stage.group}
            number={stage.number}
            total={9}
            title={stage.title}
            description={stage.description}
          />
        </div>

        <main className="mt-10">
          <div className="space-y-10">
            {children}

            <ContextualResources>
              {contextualResources}
            </ContextualResources>

            <StageNavigation
  previousStage={previousStage}
  nextStage={nextStage}
/>
          </div>
        </main>
      </div>
    </div>
  );
}