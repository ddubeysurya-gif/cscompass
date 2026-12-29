export type DeliveryMode = "ODL" | "Online" | "Regular";

export type AcademicPeriodType =
  | "semester"
  | "year"
  | "term"
  | "module";

export type CourseType =
  | "theory"
  | "practical"
  | "project"
  | "other";

export type VerificationStatus =
  | "draft"
  | "review"
  | "verified"
  | "published"
  | "revised"
  | "re-review";

export type MappingStatus =
  | "mapped"
  | "partially-mapped"
  | "unmapped";

export interface University {
  id: string;
  name: string;
  slug: string;
}

export interface Programme {
  id: string;
  universityId: string;
  name: string;
  slug: string;
  code: string;
  deliveryMode: DeliveryMode;
  description?: string;
}

export interface SourceReference {
  id: string;
  title: string;
  url: string;
  documentVersion?: string;
  publishedAt?: string;
  accessedAt: string;
  notes?: string;
}

export interface Curriculum {
  id: string;
  programmeId: string;
  title: string;
  version: string;
  academicSession: string;
  structureType: AcademicPeriodType;
  totalCredits: number;
  minimumDurationMonths?: number;
  maximumDurationMonths?: number;
  sourceReferenceId: string;
  verificationStatus: VerificationStatus;
  lastVerifiedAt?: string;
}

export interface AcademicPeriod {
  id: string;
  curriculumId: string;
  type: AcademicPeriodType;
  number: number;
  label: string;
  order: number;
}

export interface Course {
  id: string;
  curriculumId: string;
  academicPeriodId: string;
  code: string;
  title: string;
  credits: number;
  courseType: CourseType;
  order: number;
  sourceReferenceId?: string;
}

export interface SyllabusUnit {
  id: string;
  courseId: string;
  code?: string;
  title: string;
  order: number;
}

export interface SyllabusTopic {
  id: string;
  unitId: string;
  title: string;
  order: number;
}

export interface TopicMapping {
  id: string;
  syllabusTopicId: string;
  status: MappingStatus;
  canonicalSubjectSlug?: string;
  chapterSlug?: string;
  sectionSlug?: string;
  resourcePath?: string;
  notes?: string;
}

export interface CollegeStudiesCatalogue {
  universities: University[];
  programmes: Programme[];
  curricula: Curriculum[];
  academicPeriods: AcademicPeriod[];
  courses: Course[];
  syllabusUnits: SyllabusUnit[];
  syllabusTopics: SyllabusTopic[];
  topicMappings: TopicMapping[];
  sourceReferences: SourceReference[];
}
