import fs from "node:fs";
import path from "node:path";

const root = path.resolve(
  "public/assets/pyq/papers/ugc-net/paper-i",
);

const cycles = [
  {
    id: "2026",
    title: "2026",
    folder: "2026",
  },
  {
    id: "2025",
    title: "2025",
    folder: "2025",
  },
  {
    id: "2024",
    title: "2024",
    folder: "2024",
  },
  {
    id: "2023",
    title: "2023",
    folder: "2023",
  },
  {
    id: "dec-2022",
    title: "Dec 2022",
    folder: "Dec 2022",
  },
  {
    id: "dec-2021-june-2022",
    title: "Dec 2021 & June 2022",
    folder:
      "Dec 2021 and June 2022 Question Papers (Combined Cycle) - Paper 1",
  },
  {
    id: "dec-2020-june-2021",
    title: "Dec 2020 & June 2021",
    folder:
      "Dec 2020 and June 2021 Question Papers (Combined Cycle) - Paper 1",
  },
  {
    id: "june-2020",
    title: "June 2020",
    folder: "June 2020",
  },
];

const monthMap = {
  jan: 0,
  january: 0,
  feb: 1,
  february: 1,
  mar: 2,
  march: 2,
  apr: 3,
  april: 3,
  may: 4,
  jun: 5,
  june: 5,
  jul: 6,
  july: 6,
  aug: 7,
  august: 7,
  sep: 8,
  sept: 8,
  september: 8,
  oct: 9,
  october: 9,
  nov: 10,
  november: 10,
  dec: 11,
  december: 11,
};

function getShift(filename) {
  if (/evening|eve/i.test(filename)) {
    return "Evening Shift";
  }

  if (/morning|mor/i.test(filename)) {
    return "Morning Shift";
  }

  return "Shift not specified";
}

function getDate(filename, cycleTitle) {
  let match = filename.match(
    /(\d{1,2})(?:st|nd|rd|th)?[- ]([A-Za-z]+)[- ](\d{4})/i,
  );

  if (match) {
    const [, day, monthText, year] = match;
    const month = monthMap[monthText.toLowerCase()];

    if (month !== undefined) {
      return new Date(Number(year), month, Number(day));
    }
  }

  match = filename.match(
    /(\d{1,2})(?:st|nd|rd|th)?[- ]([A-Za-z]+)(?:[- ]|_)/i,
  );

  if (match) {
    const [, day, monthText] = match;
    const month = monthMap[monthText.toLowerCase()];

    if (month !== undefined && /^\d{4}$/.test(cycleTitle)) {
      return new Date(
        Number(cycleTitle),
        month,
        Number(day),
      );
    }
  }

  match = filename.match(
    /(\d{1,2})-(\d{1,2})-(\d{2})/,
  );

  if (match) {
    const [, day, monthText, yearText] = match;
    const month = Number(monthText) - 1;
    const year = 2000 + Number(yearText);

    return new Date(year, month, Number(day));
  }

  return null;
}

function formatDate(date) {
  if (!date) {
    return "Date not specified";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/\.pdf$/i, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const generatedCycles = cycles.map((cycle) => {
  const folderPath = path.join(root, cycle.folder);

  if (!fs.existsSync(folderPath)) {
    throw new Error(`Missing Paper I folder: ${folderPath}`);
  }

  const files = fs
    .readdirSync(folderPath, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isFile() &&
        entry.name.toLowerCase().endsWith(".pdf"),
    )
    .map((entry) => entry.name);

  const papers = files
    .map((fileName, index) => {
      const date = getDate(fileName, cycle.title);

      return {
        id: `${slugify(fileName)}-${index + 1}`,
        date: formatDate(date),
        sortDate: date ? date.getTime() : Number.MAX_SAFE_INTEGER,
        shift: getShift(fileName),
        fileName,
        fileUrl: `/assets/pyq/papers/ugc-net/paper-i/${encodeURIComponent(
          cycle.folder,
        )}/${encodeURIComponent(fileName)}`,
      };
    })
    .sort((a, b) => {
      if (a.sortDate !== b.sortDate) {
        return a.sortDate - b.sortDate;
      }

      if (a.shift === "Morning Shift") {
        return -1;
      }

      if (b.shift === "Morning Shift") {
        return 1;
      }

      return a.fileName.localeCompare(b.fileName);
    })
    .map(({ sortDate, ...paper }) => paper);

  return {
    id: cycle.id,
    title: cycle.title,
    sourceFolder: cycle.folder,
    count: papers.length,
    papers,
  };
});

const output = `export type PaperIPaper = {
  id: string;
  date: string;
  shift: string;
  fileName: string;
  fileUrl: string;
};

export type PaperICycle = {
  id: string;
  title: string;
  sourceFolder: string;
  count: number;
  papers: PaperIPaper[];
};

export const paperICycles: PaperICycle[] = ${JSON.stringify(
  generatedCycles,
  null,
  2,
)};
`;

const outputPath = path.resolve(
  "src/components/pyq/paper-i-data.ts",
);

fs.mkdirSync(path.dirname(outputPath), {
  recursive: true,
});

fs.writeFileSync(outputPath, output, "utf8");

const total = generatedCycles.reduce(
  (sum, cycle) => sum + cycle.count,
  0,
);

console.log(
  `Generated ${generatedCycles.length} Paper I cycles and ${total} original papers.`,
);