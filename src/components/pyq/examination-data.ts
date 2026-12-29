export type PyqDestination = {
  id: string;
  name: string;
  subjectLabel: string;
  description: string;
  image: string;
  href: string;
};

export const pyqDestinations: PyqDestination[] = [
  {
    id: "ugc-net",
    name: "UGC NET",
    subjectLabel: "Computer Science & Applications",
    description: "Explore the available papers, years and sessions.",
    image: "/assets/pyq/examinations/ugc-net/UGC NET.png",
    href: "/pyq/ugc-net",
  },
  {
    id: "gate",
    name: "GATE",
    subjectLabel: "Computer Science & Information Technology",
    description: "Explore the available papers, years and sessions.",
    image: "/assets/pyq/examinations/gate/GATE.png",
    href: "/pyq/gate",
  },
  {
    id: "kvs",
    name: "KVS",
    subjectLabel: "PGT (Computer Science)",
    description: "Explore the available papers, years and sessions.",
    image: "/assets/pyq/examinations/kvs/KVS.png",
    href: "/pyq/kvs",
  },
  {
    id: "nvs",
    name: "NVS",
    subjectLabel: "PGT (Computer Science)",
    description: "Explore the available papers, years and sessions.",
    image: "/assets/pyq/examinations/nvs/NVS.png",
    href: "/pyq/nvs",
  },
  {
    id: "emrs",
    name: "EMRS",
    subjectLabel: "TGT / PGT (Computer Science)",
    description: "Explore the available papers, years and sessions.",
    image: "/assets/pyq/examinations/emrs/EMRS.png",
    href: "/pyq/emrs",
  },
  {
    id: "up-lt-grade",
    name: "UP LT Grade",
    subjectLabel: "Computer Science — State Teaching Services",
    description: "Explore the available papers, years and sessions.",
    image: "/assets/pyq/examinations/up-lt-grade/UP LT Grade.png",
    href: "/pyq/up-lt-grade",
  },
  {
    id: "teaching-exams",
    name: "Teaching Exams",
    subjectLabel: "State PSCs & Others",
    description: "Explore teaching-service examinations and their papers.",
    image: "/assets/pyq/examinations/teaching-exams/teaching.png",
    href: "/pyq/teaching-exams",
  },
  {
    id: "other-cs-exams",
    name: "Other CS Exams",
    subjectLabel: "RRB, Universities & Research Positions",
    description: "Explore Computer Science papers across other recruitment and research examinations.",
    image: "/assets/pyq/examinations/other-cs-exams/Other CS Exams.png",
    href: "/pyq/other-cs-exams",
  },
];