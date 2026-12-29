import type { Course } from "./types";

const bcaCurriculumId = "ignou-bca-new-july-2024";
const mcaCurriculumId = "ignou-mca-new-july-2025";

const bcaSource = "ignou-bca-new-guide-2026";
const mcaSource = "ignou-mca-new-guide-2025";

function createCourses(
  curriculumId: string,
  sourceReferenceId: string,
  semester: number,
  entries: Array<[string, string, number, Course["courseType"]]>,
): Course[] {
  return entries.map(([code, title, credits, courseType], index) => ({
    id: `${curriculumId}-s${semester}-${code.toLowerCase()}`,
    curriculumId,
    academicPeriodId: `ignou-${curriculumId.includes("-bca-") ? "bca" : "mca"}-semester-${semester}`,
    code,
    title,
    credits,
    courseType,
    order: index + 1,
    sourceReferenceId,
  }));
}

export const courses: Course[] = [
  // BCA_NEW — Semester I
  ...createCourses(bcaCurriculumId, bcaSource, 1, [
    ["BEVAE-181", "Environmental Studies", 4, "theory"],
    ["BEGLA-136", "English at Work Place", 6, "theory"],
    ["BCS-111", "Computer Basics and PC Software", 4, "theory"],
    ["BCSL-013", "Computer Basics and PC Software Lab", 2, "practical"],
    ["BCS-012", "Basic Mathematics", 4, "theory"],
  ]),

  // BCA_NEW — Semester II
  ...createCourses(bcaCurriculumId, bcaSource, 2, [
    ["FEG-02", "Foundation Course in English-2", 4, "theory"],
    ["MCS-202", "Computer Organisation", 4, "theory"],
    ["MCS-203", "Operating Systems", 4, "theory"],
    ["MCSL-204", "Windows and Linux Lab", 2, "practical"],
    ["MCS-201", "Programming in C and Python", 4, "theory"],
    ["MCSL-205", "C and Python Lab", 2, "practical"],
  ]),

  // BCA_NEW — Semester III
  ...createCourses(bcaCurriculumId, bcaSource, 3, [
    ["MCS-208", "Data Structures and Algorithms", 4, "theory"],
    ["MCSL-209", "Data Structures and Algorithms Lab", 2, "practical"],
    ["MCS-207", "Database Management Systems", 4, "theory"],
    ["BCS-131", "Programming in C++", 4, "theory"],
    ["BCSL-135", "DBMS and C++ Lab", 2, "practical"],
    ["BCS-040", "Statistical Techniques", 4, "theory"],
  ]),

  // BCA_NEW — Semester IV
  ...createCourses(bcaCurriculumId, bcaSource, 4, [
    ["MCS-206", "Object Oriented Programming using Java", 4, "theory"],
    ["BCSL-146", "OOP Java Lab", 2, "practical"],
    ["BCS-053", "Web Programming", 2, "theory"],
    ["BCSL-147", "Web Programming Lab", 2, "practical"],
    ["BCS-041", "Fundamentals of Computer Networks", 4, "theory"],
    ["BCOC-131", "Financial Accounting", 6, "theory"],
  ]),

  // BCA_NEW — Semester V
  ...createCourses(bcaCurriculumId, bcaSource, 5, [
    ["BCS-151", "Introduction to Software Engineering", 4, "theory"],
    ["BCS-042", "Introduction to Algorithm Design", 2, "theory"],
    ["BCSL-159", "Algorithm Design Lab", 2, "practical"],
    ["BCOS-184", "E-Commerce", 4, "theory"],
    ["MSEI-023", "Cyber Security", 4, "theory"],
    ["BECS-184", "Data Analysis", 4, "theory"],
  ]),

  // BCA_NEW — Semester VI
  ...createCourses(bcaCurriculumId, bcaSource, 6, [
    ["BCOS-185", "Entrepreneurship", 4, "theory"],
    ["MSEI-027", "Digital Forensics", 4, "theory"],
    ["BCSP-165", "Project", 12, "project"],
  ]),

  // MCA_NEW — Semester I
  ...createCourses(mcaCurriculumId, mcaSource, 1, [
    ["MCS-211", "Design and Analysis of Algorithms", 4, "theory"],
    ["MCS-212", "Discrete Mathematics", 4, "theory"],
    ["MCS-213", "Software Engineering", 4, "theory"],
    ["MCS-214", "Professional Skills and Ethics", 2, "theory"],
    ["MCS-215", "Security and Cyber Laws", 2, "theory"],
    ["MCSL-216", "DAA and Web Design Lab", 2, "practical"],
    ["MCSL-217", "Software Engineering Lab", 2, "practical"],
  ]),

  // MCA_NEW — Semester II
  ...createCourses(mcaCurriculumId, mcaSource, 2, [
    ["MCS-218", "Data Communication and Computer Networks", 4, "theory"],
    ["MCS-219", "Object Oriented Analysis and Design", 4, "theory"],
    ["MCS-220", "Web Technologies", 4, "theory"],
    ["MCS-221", "Data Warehousing and Data Mining", 4, "theory"],
    ["MCSL-222", "OOAD and Web Technologies Lab", 2, "practical"],
    ["MCSL-223", "Computer Networks and Data Mining Lab", 2, "practical"],
  ]),

  // MCA_NEW — Semester III
  ...createCourses(mcaCurriculumId, mcaSource, 3, [
    ["MCS-224", "Artificial Intelligence and Machine Learning", 4, "theory"],
    ["MCS-225", "Accountancy and Financial Management", 4, "theory"],
    ["MCS-226", "Data Science and Big Data", 4, "theory"],
    ["MCS-227", "Cloud Computing and Internet of Things", 4, "theory"],
    ["MCSL-228", "AI and ML Lab", 2, "practical"],
    ["MCSL-229", "Cloud and Data Science Lab", 2, "practical"],
  ]),

  // MCA_NEW — Semester IV
  ...createCourses(mcaCurriculumId, mcaSource, 4, [
    ["MCS-230", "Digital Image Processing and Computer Vision", 4, "theory"],
    ["MCS-231", "Mobile Computing", 4, "theory"],
    ["MCSP-232", "Project", 12, "project"],
  ]),
];
