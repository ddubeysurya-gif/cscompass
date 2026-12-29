
export type StudyNoteStatus =
  | "not-started"
  | "in-progress"
  | "draft"
  | "under-review"
  | "approved"
  | "published";

export interface StudyMaterialSource {
  id: string;
  title: string;
  documentType: "official-study-material" | "programme-guide" | "other";
  url?: string;
  filePath?: string;
  edition?: string;
  publishedAt?: string;
  accessedAt: string;
  notes?: string;
}

export interface StudyNoteTopic {
  id: string;
  title: string;
  order: number;
}

export interface StudyNoteUnit {
  id: string;
  code?: string;
  title: string;
  order: number;
  topics: StudyNoteTopic[];
  noteFilePath?: string;
  status: StudyNoteStatus;
  sourceUnitReference?: string;
}

export interface StudyNoteBlock {
  id: string;
  title: string;
  order: number;
  units: StudyNoteUnit[];
}

export interface CourseStudyNotes {
  id: string;
  universityId: string;
  programmeId: string;
  curriculumId: string;
  courseId: string;
  courseCode: string;
  sourceReferences: StudyMaterialSource[];
  blocks: StudyNoteBlock[];
  status: StudyNoteStatus;
  lastReviewedAt?: string;
  publishedAt?: string;
}

export interface StudyNotesCatalogue {
  courses: CourseStudyNotes[];
}
