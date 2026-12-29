
import type { Metadata } from "next";

import SearchPageClient from "./search-page-client";

export const metadata: Metadata = {
  title: "Search | CS Compass",
  description:
    "Search Computer Science subjects, chapters, sections, learning resources, and previous-year examination destinations on CS Compass.",
};

export default function SearchPage() {
  return <SearchPageClient />;
}
