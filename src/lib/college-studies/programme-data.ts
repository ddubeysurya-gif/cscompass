import type { Programme, University } from "./types";

export const universities: University[] = [
  {
    id: "ignou",
    name: "Indira Gandhi National Open University",
    slug: "ignou",
  },
];

export const programmes: Programme[] = [
  {
    id: "ignou-bca",
    universityId: "ignou",
    name: "Bachelor of Computer Applications",
    slug: "bca",
    code: "BCA_NEW",
    deliveryMode: "ODL",
    description:
      "Undergraduate programme in computer applications offered through Open and Distance Learning.",
  },
  {
    id: "ignou-mca",
    universityId: "ignou",
    name: "Master of Computer Applications",
    slug: "mca",
    code: "MCA_NEW",
    deliveryMode: "ODL",
    description:
      "Postgraduate programme in computer applications offered through Open and Distance Learning.",
  },
];
