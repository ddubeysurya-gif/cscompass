
import fs from "node:fs";
import path from "node:path";

export type GateQuestion = {
  number: number;
  title: string;
  content: string;
};

const markdownPath = path.join(
  process.cwd(),
  "src/content/pyq-analysis/gate-2026-cs2.md"
);

export function getGateQuestions(): GateQuestion[] {
  let markdown = fs.readFileSync(markdownPath, "utf8");
  markdown = markdown.replace(/\r\n/g, "\n");

  // Repair escaped Markdown syntax left by PDF text extraction.
  markdown = markdown
    .replace(/\\\(/g, "(")
    .replace(/\\\)/g, ")")
    .replace(/\\\./g, ".");

  const regex =
    /^(?:#{1,6}\s*)?Question\s+(\d+)\s*[—–-]\s*(.+?)\s*$/gm;

  const matches = Array.from(markdown.matchAll(regex));
  const firstMatchByNumber = new Map<number, RegExpMatchArray>();

  for (const match of matches) {
    const number = Number(match[1]);
    if (!firstMatchByNumber.has(number)) {
      firstMatchByNumber.set(number, match);
    }
  }

  const headings = Array.from(firstMatchByNumber.values()).sort(
    (a, b) => Number(a[1]) - Number(b[1])
  );

  return headings.map((match, index) => {
    const number = Number(match[1]);
    const start = (match.index ?? 0) + match[0].length;
    const end =
      index + 1 < headings.length
        ? headings[index + 1].index ?? markdown.length
        : markdown.length;

    return {
      number,
      title: match[2].trim(),
      content: markdown.slice(start, end).trim(),
    };
  });
}

export function getGateQuestion(
  number: number
): GateQuestion | undefined {
  return getGateQuestions().find((question) => question.number === number);
}
