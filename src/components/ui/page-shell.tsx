import type { ReactNode } from "react";

import { PageContainer } from "./page-container";

type PageShellProps = {
  children: ReactNode;
  className?: string;
};

export function PageShell({
  children,
  className,
}: PageShellProps) {
  const classes = ["page-shell", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <PageContainer>{children}</PageContainer>
    </div>
  );
}