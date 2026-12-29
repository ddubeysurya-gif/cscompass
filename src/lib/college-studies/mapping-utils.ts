
import { getSubjectBySlug } from "@/components/subjects/subject-data";

import { chaptersBySlug } from "@/components/subjects/knowledge/knowledge-catalogue";

import {
  getChapterSlug,
  getSectionSlug,
} from "@/components/subjects/knowledge/knowledge-navigation";

import type { TopicMapping } from "./types";

export interface MappingResolution {
  valid: boolean;
  resourcePath: string | null;
  error?: string;
}

/**
 * Resolve a College Studies syllabus topic mapping against
 * the existing canonical CS Compass subject catalogue.
 *
 * Supported destination levels:
 * 1. Subject
 * 2. Chapter
 * 3. Section
 *
 * This function does not create or modify learning content.
 */
export function resolveTopicMapping(
  mapping: TopicMapping,
): MappingResolution {
  // Unmapped topics must not point to learning resources.
  if (mapping.status === "unmapped") {
    if (
      mapping.canonicalSubjectSlug ||
      mapping.chapterSlug ||
      mapping.sectionSlug ||
      mapping.resourcePath
    ) {
      return {
        valid: false,
        resourcePath: null,
        error: "An unmapped topic must not contain a learning resource destination.",
      };
    }

    return {
      valid: true,
      resourcePath: null,
    };
  }

  // A section cannot exist without a chapter.
  if (mapping.sectionSlug && !mapping.chapterSlug) {
    return {
      valid: false,
      resourcePath: null,
      error: "A section mapping requires a chapter slug.",
    };
  }

  // Resolve canonical subject.
  if (!mapping.canonicalSubjectSlug) {
    return {
      valid: false,
      resourcePath: null,
      error: "A mapped topic must specify a canonical subject slug.",
    };
  }

  const subject = getSubjectBySlug(mapping.canonicalSubjectSlug);

  if (!subject) {
    return {
      valid: false,
      resourcePath: null,
      error: `Unknown canonical subject: ${mapping.canonicalSubjectSlug}`,
    };
  }

  // Subject-level destination.
  let resourcePath = `/subjects/${subject.slug}`;

  // Resolve chapter when supplied.
  if (mapping.chapterSlug) {
    const chapters = chaptersBySlug[subject.slug] ?? [];

    const chapter = chapters.find(
      (item) => getChapterSlug(item) === mapping.chapterSlug,
    );

    if (!chapter) {
      return {
        valid: false,
        resourcePath: null,
        error: `Chapter ${mapping.chapterSlug} does not exist in ${subject.slug}.`,
      };
    }

    resourcePath = `/subjects/${subject.slug}/${getChapterSlug(chapter)}`;

    // Resolve section when supplied.
    if (mapping.sectionSlug) {
      const section = chapter.sections.find(
        (item) => getSectionSlug(item) === mapping.sectionSlug,
      );

      if (!section) {
        return {
          valid: false,
          resourcePath: null,
          error: `Section ${mapping.sectionSlug} does not exist in chapter ${mapping.chapterSlug}.`,
        };
      }

      resourcePath += `/${getSectionSlug(section)}`;
    }
  }

  // Validate an explicitly stored destination.
  if (
    mapping.resourcePath &&
    mapping.resourcePath !== resourcePath
  ) {
    return {
      valid: false,
      resourcePath: null,
      error: `Stored resource path does not match the canonical path: ${resourcePath}`,
    };
  }

  return {
    valid: true,
    resourcePath,
  };
}

/**
 * Validate a collection of College Studies topic mappings.
 */
export function validateTopicMappings(
  mappings: TopicMapping[],
): string[] {
  const errors: string[] = [];

  const mappingIds = new Set<string>();
  const topicIds = new Set<string>();

  for (const mapping of mappings) {
    if (mappingIds.has(mapping.id)) {
      errors.push(`Duplicate mapping ID: ${mapping.id}`);
    }

    mappingIds.add(mapping.id);

    if (topicIds.has(mapping.syllabusTopicId)) {
      errors.push(
        `Multiple mappings found for syllabus topic: ${mapping.syllabusTopicId}`,
      );
    }

    topicIds.add(mapping.syllabusTopicId);

    const resolution = resolveTopicMapping(mapping);

    if (!resolution.valid) {
      errors.push(
        `Mapping ${mapping.id}: ${resolution.error}`,
      );
    }
  }

  return errors;
}
