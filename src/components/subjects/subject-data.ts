export type SubjectStatus = "available" | "in-development" | "planned";

export type Subject = {
  name: string;
  slug: string;
  category: string;
  description: string;
  sourceFolder: string;
  status: SubjectStatus;
  order: number;
};

export type SubjectCategory = {
  name: string;
  description: string;
  subjects: Subject[];
};

export const subjectCategories: SubjectCategory[] = [
  {
    name: "Foundations",
    description:
      "Build the mathematical, logical, and conceptual foundations needed to understand Computer Science.",
    subjects: [
      {
        name: "Computer Science Fundamentals",
        slug: "computer-science-fundamentals",
        category: "Foundations",
        description:
          "Explore the fundamental ideas, components, and principles that form the foundation of Computer Science.",
        sourceFolder: "FOC",
        status: "in-development",
        order: 1,
      },
      {
        name: "Discrete Mathematics",
        slug: "discrete-mathematics",
        category: "Foundations",
        description:
          "Build the mathematical foundations used to reason about computation, structures, logic, and algorithms.",
        sourceFolder: "Discrete Mathematics",
        status: "in-development",
        order: 2,
      },
      {
        name: "Probability & Statistics",
        slug: "probability-statistics",
        category: "Foundations",
        description:
          "Learn probability and statistical concepts used across Computer Science and data-oriented fields.",
        sourceFolder: "Probability & Statistics",
        status: "in-development",
        order: 3,
      },
      {
        name: "Digital Logic",
        slug: "digital-logic",
        category: "Foundations",
        description:
          "Understand the logical building blocks and principles behind digital computer systems.",
        sourceFolder: "Digital Logic",
        status: "in-development",
        order: 4,
      },
    ],
  },

  {
    name: "Programming",
    description:
      "Learn programming languages and the principles used to design and develop software.",
    subjects: [
      {
        name: "Programming Fundamentals",
        slug: "programming-fundamentals",
        category: "Programming",
        description:
          "Build the core programming concepts and problem-solving skills needed to write effective programs.",
        sourceFolder: "Programming Fundamental",
        status: "in-development",
        order: 5,
      },
      {
        name: "C Programming",
        slug: "c-programming",
        category: "Programming",
        description:
          "Learn programming concepts, problem solving, and system-oriented programming using C.",
        sourceFolder: "C",
        status: "in-development",
        order: 6,
      },
      {
        name: "C++ Programming",
        slug: "cpp-programming",
        category: "Programming",
        description:
          "Learn C++ programming concepts, language features, and practical problem solving.",
        sourceFolder: "C++",
        status: "in-development",
        order: 7,
      },
      {
        name: "Java Programming",
        slug: "java-programming",
        category: "Programming",
        description:
          "Learn Java programming and the language concepts used to build robust applications.",
        sourceFolder: "Java",
        status: "in-development",
        order: 8,
      },
      {
        name: "Python Programming",
        slug: "python-programming",
        category: "Programming",
        description:
          "Learn Python programming through core language concepts, practical techniques, and problem solving.",
        sourceFolder: "python",
        status: "in-development",
        order: 9,
      },
      {
        name: "Object-Oriented Programming",
        slug: "object-oriented-programming",
        category: "Programming",
        description:
          "Understand object-oriented principles, design concepts, and programming techniques.",
        sourceFolder: "Object-Oriented Programming",
        status: "in-development",
        order: 10,
      },
    ],
  },

  {
    name: "Data Structures & Algorithms",
    description:
      "Understand how data is organized and how problems are solved efficiently.",
    subjects: [
      {
        name: "Data Structures",
        slug: "data-structures",
        category: "Data Structures & Algorithms",
        description:
          "Learn how data is organized, stored, accessed, and processed efficiently.",
        sourceFolder: "Data Structure",
        status: "in-development",
        order: 11,
      },
      {
        name: "Design & Analysis of Algorithms",
        slug: "design-analysis-of-algorithms",
        category: "Data Structures & Algorithms",
        description:
          "Learn how algorithms are designed, analyzed, compared, and optimized.",
        sourceFolder: "Design & Analysis of Algorithms (DAA)",
        status: "in-development",
        order: 12,
      },
    ],
  },

  {
    name: "Computer Systems",
    description:
      "Explore how computers, operating systems, networks, and distributed systems work.",
    subjects: [
      {
        name: "Computer Organization & Architecture",
        slug: "computer-organization-architecture",
        category: "Computer Systems",
        description:
          "Understand how computer systems are structured and how their hardware components work together.",
        sourceFolder: "Computer Organization & Architecture (COA)",
        status: "in-development",
        order: 13,
      },
      {
        name: "Operating Systems",
        slug: "operating-systems",
        category: "Computer Systems",
        description:
          "Explore how operating systems manage processes, memory, files, storage, and system resources.",
        sourceFolder: "Operating System",
        status: "in-development",
        order: 14,
      },
      {
        name: "Computer Networks",
        slug: "computer-networks",
        category: "Computer Systems",
        description:
          "Understand how computers communicate, exchange data, and operate across interconnected networks.",
        sourceFolder: "Computer Networks",
        status: "in-development",
        order: 15,
      },
      {
        name: "Distributed & Cloud Computing",
        slug: "distributed-cloud-computing",
        category: "Computer Systems",
        description:
          "Explore distributed computing concepts and the technologies used to provide computing services at scale.",
        sourceFolder: "Distributed & Cloud Computing",
        status: "in-development",
        order: 16,
      },
    ],
  },

  {
    name: "Data & Database Systems",
    description:
      "Work with structured data, databases, querying, analytics, and large-scale data systems.",
    subjects: [
      {
        name: "Database Management Systems",
        slug: "database-management-systems",
        category: "Data & Database Systems",
        description:
          "Learn how data is modeled, stored, organized, queried, and managed in database systems.",
        sourceFolder: "Database Management Systems",
        status: "in-development",
        order: 17,
      },
      {
        name: "SQL",
        slug: "sql",
        category: "Data & Database Systems",
        description:
          "Learn SQL for querying, manipulating, and working with structured data.",
        sourceFolder: "SQL",
        status: "in-development",
        order: 18,
      },
      {
        name: "Data Science & Big Data",
        slug: "data-science-big-data",
        category: "Data & Database Systems",
        description:
          "Explore data-driven methods, large-scale data processing, analytics, and related techniques.",
        sourceFolder: "Data Science & Big Data",
        status: "in-development",
        order: 19,
      },
    ],
  },

  {
    name: "Theory & Computation",
    description:
      "Study computation, formal languages, automata, and the principles behind language processing.",
    subjects: [
      {
        name: "Theory of Computation",
        slug: "theory-of-computation",
        category: "Theory & Computation",
        description:
          "Study computational models, formal languages, automata, computability, and computational complexity.",
        sourceFolder: "Theory of Computation",
        status: "in-development",
        order: 20,
      },
      {
        name: "Compiler Design",
        slug: "compiler-design",
        category: "Theory & Computation",
        description:
          "Understand how programming languages are translated and processed by compiler systems.",
        sourceFolder: "Compiler Design",
        status: "in-development",
        order: 21,
      },
    ],
  },

  {
    name: "Software Engineering & Systems Analysis",
    description:
      "Learn how software and information systems are analyzed, designed, developed, and maintained.",
    subjects: [
      {
        name: "Software Engineering",
        slug: "software-engineering",
        category: "Software Engineering & Systems Analysis",
        description:
          "Learn systematic approaches to developing, testing, maintaining, and managing software systems.",
        sourceFolder: "Software Engineering",
        status: "in-development",
        order: 22,
      },
      {
        name: "Object-Oriented Analysis & Design",
        slug: "object-oriented-analysis-design",
        category: "Software Engineering & Systems Analysis",
        description:
          "Learn how software systems are analyzed and designed using object-oriented principles and models.",
        sourceFolder: "Object-Oriented Analysis & Design",
        status: "in-development",
        order: 23,
      },
      {
        name: "System Design & Analysis",
        slug: "system-design-analysis",
        category: "Software Engineering & Systems Analysis",
        description:
          "Explore methods for analyzing requirements and designing effective information systems.",
        sourceFolder: "System Design & Analysis",
        status: "in-development",
        order: 24,
      },
      {
        name: "Professional Skills, Ethics & Project Development",
        slug: "professional-skills-ethics-project-development",
        category: "Software Engineering & Systems Analysis",
        description:
          "Develop professional, ethical, and project-oriented skills needed for computing practice.",
        sourceFolder: "Professional Skills, Ethics & Project Development",
        status: "in-development",
        order: 25,
      },
    ],
  },

  {
    name: "Web & Application Technologies",
    description:
      "Explore technologies used to build websites and web-based applications.",
    subjects: [
      {
        name: "HTML",
        slug: "html",
        category: "Web & Application Technologies",
        description:
          "Learn the structure and principles used to create web pages with HTML.",
        sourceFolder: "HTML",
        status: "in-development",
        order: 26,
      },
      {
        name: "CSS",
        slug: "css",
        category: "Web & Application Technologies",
        description:
          "Learn how CSS is used to style, structure, and present web content.",
        sourceFolder: "CSS",
        status: "in-development",
        order: 27,
      },
      {
        name: "JavaScript",
        slug: "javascript",
        category: "Web & Application Technologies",
        description:
          "Learn JavaScript programming and the concepts used to create interactive web experiences.",
        sourceFolder: "JavaScript",
        status: "in-development",
        order: 28,
      },
      {
        name: "PHP",
        slug: "php",
        category: "Web & Application Technologies",
        description:
          "Learn PHP and its use in server-side web development.",
        sourceFolder: "PHP",
        status: "in-development",
        order: 29,
      },
      {
        name: "Web Technologies",
        slug: "web-technologies",
        category: "Web & Application Technologies",
        description:
          "Explore the technologies, concepts, and principles underlying web-based applications and services.",
        sourceFolder: "Web Technologies",
        status: "in-development",
        order: 30,
      },
    ],
  },

  {
    name: "Artificial Intelligence & Machine Learning",
    description:
      "Explore intelligent systems, learning methods, and computational approaches to problem solving.",
    subjects: [
      {
        name: "Artificial Intelligence & Machine Learning",
        slug: "artificial-intelligence-machine-learning",
        category: "Artificial Intelligence & Machine Learning",
        description:
          "Explore intelligent systems, machine learning methods, and computational approaches to problem solving.",
        sourceFolder: "Artificial Intelligence & Machine Learning",
        status: "in-development",
        order: 31,
      },
    ],
  },

  {
    name: "Graphics & Vision",
    description:
      "Study computer-generated visual information and computational understanding of images.",
    subjects: [
      {
        name: "Computer Graphics & Computer Vision",
        slug: "computer-graphics-computer-vision",
        category: "Graphics & Vision",
        description:
          "Explore computer-generated graphics, visual representation, image processing, and computer vision.",
        sourceFolder: "Computer Graphics & Computer Vision",
        status: "in-development",
        order: 32,
      },
    ],
  },

  {
    name: "Security & Digital Investigation",
    description:
      "Understand security, privacy, digital investigation, and protection of information and systems.",
    subjects: [
      {
        name: "Cyber Security & Information Security",
        slug: "cyber-security-information-security",
        category: "Security & Digital Investigation",
        description:
          "Learn principles and techniques for protecting information, systems, networks, and digital environments.",
        sourceFolder: "Cyber Security & Information Security",
        status: "in-development",
        order: 33,
      },
      {
        name: "Cyber Law, Ethics & Privacy",
        slug: "cyber-law-ethics-privacy",
        category: "Security & Digital Investigation",
        description:
          "Explore the legal, ethical, social, and privacy issues surrounding computing and digital technology.",
        sourceFolder: "Cyber Law, Ethics & Privacy",
        status: "in-development",
        order: 34,
      },
      {
        name: "Digital Forensics",
        slug: "digital-forensics",
        category: "Security & Digital Investigation",
        description:
          "Learn methods and principles used to investigate, preserve, and analyze digital evidence.",
        sourceFolder: "Digital Forensics",
        status: "in-development",
        order: 35,
      },
    ],
  },

  {
    name: "Mathematics, Optimization & Operations Research",
    description:
      "Apply mathematical models and optimization techniques to solve complex decision and resource problems.",
    subjects: [
      {
        name: "Optimization & Operations Research",
        slug: "optimization-operations-research",
        category: "Mathematics, Optimization & Operations Research",
        description:
          "Explore mathematical modeling, optimization, and analytical methods for solving complex decision problems.",
        sourceFolder: "Optimization & Operations Research",
        status: "in-development",
        order: 36,
      },
    ],
  },

  {
    name: "Emerging & Applied Computing",
    description:
      "Explore computing technologies and applications extending Computer Science into new domains.",
    subjects: [
      {
        name: "Internet of Things (IoT)",
        slug: "internet-of-things",
        category: "Emerging & Applied Computing",
        description:
          "Explore connected devices, IoT architectures, communication, and applications.",
        sourceFolder: "Internet of Things",
        status: "in-development",
        order: 37,
      },
      {
        name: "Mobile Computing",
        slug: "mobile-computing",
        category: "Emerging & Applied Computing",
        description:
          "Study computing and communication technologies used in mobile and wireless environments.",
        sourceFolder: "Mobile Computing",
        status: "in-development",
        order: 38,
      },
      {
        name: "E-Commerce & Digital Applications",
        slug: "e-commerce-digital-applications",
        category: "Emerging & Applied Computing",
        description:
          "Explore computing technologies and systems used to support electronic commerce and digital applications.",
        sourceFolder: "E-Commerce & Digital Applications",
        status: "in-development",
        order: 39,
      },
    ],
  },
];

export const subjects: Subject[] = subjectCategories.flatMap(
  (category) => category.subjects,
);

export function getSubjectBySlug(slug: string) {
  return subjects.find((subject) => subject.slug === slug);
}

export function getSubjectsByCategory(categoryName: string) {
  return subjects.filter((subject) => subject.category === categoryName);
}