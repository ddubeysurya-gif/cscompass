import type { MetadataRoute } from "next";

import { subjects } from "@/components/subjects/subject-data";
import {
  chaptersBySlug,
} from "@/components/subjects/knowledge/knowledge-catalogue";
import {
  getChapterSlug,
  getSectionSlug,
} from "@/components/subjects/knowledge/knowledge-navigation";
import {
  discreteMathematicsChapters,
} from "@/components/subjects/knowledge/discrete-mathematics-data";
import {
  programmes,
  curricula,
  courses,
} from "@/lib/college-studies";
import { getGateQuestions } from "@/lib/gate-solved-paper";

const BASE_URL = "https://cscompass.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = new Set<string>();

  const add = (path: string) => {
    routes.add(path === "/" ? BASE_URL : `${BASE_URL}${path}`);
  };

  // Main public website pages
  const staticRoutes = [
    "/",
    "/college-studies",
    "/college-studies/ignou",
    "/daily-5",
    "/exams",
    "/exams/gate",
    "/exams/gate/pyq-analysis/gate-2026-cs2",
    "/exams/ugc-net",
    "/exams/ugc-net/about",
    "/exams/ugc-net/pattern",
    "/explore",
    "/learning-paths",
    "/programming",
    "/pyq",
    "/pyq/emrs",
    "/pyq/gate",
    "/pyq/kvs",
    "/pyq/nvs",
    "/pyq/other-cs-exams",
    "/pyq/teaching-exams",
    "/pyq/ugc-net",
    "/pyq/ugc-net/paper-i",
    "/pyq/ugc-net/paper-ii",
    "/pyq/up-lt-grade",
    "/resources",
    "/subjects",
  ];

  staticRoutes.forEach(add);

  // GATE PYQ year pages
  for (let year = 2007; year <= 2026; year++) {
    add(`/pyq/gate/${year}`);
  }

  // UGC NET Paper I sessions
  [
    "2023",
    "2024",
    "2025",
    "2026",
    "dec-2020-june-2021",
    "dec-2021-june-2022",
    "dec-2022",
    "june-2020",
  ].forEach((session) => {
    add(`/pyq/ugc-net/paper-i/${session}`);
  });

  // Subject landing pages, chapters and sections
  for (const subject of subjects) {
    add(`/subjects/${subject.slug}`);

    const chapters = chaptersBySlug[subject.slug] ?? [];

    for (const chapter of chapters) {
      const chapterSlug = getChapterSlug(chapter);

      add(`/subjects/${subject.slug}/${chapterSlug}`);

      for (const section of chapter.sections) {
        add(
          `/subjects/${subject.slug}/${chapterSlug}/${getSectionSlug(section)}`,
        );
      }
    }
  }

  // Special Discrete Mathematics Chapter 1 section routes
  const discreteChapter = discreteMathematicsChapters.find(
    (chapter) => chapter.number === 1,
  );

  for (const section of discreteChapter?.sections ?? []) {
    if (section.slug) {
      add(`/subjects/discrete-mathematics/chapter-1/${section.slug}`);
    }
  }

  // College Studies: IGNOU programme and course pages
  const ignouProgrammes = programmes.filter(
    (programme) => programme.universityId === "ignou",
  );

  for (const programme of ignouProgrammes) {
    add(`/college-studies/ignou/${programme.slug}`);

    const curriculum = curricula.find(
      (item) => item.programmeId === programme.id,
    );

    if (!curriculum) continue;

    const programmeCourses = courses.filter(
      (course) => course.curriculumId === curriculum.id,
    );

    for (const course of programmeCourses) {
      add(
        `/college-studies/ignou/${programme.slug}/courses/${course.code.toLowerCase()}`,
      );
    }
  }

  // GATE 2026 CS-2 individual question pages
  for (const question of getGateQuestions()) {
    add(
      `/exams/gate/pyq-analysis/gate-2026-cs2/q${question.number}`,
    );
  }

  return Array.from(routes).map((url) => ({
    url,
  }));
}
