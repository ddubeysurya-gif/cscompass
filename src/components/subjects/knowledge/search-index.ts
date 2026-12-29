
import {
  subjects,
} from "@/components/subjects/subject-data";

import {
  chaptersBySlug,
} from "@/components/subjects/knowledge/knowledge-catalogue";

import {
  getChapterSlug,
  getSectionSlug,
} from "@/components/subjects/knowledge/knowledge-navigation";

import {
  pyqDestinations,
} from "@/components/pyq/examination-data";

import type {
  SearchRecord,
} from "@/components/subjects/knowledge/search-types";

const subjectRecords: SearchRecord[] = subjects.map((subject) => ({
  id: `subject:${subject.slug}`,
  type: "subject",
  title: subject.name,
  searchableText: [
    subject.name,
    subject.slug,
    subject.category,
    subject.status,
  ].join(" "),
  description: subject.description,
  href: `/subjects/${subject.slug}`,
  metadata: {
    subject: subject.name,
  },
}));

const learningRecords: SearchRecord[] = subjects.flatMap((subject) => {
  const chapters = chaptersBySlug[subject.slug] ?? [];

  return chapters.flatMap((chapter): SearchRecord[] => {
    const chapterSlug = getChapterSlug(chapter);
    const chapterHref = `/subjects/${subject.slug}/${chapterSlug}`;

    const chapterRecord: SearchRecord = {
      id: `chapter:${subject.slug}:${chapterSlug}`,
      type: "learning",
      title: chapter.title,
      searchableText: [
        chapter.title,
        chapter.number,
        subject.name,
        subject.category,
      ].join(" "),
      description: `Chapter ${chapter.number} in ${subject.name}`,
      href: chapterHref,
      metadata: {
        subject: subject.name,
        chapter: chapter.title,
      },
    };

    const sectionRecords: SearchRecord[] = chapter.sections.map(
      (section) => {
        const sectionSlug = getSectionSlug(section);

        const subsectionText = (section.subsections ?? [])
          .map((subsection) =>
            `${subsection.number} ${subsection.title}`,
          )
          .join(" ");

        return {
          id: `section:${subject.slug}:${chapterSlug}:${sectionSlug}`,
          type: "learning",
          title: section.title,
          searchableText: [
            section.title,
            section.number,
            chapter.title,
            chapter.number,
            subject.name,
            subject.category,
            subsectionText,
          ].join(" "),
          description: `Section ${section.number} · ${chapter.title} · ${subject.name}`,
          href: `${chapterHref}/${sectionSlug}`,
          metadata: {
            subject: subject.name,
            chapter: chapter.title,
          },
        };
      },
    );

    return [chapterRecord, ...sectionRecords];
  });
});

const masterNoteRecords: SearchRecord[] = [];

const masterNoteDefinitions = [
  {
    subjectSlug: "computer-science-fundamentals",
    sectionId: "CSF01-T01",
    title: "Meaning, scope and objectives of computer science",
    description: "Master Note for Computer Science Fundamentals, Topic 1.1.",
    searchableText:
      "CSF01-T01 computer science meaning scope objectives fundamentals",
  },
  {
    subjectSlug: "computer-science-fundamentals",
    sectionId: "CSF01-T02",
    title: "Computing systems and their components",
    description: "Master Note for Computer Science Fundamentals, Topic 1.2.",
    searchableText:
      "CSF01-T02 computing systems components computer science fundamentals",
  },
] as const;

for (const note of masterNoteDefinitions) {
  const chapters = chaptersBySlug[note.subjectSlug] ?? [];

  for (const chapter of chapters) {
    const section = chapter.sections.find(
      (item) => item.id === note.sectionId,
    );

    if (!section) continue;

    const subject = subjects.find(
      (item) => item.slug === note.subjectSlug,
    );

    if (!subject) continue;

    masterNoteRecords.push({
      id: `master-note:${note.subjectSlug}:${note.sectionId}`,
      type: "master-note",
      title: note.title,
      searchableText: [
        note.searchableText,
        section.title,
        chapter.title,
        subject.name,
      ].join(" "),
      description: note.description,
      href: `/subjects/${subject.slug}/${getChapterSlug(chapter)}/${getSectionSlug(section)}`,
      metadata: {
        subject: subject.name,
        chapter: chapter.title,
      },
    });
  }
}

const pyqRecords: SearchRecord[] = pyqDestinations.map((destination) => ({
  id: `pyq:${destination.id}`,
  type: "pyq",
  title: destination.name,
  searchableText: [
    destination.name,
    destination.id,
    destination.subjectLabel,
    destination.description,
  ].join(" "),
  description: destination.description,
  href: destination.href,
  metadata: {
    examination: destination.name,
  },
}));

export const searchIndex: SearchRecord[] = [
  ...subjectRecords,
  ...learningRecords,
  ...masterNoteRecords,
  ...pyqRecords,
];
