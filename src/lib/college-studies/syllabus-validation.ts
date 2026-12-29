
import {
  courses,
  syllabusTopics,
  syllabusUnits,
  topicMappings,
} from "./index";

import { validateTopicMappings } from "./mapping-utils";

export interface SyllabusValidationResult {
  valid: boolean;
  errors: string[];
  summary: {
    courses: number;
    syllabusUnits: number;
    syllabusTopics: number;
    mapped: number;
    partiallyMapped: number;
    unmapped: number;
  };
}

export function validateSyllabusCatalogue(): SyllabusValidationResult {
  const errors: string[] = [];

  const courseIds = new Set(courses.map((item) => item.id));
  const unitIds = new Set<string>();
  const topicIds = new Set<string>();

  const unitOrders = new Set<string>();
  const topicOrders = new Set<string>();

  // Validate syllabus units.
  for (const unit of syllabusUnits) {
    if (unitIds.has(unit.id)) {
      errors.push(`Duplicate syllabus unit ID: ${unit.id}`);
    }

    unitIds.add(unit.id);

    if (!courseIds.has(unit.courseId)) {
      errors.push(
        `Syllabus unit ${unit.id} references unknown course ${unit.courseId}.`,
      );
    }

    if (!unit.title.trim()) {
      errors.push(`Syllabus unit ${unit.id} has an empty title.`);
    }

    if (!Number.isInteger(unit.order) || unit.order < 1) {
      errors.push(
        `Syllabus unit ${unit.id} must have a positive integer order.`,
      );
    }

    const orderKey = `${unit.courseId}:${unit.order}`;

    if (unitOrders.has(orderKey)) {
      errors.push(
        `Duplicate syllabus unit order ${unit.order} for course ${unit.courseId}.`,
      );
    }

    unitOrders.add(orderKey);
  }

  // Validate syllabus topics.
  for (const topic of syllabusTopics) {
    if (topicIds.has(topic.id)) {
      errors.push(`Duplicate syllabus topic ID: ${topic.id}`);
    }

    topicIds.add(topic.id);

    if (!unitIds.has(topic.unitId)) {
      errors.push(
        `Syllabus topic ${topic.id} references unknown unit ${topic.unitId}.`,
      );
    }

    if (!topic.title.trim()) {
      errors.push(`Syllabus topic ${topic.id} has an empty title.`);
    }

    if (!Number.isInteger(topic.order) || topic.order < 1) {
      errors.push(
        `Syllabus topic ${topic.id} must have a positive integer order.`,
      );
    }

    const orderKey = `${topic.unitId}:${topic.order}`;

    if (topicOrders.has(orderKey)) {
      errors.push(
        `Duplicate syllabus topic order ${topic.order} for unit ${topic.unitId}.`,
      );
    }

    topicOrders.add(orderKey);
  }

  // Validate topic mapping references.
  const mappedTopicIds = new Set<string>();

  for (const mapping of topicMappings) {
    if (!topicIds.has(mapping.syllabusTopicId)) {
      errors.push(
        `Mapping ${mapping.id} references unknown syllabus topic ${mapping.syllabusTopicId}.`,
      );
    }

    mappedTopicIds.add(mapping.syllabusTopicId);
  }

  // Every syllabus topic must explicitly have a mapping status.
  for (const topic of syllabusTopics) {
    if (!mappedTopicIds.has(topic.id)) {
      errors.push(
        `Syllabus topic ${topic.id} (${topic.title}) has no mapping status.`,
      );
    }
  }

  // Validate mapping IDs, duplicate topic mappings and resource paths.
  errors.push(...validateTopicMappings(topicMappings));

  const mapped = topicMappings.filter(
    (item) => item.status === "mapped",
  ).length;

  const partiallyMapped = topicMappings.filter(
    (item) => item.status === "partially-mapped",
  ).length;

  const unmapped = topicMappings.filter(
    (item) => item.status === "unmapped",
  ).length;

  return {
    valid: errors.length === 0,
    errors,
    summary: {
      courses: courses.length,
      syllabusUnits: syllabusUnits.length,
      syllabusTopics: syllabusTopics.length,
      mapped,
      partiallyMapped,
      unmapped,
    },
  };
}
