
import type {
  LearningActivityInput,
  LearningActivityType,
} from "./learning-activity-types";

interface PyqRouteDefinition {
  title: string;
  type: LearningActivityType;
}

const PYQ_LANDING_ROUTES: Record<string, PyqRouteDefinition> = {
  "/pyq/emrs": {
    title: "EMRS Previous-Year Questions",
    type: "pyq-exam",
  },
  "/pyq/gate": {
    title: "GATE Previous-Year Questions",
    type: "pyq-exam",
  },
  "/pyq/kvs": {
    title: "KVS Previous-Year Questions",
    type: "pyq-exam",
  },
  "/pyq/nvs": {
    title: "NVS Previous-Year Questions",
    type: "pyq-exam",
  },
  "/pyq/other-cs-exams": {
    title: "Other Computer Science Exams — PYQs",
    type: "pyq-exam",
  },
  "/pyq/teaching-exams": {
    title: "Teaching Exams — PYQs",
    type: "pyq-exam",
  },
  "/pyq/ugc-net": {
    title: "UGC NET Previous-Year Questions",
    type: "pyq-exam",
  },
  "/pyq/up-lt-grade": {
    title: "UP LT Grade Previous-Year Questions",
    type: "pyq-exam",
  },
  "/pyq/ugc-net/paper-i": {
    title: "UGC NET Paper I Previous-Year Questions",
    type: "pyq-paper",
  },
  "/pyq/ugc-net/paper-ii": {
    title: "UGC NET Paper II Previous-Year Questions",
    type: "pyq-paper",
  },
};

const UGC_NET_PAPER_I_SESSIONS: Record<string, string> = {
  "june-2020": "June 2020",
  "dec-2020-june-2021": "December 2020–June 2021",
  "dec-2021-june-2022": "December 2021–June 2022",
  "dec-2022": "December 2022",
};

function normalizePath(pathname: string): string {
  const withoutQuery = pathname.split("?")[0].split("#")[0];

  if (withoutQuery.length > 1) {
    return withoutQuery.replace(/\/+$/, "");
  }

  return withoutQuery;
}

function makeActivity(
  href: string,
  title: string,
  type: LearningActivityType,
): LearningActivityInput {
  return {
    id: `pyq:${href}`,
    href,
    title,
    type,
  };
}

/**
 * Returns a history entry only for an explicitly eligible PYQ destination.
 * The /pyq root and general directory pages remain excluded.
 */
export function getEligiblePyqActivity(
  pathname: string,
): LearningActivityInput | null {
  const path = normalizePath(pathname);

  const landing = PYQ_LANDING_ROUTES[path];

  if (landing) {
    return makeActivity(path, landing.title, landing.type);
  }

  const gateYearMatch = path.match(/^\/pyq\/gate\/(\d{4})$/);

  if (gateYearMatch) {
    const year = Number(gateYearMatch[1]);

    if (year >= 2007 && year <= 2026) {
      return makeActivity(
        path,
        `GATE Computer Science — ${year} Question Paper`,
        "pyq-year",
      );
    }

    return null;
  }

  const ugcNetPaperIYearMatch = path.match(
    /^\/pyq\/ugc-net\/paper-i\/(\d{4})$/,
  );

  if (ugcNetPaperIYearMatch) {
    const year = Number(ugcNetPaperIYearMatch[1]);

    if (year >= 2023 && year <= 2026) {
      return makeActivity(
        path,
        `UGC NET Paper I — ${year}`,
        "pyq-year",
      );
    }

    return null;
  }

  const ugcNetPaperISessionMatch = path.match(
    /^\/pyq\/ugc-net\/paper-i\/([a-z0-9-]+)$/,
  );

  if (ugcNetPaperISessionMatch) {
    const session = UGC_NET_PAPER_I_SESSIONS[
      ugcNetPaperISessionMatch[1]
    ];

    if (session) {
      return makeActivity(
        path,
        `UGC NET Paper I — ${session}`,
        "pyq-session",
      );
    }
  }

  return null;
}
