export type Daily5ExamId = "ugc-net" | "emrs-tgt" | "kvs-pgt" | "nvs-pgt" | "gate" | "up-lt-grade" | "up-pgt";
export type Daily5Exam = { id: Daily5ExamId; name: string; shortName: string; day: number; markingStatus: "verified" | "pending"; markingSummary: string };
export const DAILY5_EXAMS: Daily5Exam[] = [
 { id:"ugc-net", name:"UGC NET Computer Science", shortName:"UGC NET", day:1, markingStatus:"verified", markingSummary:"+2 for correct; no negative marking (December 2026 bulletin)." },
 { id:"emrs-tgt", name:"EMRS TGT Computer Science", shortName:"EMRS TGT", day:2, markingStatus:"pending", markingSummary:"Verify against the applicable EMRS recruitment notification before scoring." },
 { id:"kvs-pgt", name:"KVS PGT Computer Science", shortName:"KVS PGT", day:3, markingStatus:"verified", markingSummary:"Tier-II objective: +1 correct, −0.25 incorrect, 0 unanswered (2025 joint KVS/NVS notification)." },
 { id:"nvs-pgt", name:"NVS PGT Computer Science", shortName:"NVS PGT", day:4, markingStatus:"verified", markingSummary:"Tier-II objective: +1 correct, −0.25 incorrect, 0 unanswered (2025 joint KVS/NVS notification)." },
 { id:"gate", name:"GATE Computer Science", shortName:"GATE CS", day:5, markingStatus:"verified", markingSummary:"MCQ: −1/3 of question marks for wrong answers; MSQ/NAT: no negative marking. Marks vary." },
 { id:"up-lt-grade", name:"UP LT Grade Computer Science", shortName:"UP LT Grade", day:6, markingStatus:"pending", markingSummary:"Verify against the applicable UPPSC notification before scoring." },
 { id:"up-pgt", name:"UP PGT Computer Science", shortName:"UP PGT", day:0, markingStatus:"pending", markingSummary:"Verify against the applicable recruitment notification before scoring." }
];
export function getDaily5Exam(date = new Date()): Daily5Exam {
 const weekday = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Kolkata", weekday: "short" }).format(date);
 const day = ({ Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 } as const)[weekday as "Sun" | "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat"];
 return DAILY5_EXAMS.find(e => e.day === day) ?? DAILY5_EXAMS[0];
}
