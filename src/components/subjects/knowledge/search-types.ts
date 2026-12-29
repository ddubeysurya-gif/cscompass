
export type SearchResultType =
  | "subject"
  | "learning"
  | "master-note"
  | "pyq";

export type SearchRecord = {
  id: string;
  type: SearchResultType;
  title: string;
  searchableText: string;
  href: string;
  description?: string;
  metadata?: {
    subject?: string;
    chapter?: string;
    examination?: string;
    year?: string;
    shift?: string;
  };
};
