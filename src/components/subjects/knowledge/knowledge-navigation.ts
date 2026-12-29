export type NavigationSection = {
  id?: string;
  number: string | number;
  title: string;
  slug?: string;
  subsections?: NavigationSection[];
  readingGroups?: {
    name: string;
    coverage: string;
    sourceMapping: string;
    groupNumber?: number | string | null;
  }[];
};

export type NavigationChapter = {
  number: string | number;
  title: string;
  slug?: string;
  sections: NavigationSection[];
};

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getChapterSlug(
  chapter: NavigationChapter,
): string {
  if (chapter.slug) {
    return chapter.slug;
  }

  return `chapter-${chapter.number}-${slugify(chapter.title)}`;
}

export function getSectionSlug(
  section: NavigationSection,
): string {
  if (section.slug) {
    return section.slug;
  }

  return `${String(section.number).replace(/\./g, "-")}-${slugify(
    section.title,
  )}`;
}