
import type {
  CourseStudyNotes,
  StudyNotesCatalogue,
  StudyNoteBlock,
  StudyNoteUnit,
} from "./types";

import { programmes } from "../programme-data";
import { curricula } from "../curriculum-data";
import { courses } from "../course-data";
import { syllabusTopics, syllabusUnits } from "../syllabus-data";

const programme = programmes.find(
  (item) => item.id === "ignou-bca"
);

const curriculum = curricula.find(
  (item) => item.id === "ignou-bca-new-july-2024"
);

const course = courses.find(
  (item) =>
    item.id === "ignou-bca-new-july-2024-s3-mcs-207"
);

if (!programme || !curriculum || !course) {
  throw new Error("MCS-207 study-notes catalogue references are invalid.");
}

const syllabusUnitsForCourse = syllabusUnits
  .filter((unit) => unit.courseId === course.id)
  .sort((a, b) => a.order - b.order);

const units: StudyNoteUnit[] = syllabusUnitsForCourse.map((unit) => ({
  id: unit.id,
  code: unit.code,
  title: unit.title,
  order: unit.order,
  topics: syllabusTopics
    .filter((topic) => topic.unitId === unit.id)
    .sort((a, b) => a.order - b.order)
    .map((topic) => ({
      id: topic.id,
      title: topic.title,
      order: topic.order,
    })),
  noteFilePath: undefined,
  status: "not-started",
}));

const blockDefinitions = [
  { id: "block-01", title: "Block 1", firstUnit: 1, lastUnit: 4 },
  { id: "block-02", title: "Block 2", firstUnit: 5, lastUnit: 9 },
  { id: "block-03", title: "Block 3", firstUnit: 10, lastUnit: 12 },
  { id: "block-04", title: "Block 4", firstUnit: 13, lastUnit: 16 },
];

const blocks: StudyNoteBlock[] = blockDefinitions.map((definition) => ({
  id: definition.id,
  title: definition.title,
  order: Number(definition.id.slice(-2)),
  units: units.filter(
    (unit) =>
      unit.order >= definition.firstUnit &&
      unit.order <= definition.lastUnit
  ),
}));

const mcs207StudyNotes: CourseStudyNotes = {
  id: "ignou-bca-mcs-207-study-notes",
  universityId: programme.universityId,
  programmeId: programme.id,
  curriculumId: curriculum.id,
  courseId: course.id,
  courseCode: course.code,
  sourceReferences: [],
  blocks,
  status: "not-started",
};

export const studyNotesCatalogue: StudyNotesCatalogue = {
  courses: [mcs207StudyNotes],
};

export function getCourseStudyNotes(courseId: string) {
  return studyNotesCatalogue.courses.find(
    (item) => item.courseId === courseId
  );
}

export function getStudyNotesByCourseCode(courseCode: string) {
  return studyNotesCatalogue.courses.find(
    (item) => item.courseCode.toLowerCase() === courseCode.toLowerCase()
  );
}
