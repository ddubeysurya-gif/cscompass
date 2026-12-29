import {
  academicPeriods,
  courses,
  curricula,
  ignouSourceReferences,
  programmes,
  universities,
} from "./index";

export interface CatalogueValidationResult {
  valid: boolean;
  errors: string[];
  summary: {
    universities: number;
    programmes: number;
    curricula: number;
    academicPeriods: number;
    courses: number;
    bcaCourses: number;
    mcaCourses: number;
    bcaCredits: number;
    mcaCredits: number;
  };
}

export function validateCollegeStudiesCatalogue(): CatalogueValidationResult {
  const errors: string[] = [];

  const universityIds = new Set(universities.map((item) => item.id));
  const programmeIds = new Set(programmes.map((item) => item.id));
  const curriculumIds = new Set(curricula.map((item) => item.id));
  const periodIds = new Set(academicPeriods.map((item) => item.id));
  const sourceIds = new Set(ignouSourceReferences.map((item) => item.id));

  const courseIds = new Set<string>();
  const courseCodes = new Set<string>();

  for (const programme of programmes) {
    if (!universityIds.has(programme.universityId)) {
      errors.push(`Programme ${programme.id} references an unknown university.`);
    }
  }

  for (const curriculum of curricula) {
    if (!programmeIds.has(curriculum.programmeId)) {
      errors.push(`Curriculum ${curriculum.id} references an unknown programme.`);
    }

    if (!sourceIds.has(curriculum.sourceReferenceId)) {
      errors.push(`Curriculum ${curriculum.id} references an unknown source.`);
    }
  }

  for (const period of academicPeriods) {
    if (!curriculumIds.has(period.curriculumId)) {
      errors.push(`Academic period ${period.id} references an unknown curriculum.`);
    }
  }

  for (const course of courses) {
    if (courseIds.has(course.id)) {
      errors.push(`Duplicate course ID: ${course.id}`);
    }
    courseIds.add(course.id);

    const codeKey = `${course.curriculumId}:${course.code}`;
    if (courseCodes.has(codeKey)) {
      errors.push(`Duplicate course code in curriculum: ${codeKey}`);
    }
    courseCodes.add(codeKey);

    if (!curriculumIds.has(course.curriculumId)) {
      errors.push(`Course ${course.id} references an unknown curriculum.`);
    }

    if (!periodIds.has(course.academicPeriodId)) {
      errors.push(`Course ${course.id} references an unknown academic period.`);
    } else {
      const period = academicPeriods.find(
        (item) => item.id === course.academicPeriodId,
      );

      if (period?.curriculumId !== course.curriculumId) {
        errors.push(`Course ${course.id} has a period from another curriculum.`);
      }
    }

    if (course.sourceReferenceId && !sourceIds.has(course.sourceReferenceId)) {
      errors.push(`Course ${course.id} references an unknown source.`);
    }
  }

  const bcaCourses = courses.filter(
    (course) => course.curriculumId === "ignou-bca-new-july-2024",
  );
  const mcaCourses = courses.filter(
    (course) => course.curriculumId === "ignou-mca-new-july-2025",
  );

  const bcaCredits = bcaCourses.reduce((sum, course) => sum + course.credits, 0);
  const mcaCredits = mcaCourses.reduce((sum, course) => sum + course.credits, 0);

  if (bcaCourses.length !== 32) {
    errors.push(`BCA course count: expected 32, found ${bcaCourses.length}.`);
  }

  if (mcaCourses.length !== 22) {
    errors.push(`MCA course count: expected 22, found ${mcaCourses.length}.`);
  }

  if (bcaCredits !== 120) {
    errors.push(`BCA credits: expected 120, found ${bcaCredits}.`);
  }

  if (mcaCredits !== 80) {
    errors.push(`MCA credits: expected 80, found ${mcaCredits}.`);
  }

  for (const period of academicPeriods) {
    const periodCourses = courses.filter(
      (course) => course.academicPeriodId === period.id,
    );
    const credits = periodCourses.reduce(
      (sum, course) => sum + course.credits,
      0,
    );

    if (credits !== 20) {
      errors.push(
        `${period.id}: expected 20 credits, found ${credits}.`,
      );
    }

    if (periodCourses.length === 0) {
      errors.push(`Academic period ${period.id} has no courses.`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    summary: {
      universities: universities.length,
      programmes: programmes.length,
      curricula: curricula.length,
      academicPeriods: academicPeriods.length,
      courses: courses.length,
      bcaCourses: bcaCourses.length,
      mcaCourses: mcaCourses.length,
      bcaCredits,
      mcaCredits,
    },
  };
}
