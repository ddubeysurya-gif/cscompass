
import type { SearchRecord, SearchResultType } from "./search-types";

export type SearchOptions = {
  query: string;
  type?: SearchResultType | "all";
  limit?: number;
};

function normalize(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function searchRecords(
  records: SearchRecord[],
  options: SearchOptions,
): SearchRecord[] {
  const query = normalize(options.query);

  if (!query) {
    return [];
  }

  const terms = query.split(/\s+/).filter(Boolean);

  return records
    .filter((record) => {
      return !options.type ||
        options.type === "all" ||
        record.type === options.type;
    })
    .map((record) => {
      const title = normalize(record.title);
      const text = normalize(
        `${record.searchableText} ${record.description ?? ""}`,
      );

      if (!terms.every((term) => `${title} ${text}`.includes(term))) {
        return { record, score: -1 };
      }

      let score = 0;

      if (title === query) score += 100;
      else if (title.startsWith(query)) score += 60;
      else if (title.includes(query)) score += 40;

      for (const term of terms) {
        if (title.split(/\s+/).includes(term)) score += 10;
        else if (title.includes(term)) score += 5;
        else if (text.includes(term)) score += 1;
      }

      return { record, score };
    })
    .filter((item) => item.score >= 0)
    .sort((a, b) => b.score - a.score || a.record.title.localeCompare(b.record.title))
    .slice(0, options.limit ?? 50)
    .map((item) => item.record);
}
