export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export const breadcrumbConfig: Record<string, BreadcrumbItem[]> = {};