import type { Daily5ExamId } from "@/lib/daily-5/config";
export type Daily5QuestionType = "mcq" | "msq" | "nat";
export type Daily5Question = {
 id: string; examId: Daily5ExamId; prompt: string; type: Daily5QuestionType;
 options?: { id: string; text: string }[]; correctOptionIds?: string[];
 correctNumericAnswer?: number; marks: number; negativeMarks: number;
 explanation: string; topic: string; sourceNote: string;
};
export type Daily5Attempt = { date: string; examId: Daily5ExamId; answers: Record<string, string[] | number | null>; submittedAt: number; score: number };
