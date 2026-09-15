import type { ReactNode } from "react";

type PageContainerProps = {
  children: ReactNode;
  as?: "div" | "main" | "section";
  className?: string;
};

export function PageContainer({
  children,
  as: Element = "div",
  className,
}: PageContainerProps) {
  const classes = ["page-container", className]
    .filter(Boolean)
    .join(" ");

  return <Element className={classes}>{children}</Element>;
}