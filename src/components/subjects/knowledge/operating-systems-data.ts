export type KnowledgeSection = {
  number: string;
  title: string;
  description?: string;
  sourceStatus?: string;
  sourceMapping?: string;
  subsections?: KnowledgeSection[];
};

export type KnowledgeChapter = {
  number: string;
  title: string;
  sourceMapping?: string;
  sections: KnowledgeSection[];
};

export const operatingSystemsChapters: KnowledgeChapter[] = [
  {
    number: "0",
    title: "Chapter 0 — Operating Systems — Study Guide",
    sections: [
      {
        number: "OS-GUIDE",
        title: "An Outline of Our Study",
        description: "Explains the learning sequence, reference-book hierarchy, reading-to-note workflow, and use of chapter revision resources.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Operating System Concepts, 10th Edition — Use this guide before reading the chapters. Supplementary: Operating Systems: Internals and Design Principles (William Stallings) — Use this guide before reading the chapters."
      },
    ],
  },
  {
    number: "1",
    title: "Chapter 1 — Operating-System Foundations",
    sections: [
      {
        number: "OS01-T01",
        title: "What operating systems do; objectives and functions",
        description: "Primary reading: Ch. 1 §§1.1–1.2 (printed pages: 4–14). Supplementary reading: Ch. 2 §2.1; Ch. 1 §§1.1–1.2 (printed pages: 50–54; 7–11). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 1 §§1.1–1.2; Supplementary: Ch. 2 §2.1; Ch. 1 §§1.1–1.2"
      },
      {
        number: "OS01-T02",
        title: "Computer-system organization, architecture and instruction execution",
        description: "Primary reading: Ch. 1 §1.2 (printed pages: 7–14). Supplementary reading: Ch. 1 §§1.1–1.3 (printed pages: 7–14). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 1 §1.2; Supplementary: Ch. 1 §§1.1–1.3"
      },
      {
        number: "OS01-T03",
        title: "Interrupts, traps and system operation",
        description: "Primary reading: Ch. 1 §1.4 (printed pages: 21–26). Supplementary reading: Ch. 1 §1.4 (printed pages: 15–25). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 1 §1.4; Supplementary: Ch. 1 §1.4"
      },
      {
        number: "OS01-T04",
        title: "Memory hierarchy, cache and I/O communication overview",
        description: "Primary reading: Ch. 1 §§1.5–1.6 (printed pages: 26–32). Supplementary reading: Ch. 1 §§1.5–1.7 (printed pages: 26–36). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 1 §§1.5–1.6; Supplementary: Ch. 1 §§1.5–1.7"
      },
      {
        number: "OS01-T05",
        title: "Evolution, historical developments and major achievements",
        description: "Primary reading: Ch. 1 overview; Ch. 2 (printed pages: 4–54). Supplementary reading: Ch. 2 §§2.2–2.4 (printed pages: 55–79). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 1 overview; Ch. 2; Supplementary: Ch. 2 §§2.2–2.4"
      },
      {
        number: "OS01-T06",
        title: "OS families, UNIX/Linux and Windows overview",
        description: "Primary reading: Ch. 1 §§1.8–1.11 (printed pages: 35–52). Supplementary reading: Ch. 2 §§2.5–2.8 (printed pages: 80–100). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 1 §§1.8–1.11; Supplementary: Ch. 2 §§2.5–2.8"
      },
      {
        number: "OS01-R",
        title: "Chapter Last-Minute Revision",
        description: "Primary reading: No separate textbook reading; synthesize all primary chapter topics. (printed pages: —). Supplementary reading: No separate textbook reading; supplement with relevant Stallings topics. (printed pages: —). Create a concise revision resource covering key concepts, definitions, comparisons, diagrams, algorithms, examples and common misconceptions from this chapter. Coverage note: Chapter-level TOC entry; revision resource, not a textbook reading unit.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: No separate textbook reading; synthesize all primary chapter topics.; Supplementary: No separate textbook reading; supplement with relevant Stallings topics."
      },
    ],
  },
  {
    number: "2",
    title: "Chapter 2 — Operating-System Services and Structures",
    sections: [
      {
        number: "OS02-T01",
        title: "Operating-system services and user interfaces",
        description: "Primary reading: Ch. 2 §§2.1–2.2 (printed pages: 55–61). Supplementary reading: Ch. 2 §§2.1–2.2 (printed pages: 50–54; 58–63). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 2 §§2.1–2.2; Supplementary: Ch. 2 §§2.1–2.2"
      },
      {
        number: "OS02-T02",
        title: "System calls, APIs and system services",
        description: "Primary reading: Ch. 2 §§2.3–2.4 (printed pages: 62–74). Supplementary reading: Ch. 2 §§2.1–2.4 (printed pages: 50–79). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 2 §§2.3–2.4; Supplementary: Ch. 2 §§2.1–2.4"
      },
      {
        number: "OS02-T03",
        title: "Linkers, loaders and application/OS interface",
        description: "Primary reading: Ch. 2 §§2.5–2.6 (printed pages: 75–80). Supplementary reading: Ch. 7 Appendix 7A (printed pages: 338–344). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 2 §§2.5–2.6; Supplementary: Ch. 7 Appendix 7A"
      },
      {
        number: "OS02-T04",
        title: "OS design, implementation and structural approaches",
        description: "Primary reading: Ch. 2 §§2.7–2.8 (printed pages: 79–91). Supplementary reading: Ch. 4 §4.3; Ch. 2 overview (printed pages: 179–184; 50–100). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 2 §§2.7–2.8; Supplementary: Ch. 4 §4.3; Ch. 2 overview"
      },
      {
        number: "OS02-T05",
        title: "Booting, debugging and kernel data structures",
        description: "Primary reading: Ch. 2 §§2.9–2.10; Ch. 1 §1.9 (printed pages: 36–39; 92–100). Supplementary reading: Ch. 2 §§2.1–2.8 (printed pages: 50–100). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 2 §§2.9–2.10; Ch. 1 §1.9; Supplementary: Ch. 2 §§2.1–2.8"
      },
      {
        number: "OS02-R",
        title: "Chapter Last-Minute Revision",
        description: "Primary reading: No separate textbook reading; synthesize all primary chapter topics. (printed pages: —). Supplementary reading: No separate textbook reading; supplement with relevant Stallings topics. (printed pages: —). Create a concise revision resource covering key concepts, definitions, comparisons, diagrams, algorithms, examples and common misconceptions from this chapter. Coverage note: Chapter-level TOC entry; revision resource, not a textbook reading unit.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: No separate textbook reading; synthesize all primary chapter topics.; Supplementary: No separate textbook reading; supplement with relevant Stallings topics."
      },
    ],
  },
  {
    number: "3",
    title: "Chapter 3 — Processes and Process Management",
    sections: [
      {
        number: "OS03-T01",
        title: "Process concept, process states and representation",
        description: "Primary reading: Ch. 3 §3.1 (printed pages: 106–109). Supplementary reading: Ch. 3 §§3.1–3.3 (printed pages: 108–134). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 3 §3.1; Supplementary: Ch. 3 §§3.1–3.3"
      },
      {
        number: "OS03-T02",
        title: "Process scheduling and scheduling queues",
        description: "Primary reading: Ch. 3 §3.2 (printed pages: 110–115). Supplementary reading: Ch. 3 §§3.2–3.3 (printed pages: 111–134). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 3 §3.2; Supplementary: Ch. 3 §§3.2–3.3"
      },
      {
        number: "OS03-T03",
        title: "Process creation, termination and operations",
        description: "Primary reading: Ch. 3 §3.3 (printed pages: 116–122). Supplementary reading: Ch. 3 §3.4 (printed pages: 135–139). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 3 §3.3; Supplementary: Ch. 3 §3.4"
      },
      {
        number: "OS03-T04",
        title: "Process control, execution and OS control structures",
        description: "Primary reading: Ch. 3 §§3.1–3.5 (printed pages: 106–143). Supplementary reading: Ch. 3 §§3.3–3.5 (printed pages: 126–142). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 3 §§3.1–3.5; Supplementary: Ch. 3 §§3.3–3.5"
      },
      {
        number: "OS03-T05",
        title: "UNIX/Linux process management and security issues",
        description: "Primary reading: Ch. 3; Ch. 20 §20.4 (printed pages: 106–156; 786–789). Supplementary reading: Ch. 3 §§3.6–3.7 (printed pages: 143–152). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 3; Ch. 20 §20.4; Supplementary: Ch. 3 §§3.6–3.7"
      },
      {
        number: "OS03-R",
        title: "Chapter Last-Minute Revision",
        description: "Primary reading: No separate textbook reading; synthesize all primary chapter topics. (printed pages: —). Supplementary reading: No separate textbook reading; supplement with relevant Stallings topics. (printed pages: —). Create a concise revision resource covering key concepts, definitions, comparisons, diagrams, algorithms, examples and common misconceptions from this chapter. Coverage note: Chapter-level TOC entry; revision resource, not a textbook reading unit.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: No separate textbook reading; synthesize all primary chapter topics.; Supplementary: No separate textbook reading; supplement with relevant Stallings topics."
      },
    ],
  },
  {
    number: "4",
    title: "Chapter 4 — Threads and Multicore Systems",
    sections: [
      {
        number: "OS04-T01",
        title: "Threads, benefits and multithreading models",
        description: "Primary reading: Ch. 4 §§4.1–4.3 (printed pages: 160–167). Supplementary reading: Ch. 4 §4.1 (printed pages: 160–174). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 4 §§4.1–4.3; Supplementary: Ch. 4 §4.1"
      },
      {
        number: "OS04-T02",
        title: "Thread libraries, implicit threading and threading issues",
        description: "Primary reading: Ch. 4 §§4.4–4.6 (printed pages: 168–193). Supplementary reading: Ch. 4 §§4.1, 4.6 (printed pages: 160–174; 195–198). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 4 §§4.4–4.6; Supplementary: Ch. 4 §§4.1, 4.6"
      },
      {
        number: "OS04-T03",
        title: "Multicore programming and symmetric multiprocessing",
        description: "Primary reading: Ch. 4 §4.2 (printed pages: 162–165). Supplementary reading: Ch. 4 §4.2 (printed pages: 175–178). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 4 §4.2; Supplementary: Ch. 4 §4.2"
      },
      {
        number: "OS04-T04",
        title: "Microkernels and OS-specific thread/SMP implementations",
        description: "Primary reading: Ch. 4 §4.7; Ch. 2 §2.8 (printed pages: 194–196; 81–91). Supplementary reading: Ch. 4 §§4.3–4.6 (printed pages: 179–198). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 4 §4.7; Ch. 2 §2.8; Supplementary: Ch. 4 §§4.3–4.6"
      },
      {
        number: "OS04-R",
        title: "Chapter Last-Minute Revision",
        description: "Primary reading: No separate textbook reading; synthesize all primary chapter topics. (printed pages: —). Supplementary reading: No separate textbook reading; supplement with relevant Stallings topics. (printed pages: —). Create a concise revision resource covering key concepts, definitions, comparisons, diagrams, algorithms, examples and common misconceptions from this chapter. Coverage note: Chapter-level TOC entry; revision resource, not a textbook reading unit.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: No separate textbook reading; synthesize all primary chapter topics.; Supplementary: No separate textbook reading; supplement with relevant Stallings topics."
      },
    ],
  },
  {
    number: "5",
    title: "Chapter 5 — CPU Scheduling",
    sections: [
      {
        number: "OS05-T01",
        title: "Scheduling concepts, CPU-I/O burst cycle and criteria",
        description: "Primary reading: Ch. 5 §§5.1–5.2 (printed pages: 200–204). Supplementary reading: Ch. 9 §9.1 (printed pages: 406–409). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 5 §§5.1–5.2; Supplementary: Ch. 9 §9.1"
      },
      {
        number: "OS05-T02",
        title: "Preemptive and non-preemptive scheduling algorithms",
        description: "Primary reading: Ch. 5 §5.3 (printed pages: 205–216). Supplementary reading: Ch. 9 §9.2 (printed pages: 410–431). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 5 §5.3; Supplementary: Ch. 9 §9.2"
      },
      {
        number: "OS05-T03",
        title: "Thread, multiprocessor and multicore scheduling",
        description: "Primary reading: Ch. 5 §§5.4–5.5 (printed pages: 217–226). Supplementary reading: Ch. 10 §10.1 (printed pages: 452–465). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 5 §§5.4–5.5; Supplementary: Ch. 10 §10.1"
      },
      {
        number: "OS05-T04",
        title: "Real-time scheduling",
        description: "Primary reading: Ch. 5 §5.6 (printed pages: 227–233). Supplementary reading: Ch. 10 §10.2 (printed pages: 466–480). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 5 §5.6; Supplementary: Ch. 10 §10.2"
      },
      {
        number: "OS05-T05",
        title: "UNIX/Linux/Windows scheduling and algorithm evaluation",
        description: "Primary reading: Ch. 5 §§5.7–5.8; Ch. 20 §20.5 (printed pages: 234–249; 790–794). Supplementary reading: Ch. 9 §9.3; Ch. 10 §§10.3–10.5 (printed pages: 432–434; 481–489). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 5 §§5.7–5.8; Ch. 20 §20.5; Supplementary: Ch. 9 §9.3; Ch. 10 §§10.3–10.5"
      },
      {
        number: "OS05-R",
        title: "Chapter Last-Minute Revision",
        description: "Primary reading: No separate textbook reading; synthesize all primary chapter topics. (printed pages: —). Supplementary reading: No separate textbook reading; supplement with relevant Stallings topics. (printed pages: —). Create a concise revision resource covering key concepts, definitions, comparisons, diagrams, algorithms, examples and common misconceptions from this chapter. Coverage note: Chapter-level TOC entry; revision resource, not a textbook reading unit.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: No separate textbook reading; synthesize all primary chapter topics.; Supplementary: No separate textbook reading; supplement with relevant Stallings topics."
      },
    ],
  },
  {
    number: "6",
    title: "Chapter 6 — Process Synchronization and Concurrency",
    sections: [
      {
        number: "OS06-T01",
        title: "Principles of concurrency, race conditions and critical sections",
        description: "Primary reading: Ch. 6 §§6.1–6.2 (printed pages: 257–264). Supplementary reading: Ch. 5 §5.1; Appendix A (printed pages: 206–215; 744–750). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 6 §§6.1–6.2; Supplementary: Ch. 5 §5.1; Appendix A"
      },
      {
        number: "OS06-T02",
        title: "Peterson’s solution and software mutual exclusion",
        description: "Primary reading: Ch. 6 §6.3 (printed pages: 262–264). Supplementary reading: Appendix A §A.1 (printed pages: 745–750). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 6 §6.3; Supplementary: Appendix A §A.1"
      },
      {
        number: "OS06-T03",
        title: "Hardware synchronization, atomic operations and mutex locks",
        description: "Primary reading: Ch. 6 §§6.4–6.5 (printed pages: 265–271). Supplementary reading: Ch. 5 §5.2 (printed pages: 216–218). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 6 §§6.4–6.5; Supplementary: Ch. 5 §5.2"
      },
      {
        number: "OS06-T04",
        title: "Semaphores and monitors",
        description: "Primary reading: Ch. 6 §§6.6–6.7 (printed pages: 272–282). Supplementary reading: Ch. 5 §§5.3–5.4 (printed pages: 219–238). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 6 §§6.6–6.7; Supplementary: Ch. 5 §§5.3–5.4"
      },
      {
        number: "OS06-T05",
        title: "Message passing, readers-writers and synchronization problems",
        description: "Primary reading: Ch. 7 §7.1; Ch. 6 §6.6 (printed pages: 289–294; 272–275). Supplementary reading: Ch. 5 §§5.5–5.6; Appendix A (printed pages: 239–261; 751–764). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 7 §7.1; Ch. 6 §6.6; Supplementary: Ch. 5 §§5.5–5.6; Appendix A"
      },
      {
        number: "OS06-T06",
        title: "Kernel/POSIX/Java synchronization and liveness",
        description: "Primary reading: Ch. 7 §§7.2–7.5; Ch. 6 §6.8 (printed pages: 295–313; 283–285). Supplementary reading: Ch. 5 §§5.2–5.5 (printed pages: 216–244). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 7 §§7.2–7.5; Ch. 6 §6.8; Supplementary: Ch. 5 §§5.2–5.5"
      },
      {
        number: "OS06-R",
        title: "Chapter Last-Minute Revision",
        description: "Primary reading: No separate textbook reading; synthesize all primary chapter topics. (printed pages: —). Supplementary reading: No separate textbook reading; supplement with relevant Stallings topics. (printed pages: —). Create a concise revision resource covering key concepts, definitions, comparisons, diagrams, algorithms, examples and common misconceptions from this chapter. Coverage note: Chapter-level TOC entry; revision resource, not a textbook reading unit.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: No separate textbook reading; synthesize all primary chapter topics.; Supplementary: No separate textbook reading; supplement with relevant Stallings topics."
      },
    ],
  },
  {
    number: "7",
    title: "Chapter 7 — Deadlocks and Starvation",
    sections: [
      {
        number: "OS07-T01",
        title: "System model, resource allocation and deadlock characterization",
        description: "Primary reading: Ch. 8 §§8.1–8.3 (printed pages: 318–325). Supplementary reading: Ch. 6 §6.1 (printed pages: 262–271). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 8 §§8.1–8.3; Supplementary: Ch. 6 §6.1"
      },
      {
        number: "OS07-T02",
        title: "Methods for handling deadlocks and prevention",
        description: "Primary reading: Ch. 8 §§8.4–8.5 (printed pages: 326–329). Supplementary reading: Ch. 6 §6.2 (printed pages: 272–272). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 8 §§8.4–8.5; Supplementary: Ch. 6 §6.2"
      },
      {
        number: "OS07-T03",
        title: "Deadlock avoidance and safe-state reasoning",
        description: "Primary reading: Ch. 8 §8.6 (printed pages: 330–336). Supplementary reading: Ch. 6 §6.3 (printed pages: 273–278). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 8 §8.6; Supplementary: Ch. 6 §6.3"
      },
      {
        number: "OS07-T04",
        title: "Deadlock detection and recovery",
        description: "Primary reading: Ch. 8 §§8.7–8.8 (printed pages: 337–342). Supplementary reading: Ch. 6 §§6.4–6.5 (printed pages: 279–281). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 8 §§8.7–8.8; Supplementary: Ch. 6 §§6.4–6.5"
      },
      {
        number: "OS07-T05",
        title: "Starvation, dining philosophers and OS-specific concurrency mechanisms",
        description: "Primary reading: Ch. 7 §7.1; Ch. 8 (printed pages: 289–294; 318–346). Supplementary reading: Ch. 6 §§6.6–6.10 (printed pages: 282–301). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 7 §7.1; Ch. 8; Supplementary: Ch. 6 §§6.6–6.10"
      },
      {
        number: "OS07-R",
        title: "Chapter Last-Minute Revision",
        description: "Primary reading: No separate textbook reading; synthesize all primary chapter topics. (printed pages: —). Supplementary reading: No separate textbook reading; supplement with relevant Stallings topics. (printed pages: —). Create a concise revision resource covering key concepts, definitions, comparisons, diagrams, algorithms, examples and common misconceptions from this chapter. Coverage note: Chapter-level TOC entry; revision resource, not a textbook reading unit.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: No separate textbook reading; synthesize all primary chapter topics.; Supplementary: No separate textbook reading; supplement with relevant Stallings topics."
      },
    ],
  },
  {
    number: "8",
    title: "Chapter 8 — Main Memory Management",
    sections: [
      {
        number: "OS08-T01",
        title: "Memory-management requirements and background",
        description: "Primary reading: Ch. 9 §9.1 (printed pages: 349–355). Supplementary reading: Ch. 7 §7.1 (printed pages: 312–314). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 9 §9.1; Supplementary: Ch. 7 §7.1"
      },
      {
        number: "OS08-T02",
        title: "Contiguous allocation, partitions and fragmentation",
        description: "Primary reading: Ch. 9 §9.2 (printed pages: 356–359). Supplementary reading: Ch. 7 §7.2 (printed pages: 315–325). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 9 §9.2; Supplementary: Ch. 7 §7.2"
      },
      {
        number: "OS08-T03",
        title: "Paging, page tables and address translation",
        description: "Primary reading: Ch. 9 §§9.3–9.4 (printed pages: 360–375). Supplementary reading: Ch. 7 §7.3 (printed pages: 326–329). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 9 §§9.3–9.4; Supplementary: Ch. 7 §7.3"
      },
      {
        number: "OS08-T04",
        title: "Segmentation and combined memory-management approaches",
        description: "Primary reading: Ch. 9; Ch. 10 (printed pages: 349–388). Supplementary reading: Ch. 7 §7.4 (printed pages: 330–330). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 9; Ch. 10; Supplementary: Ch. 7 §7.4"
      },
      {
        number: "OS08-T05",
        title: "Swapping, memory protection and architecture examples",
        description: "Primary reading: Ch. 9 §§9.5–9.7 (printed pages: 376–383). Supplementary reading: Ch. 7 §7.5 (printed pages: 331–334). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 9 §§9.5–9.7; Supplementary: Ch. 7 §7.5"
      },
      {
        number: "OS08-R",
        title: "Chapter Last-Minute Revision",
        description: "Primary reading: No separate textbook reading; synthesize all primary chapter topics. (printed pages: —). Supplementary reading: No separate textbook reading; supplement with relevant Stallings topics. (printed pages: —). Create a concise revision resource covering key concepts, definitions, comparisons, diagrams, algorithms, examples and common misconceptions from this chapter. Coverage note: Chapter-level TOC entry; revision resource, not a textbook reading unit.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: No separate textbook reading; synthesize all primary chapter topics.; Supplementary: No separate textbook reading; supplement with relevant Stallings topics."
      },
    ],
  },
  {
    number: "9",
    title: "Chapter 9 — Virtual Memory",
    sections: [
      {
        number: "OS09-T01",
        title: "Virtual-memory concepts and demand paging",
        description: "Primary reading: Ch. 10 §§10.1–10.2 (printed pages: 389–398). Supplementary reading: Ch. 8 §§8.1–8.2 (printed pages: 345–382). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 10 §§10.1–10.2; Supplementary: Ch. 8 §§8.1–8.2"
      },
      {
        number: "OS09-T02",
        title: "Copy-on-write and page replacement algorithms",
        description: "Primary reading: Ch. 10 §§10.3–10.4 (printed pages: 399–412). Supplementary reading: Ch. 8 §§8.1–8.2 (printed pages: 345–382). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 10 §§10.3–10.4; Supplementary: Ch. 8 §§8.1–8.2"
      },
      {
        number: "OS09-T03",
        title: "Frame allocation, thrashing and memory compression",
        description: "Primary reading: Ch. 10 §§10.5–10.7 (printed pages: 413–425). Supplementary reading: Ch. 8 §§8.2–8.5 (printed pages: 365–393). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 10 §§10.5–10.7; Supplementary: Ch. 8 §§8.2–8.5"
      },
      {
        number: "OS09-T04",
        title: "Kernel memory allocation and OS-specific virtual memory",
        description: "Primary reading: Ch. 10 §§10.8–10.10 (printed pages: 426–439). Supplementary reading: Ch. 8 §§8.3–8.5 (printed pages: 383–393). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 10 §§10.8–10.10; Supplementary: Ch. 8 §§8.3–8.5"
      },
      {
        number: "OS09-T05",
        title: "Hash tables and supporting memory structures",
        description: "Primary reading: Ch. 10; Appendix material (printed pages: 389–444). Supplementary reading: Ch. 8 Appendix 8A (printed pages: 400–403). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 10; Appendix material; Supplementary: Ch. 8 Appendix 8A"
      },
      {
        number: "OS09-R",
        title: "Chapter Last-Minute Revision",
        description: "Primary reading: No separate textbook reading; synthesize all primary chapter topics. (printed pages: —). Supplementary reading: No separate textbook reading; supplement with relevant Stallings topics. (printed pages: —). Create a concise revision resource covering key concepts, definitions, comparisons, diagrams, algorithms, examples and common misconceptions from this chapter. Coverage note: Chapter-level TOC entry; revision resource, not a textbook reading unit.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: No separate textbook reading; synthesize all primary chapter topics.; Supplementary: No separate textbook reading; supplement with relevant Stallings topics."
      },
    ],
  },
  {
    number: "10",
    title: "Chapter 10 — Mass-Storage and Secondary-Storage Management",
    sections: [
      {
        number: "OS10-T01",
        title: "Mass-storage devices, HDD/NVM and device management",
        description: "Primary reading: Ch. 11 §§11.1, 11.4–11.7 (printed pages: 449–472). Supplementary reading: Ch. 11 Appendix 11A (printed pages: 540–551). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 11 §§11.1, 11.4–11.7; Supplementary: Ch. 11 Appendix 11A"
      },
      {
        number: "OS10-T02",
        title: "Disk scheduling algorithms",
        description: "Primary reading: Ch. 11 §11.2 (printed pages: 457–460). Supplementary reading: Ch. 11 §11.5 (printed pages: 507–513). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 11 §11.2; Supplementary: Ch. 11 §11.5"
      },
      {
        number: "OS10-T03",
        title: "RAID architecture and storage reliability",
        description: "Primary reading: Ch. 11 §11.8 (printed pages: 473–484). Supplementary reading: Ch. 11 §11.6 (printed pages: 514–522). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 11 §11.8; Supplementary: Ch. 11 §11.6"
      },
      {
        number: "OS10-T04",
        title: "Swap-space management and storage attachment",
        description: "Primary reading: Ch. 11 §§11.6–11.7 (printed pages: 467–472). Supplementary reading: Ch. 11 §§11.1–11.4 (printed pages: 495–506). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 11 §§11.6–11.7; Supplementary: Ch. 11 §§11.1–11.4"
      },
      {
        number: "OS10-R",
        title: "Chapter Last-Minute Revision",
        description: "Primary reading: No separate textbook reading; synthesize all primary chapter topics. (printed pages: —). Supplementary reading: No separate textbook reading; supplement with relevant Stallings topics. (printed pages: —). Create a concise revision resource covering key concepts, definitions, comparisons, diagrams, algorithms, examples and common misconceptions from this chapter. Coverage note: Chapter-level TOC entry; revision resource, not a textbook reading unit.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: No separate textbook reading; synthesize all primary chapter topics.; Supplementary: No separate textbook reading; supplement with relevant Stallings topics."
      },
    ],
  },
  {
    number: "11",
    title: "Chapter 11 — I/O Systems",
    sections: [
      {
        number: "OS11-T01",
        title: "I/O hardware, devices and application I/O interface",
        description: "Primary reading: Ch. 12 §§12.1–12.3 (printed pages: 489–507). Supplementary reading: Ch. 11 §§11.1–11.3 (printed pages: 495–503). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 12 §§12.1–12.3; Supplementary: Ch. 11 §§11.1–11.3"
      },
      {
        number: "OS11-T02",
        title: "Kernel I/O subsystem, buffering and I/O operations",
        description: "Primary reading: Ch. 12 §§12.4–12.5 (printed pages: 508–518). Supplementary reading: Ch. 11 §§11.2–11.4 (printed pages: 497–506). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 12 §§12.4–12.5; Supplementary: Ch. 11 §§11.2–11.4"
      },
      {
        number: "OS11-T03",
        title: "STREAMS, performance and OS-specific I/O",
        description: "Primary reading: Ch. 12 §§12.6–12.7; Ch. 20 §20.8 (printed pages: 519–523; 810–811). Supplementary reading: Ch. 11 §§11.8–11.10 (printed pages: 526–535). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 12 §§12.6–12.7; Ch. 20 §20.8; Supplementary: Ch. 11 §§11.8–11.10"
      },
      {
        number: "OS11-R",
        title: "Chapter Last-Minute Revision",
        description: "Primary reading: No separate textbook reading; synthesize all primary chapter topics. (printed pages: —). Supplementary reading: No separate textbook reading; supplement with relevant Stallings topics. (printed pages: —). Create a concise revision resource covering key concepts, definitions, comparisons, diagrams, algorithms, examples and common misconceptions from this chapter. Coverage note: Chapter-level TOC entry; revision resource, not a textbook reading unit.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: No separate textbook reading; synthesize all primary chapter topics.; Supplementary: No separate textbook reading; supplement with relevant Stallings topics."
      },
    ],
  },
  {
    number: "12",
    title: "Chapter 12 — File-System Interface and File Management",
    sections: [
      {
        number: "OS12-T01",
        title: "File concept, attributes, operations and access methods",
        description: "Primary reading: Ch. 13 §§13.1–13.2 (printed pages: 529–540). Supplementary reading: Ch. 12 §§12.1–12.2 (printed pages: 552–561). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 13 §§13.1–13.2; Supplementary: Ch. 12 §§12.1–12.2"
      },
      {
        number: "OS12-T02",
        title: "Directory structures and file sharing",
        description: "Primary reading: Ch. 13 §13.3 (printed pages: 541–549). Supplementary reading: Ch. 12 §§12.3–12.4 (printed pages: 562–567). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 13 §13.3; Supplementary: Ch. 12 §§12.3–12.4"
      },
      {
        number: "OS12-T03",
        title: "Protection, memory-mapped files and file-system security",
        description: "Primary reading: Ch. 13 §§13.4–13.5 (printed pages: 550–559). Supplementary reading: Ch. 12 §12.7 (printed pages: 578–579). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 13 §§13.4–13.5; Supplementary: Ch. 12 §12.7"
      },
      {
        number: "OS12-T04",
        title: "File organization, record blocking and file management",
        description: "Primary reading: Ch. 13; Ch. 14 (printed pages: 529–563). Supplementary reading: Ch. 12 §§12.1–12.6 (printed pages: 552–577). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 13; Ch. 14; Supplementary: Ch. 12 §§12.1–12.6"
      },
      {
        number: "OS12-R",
        title: "Chapter Last-Minute Revision",
        description: "Primary reading: No separate textbook reading; synthesize all primary chapter topics. (printed pages: —). Supplementary reading: No separate textbook reading; supplement with relevant Stallings topics. (printed pages: —). Create a concise revision resource covering key concepts, definitions, comparisons, diagrams, algorithms, examples and common misconceptions from this chapter. Coverage note: Chapter-level TOC entry; revision resource, not a textbook reading unit.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: No separate textbook reading; synthesize all primary chapter topics.; Supplementary: No separate textbook reading; supplement with relevant Stallings topics."
      },
    ],
  },
  {
    number: "13",
    title: "Chapter 13 — File-System Implementation and Internals",
    sections: [
      {
        number: "OS13-T01",
        title: "File-system structure and implementation",
        description: "Primary reading: Ch. 14 §§14.1–14.3 (printed pages: 564–569). Supplementary reading: Ch. 12 §§12.8–12.10 (printed pages: 580–596). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 14 §§14.1–14.3; Supplementary: Ch. 12 §§12.8–12.10"
      },
      {
        number: "OS13-T02",
        title: "Allocation methods and free-space management",
        description: "Primary reading: Ch. 14 §§14.4–14.5 (printed pages: 570–581). Supplementary reading: Ch. 12 §§12.5–12.6 (printed pages: 568–577). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 14 §§14.4–14.5; Supplementary: Ch. 12 §§12.5–12.6"
      },
      {
        number: "OS13-T03",
        title: "Efficiency, performance and recovery",
        description: "Primary reading: Ch. 14 §§14.6–14.7 (printed pages: 582–588). Supplementary reading: Ch. 12 §§12.6–12.10 (printed pages: 570–596). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 14 §§14.6–14.7; Supplementary: Ch. 12 §§12.6–12.10"
      },
      {
        number: "OS13-T04",
        title: "Mounting, partitions, sharing and virtual file systems",
        description: "Primary reading: Ch. 15 §§15.1–15.5 (printed pages: 597–604). Supplementary reading: Ch. 12 §§12.3–12.4 (printed pages: 562–567). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 15 §§15.1–15.5; Supplementary: Ch. 12 §§12.3–12.4"
      },
      {
        number: "OS13-T05",
        title: "Remote file systems, consistency semantics and NFS",
        description: "Primary reading: Ch. 15 §§15.6–15.8 (printed pages: 605–614). Supplementary reading: Ch. 16 §16.1 (related distributed context) (printed pages: 710–721). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 15 §§15.6–15.8; Supplementary: Ch. 16 §16.1 (related distributed context)"
      },
      {
        number: "OS13-R",
        title: "Chapter Last-Minute Revision",
        description: "Primary reading: No separate textbook reading; synthesize all primary chapter topics. (printed pages: —). Supplementary reading: No separate textbook reading; supplement with relevant Stallings topics. (printed pages: —). Create a concise revision resource covering key concepts, definitions, comparisons, diagrams, algorithms, examples and common misconceptions from this chapter. Coverage note: Chapter-level TOC entry; revision resource, not a textbook reading unit.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: No separate textbook reading; synthesize all primary chapter topics.; Supplementary: No separate textbook reading; supplement with relevant Stallings topics."
      },
    ],
  },
  {
    number: "14",
    title: "Chapter 14 — Security",
    sections: [
      {
        number: "OS14-T01",
        title: "Security problem, threats, attacks and assets",
        description: "Primary reading: Ch. 16 §§16.1–16.3 (printed pages: 621–636). Supplementary reading: Ch. 14 §§14.1–14.3 (printed pages: 635–646). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 16 §§16.1–16.3; Supplementary: Ch. 14 §§14.1–14.3"
      },
      {
        number: "OS14-T02",
        title: "Program threats, malicious software, viruses, worms, bots and rootkits",
        description: "Primary reading: Ch. 16 §16.2 (printed pages: 625–633). Supplementary reading: Ch. 14 §§14.4–14.6 (printed pages: 647–662). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 16 §16.2; Supplementary: Ch. 14 §§14.4–14.6"
      },
      {
        number: "OS14-T03",
        title: "Cryptography and user authentication",
        description: "Primary reading: Ch. 16 §§16.4–16.5 (printed pages: 637–652). Supplementary reading: Ch. 15 §15.1; Appendix F (printed pages: 668–674; online appendix). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 16 §§16.4–16.5; Supplementary: Ch. 15 §15.1; Appendix F"
      },
      {
        number: "OS14-T04",
        title: "Security defenses, malware defense and intrusion detection",
        description: "Primary reading: Ch. 16 §§16.6–16.7 (printed pages: 653–663). Supplementary reading: Ch. 15 §§15.3–15.6 (printed pages: 680–700). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 16 §§16.6–16.7; Supplementary: Ch. 15 §§15.3–15.6"
      },
      {
        number: "OS14-R",
        title: "Chapter Last-Minute Revision",
        description: "Primary reading: No separate textbook reading; synthesize all primary chapter topics. (printed pages: —). Supplementary reading: No separate textbook reading; supplement with relevant Stallings topics. (printed pages: —). Create a concise revision resource covering key concepts, definitions, comparisons, diagrams, algorithms, examples and common misconceptions from this chapter. Coverage note: Chapter-level TOC entry; revision resource, not a textbook reading unit.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: No separate textbook reading; synthesize all primary chapter topics.; Supplementary: No separate textbook reading; supplement with relevant Stallings topics."
      },
    ],
  },
  {
    number: "15",
    title: "Chapter 15 — Protection and Access Control",
    sections: [
      {
        number: "OS15-T01",
        title: "Protection goals, principles, rings and domains",
        description: "Primary reading: Ch. 17 §§17.1–17.4 (printed pages: 667–674). Supplementary reading: Ch. 15 §15.2 (printed pages: 675–679). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 17 §§17.1–17.4; Supplementary: Ch. 15 §15.2"
      },
      {
        number: "OS15-T02",
        title: "Access matrix, implementation and revocation",
        description: "Primary reading: Ch. 17 §§17.5–17.7 (printed pages: 675–682). Supplementary reading: Ch. 15 §15.2 (printed pages: 675–679). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 17 §§17.5–17.7; Supplementary: Ch. 15 §15.2"
      },
      {
        number: "OS15-T03",
        title: "Role-based and mandatory access control",
        description: "Primary reading: Ch. 17 §§17.8–17.9 (printed pages: 683–684). Supplementary reading: Ch. 15 §15.2 (printed pages: 675–679). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 17 §§17.8–17.9; Supplementary: Ch. 15 §15.2"
      },
      {
        number: "OS15-T04",
        title: "Capability systems and language-based protection",
        description: "Primary reading: Ch. 17 §§17.10–17.12 (printed pages: 685–695). Supplementary reading: Ch. 17 Appendix A.14 (Hydra/CAP); Appendix B (printed pages: 18–20; 765–776). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 17 §§17.10–17.12; Supplementary: Ch. 17 Appendix A.14 (Hydra/CAP); Appendix B"
      },
      {
        number: "OS15-R",
        title: "Chapter Last-Minute Revision",
        description: "Primary reading: No separate textbook reading; synthesize all primary chapter topics. (printed pages: —). Supplementary reading: No separate textbook reading; supplement with relevant Stallings topics. (printed pages: —). Create a concise revision resource covering key concepts, definitions, comparisons, diagrams, algorithms, examples and common misconceptions from this chapter. Coverage note: Chapter-level TOC entry; revision resource, not a textbook reading unit.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: No separate textbook reading; synthesize all primary chapter topics.; Supplementary: No separate textbook reading; supplement with relevant Stallings topics."
      },
    ],
  },
  {
    number: "16",
    title: "Chapter 16 — Virtual Machines and Virtualization",
    sections: [
      {
        number: "OS16-T01",
        title: "Virtual-machine overview, history, benefits and features",
        description: "Primary reading: Ch. 18 §§18.1–18.3 (printed pages: 701–706). Supplementary reading: Ch. 1 §1.7; Ch. 2 (printed pages: 34–35; 50–100). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 18 §§18.1–18.3; Supplementary: Ch. 1 §1.7; Ch. 2"
      },
      {
        number: "OS16-T02",
        title: "VM building blocks, types and implementations",
        description: "Primary reading: Ch. 18 §§18.4–18.5 (printed pages: 707–718). Supplementary reading: Ch. 2 §§2.7–2.8 (printed pages: 79–100). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 18 §§18.4–18.5; Supplementary: Ch. 2 §§2.7–2.8"
      },
      {
        number: "OS16-T03",
        title: "Virtualization and OS components; examples and research",
        description: "Primary reading: Ch. 18 §§18.6–18.8 (printed pages: 719–729). Supplementary reading: Ch. 4 §4.3 (printed pages: 179–184). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 18 §§18.6–18.8; Supplementary: Ch. 4 §4.3"
      },
      {
        number: "OS16-R",
        title: "Chapter Last-Minute Revision",
        description: "Primary reading: No separate textbook reading; synthesize all primary chapter topics. (printed pages: —). Supplementary reading: No separate textbook reading; supplement with relevant Stallings topics. (printed pages: —). Create a concise revision resource covering key concepts, definitions, comparisons, diagrams, algorithms, examples and common misconceptions from this chapter. Coverage note: Chapter-level TOC entry; revision resource, not a textbook reading unit.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: No separate textbook reading; synthesize all primary chapter topics.; Supplementary: No separate textbook reading; supplement with relevant Stallings topics."
      },
    ],
  },
  {
    number: "17",
    title: "Chapter 17 — Networks and Distributed Operating Systems",
    sections: [
      {
        number: "OS17-T01",
        title: "Distributed-system advantages, network structure and communication",
        description: "Primary reading: Ch. 19 §§19.1–19.3 (printed pages: 733–748). Supplementary reading: Ch. 16 §§16.1–16.3; online Ch. 17 (printed pages: 710–727; online). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 19 §§19.1–19.3; Supplementary: Ch. 16 §§16.1–16.3; online Ch. 17"
      },
      {
        number: "OS17-T02",
        title: "Network and distributed operating systems; design issues",
        description: "Primary reading: Ch. 19 §§19.4–19.5 (printed pages: 749–756). Supplementary reading: Ch. 16 §§16.1–16.4 (printed pages: 710–732). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 19 §§19.4–19.5; Supplementary: Ch. 16 §§16.1–16.4"
      },
      {
        number: "OS17-T03",
        title: "Distributed file systems, naming, transparency and remote access",
        description: "Primary reading: Ch. 19 §§19.6–19.9 (printed pages: 757–767). Supplementary reading: Ch. 12 remote/file topics; Ch. 16 (printed pages: 552–598; 710–742). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 19 §§19.6–19.9; Supplementary: Ch. 12 remote/file topics; Ch. 16"
      },
      {
        number: "OS17-T04",
        title: "Clusters, distributed message passing and remote procedure calls",
        description: "Primary reading: Ch. 19 (printed pages: 733–770). Supplementary reading: Ch. 16 §§16.2–16.7 (printed pages: 722–739). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 19; Supplementary: Ch. 16 §§16.2–16.7"
      },
      {
        number: "OS17-R",
        title: "Chapter Last-Minute Revision",
        description: "Primary reading: No separate textbook reading; synthesize all primary chapter topics. (printed pages: —). Supplementary reading: No separate textbook reading; supplement with relevant Stallings topics. (printed pages: —). Create a concise revision resource covering key concepts, definitions, comparisons, diagrams, algorithms, examples and common misconceptions from this chapter. Coverage note: Chapter-level TOC entry; revision resource, not a textbook reading unit.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: No separate textbook reading; synthesize all primary chapter topics.; Supplementary: No separate textbook reading; supplement with relevant Stallings topics."
      },
    ],
  },
  {
    number: "18",
    title: "Chapter 18 — Linux Operating-System Case Study",
    sections: [
      {
        number: "OS18-T01",
        title: "Linux history, design principles and kernel modules",
        description: "Primary reading: Ch. 20 §§20.1–20.3 (printed pages: 775–785). Supplementary reading: Ch. 2 §2.8; Ch. 3 §3.7 (printed pages: 94–100; 147–152). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 20 §§20.1–20.3; Supplementary: Ch. 2 §2.8; Ch. 3 §3.7"
      },
      {
        number: "OS18-T02",
        title: "Linux process management, scheduling and memory management",
        description: "Primary reading: Ch. 20 §§20.4–20.6 (printed pages: 786–802). Supplementary reading: Ch. 3 §3.7; Ch. 8 §8.4; Ch. 10 §10.3 (printed pages: 147–152; 389–390; 481–484). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 20 §§20.4–20.6; Supplementary: Ch. 3 §3.7; Ch. 8 §8.4; Ch. 10 §10.3"
      },
      {
        number: "OS18-T03",
        title: "Linux file systems, I/O, IPC, networking and security",
        description: "Primary reading: Ch. 20 §§20.7–20.11 (printed pages: 803–817). Supplementary reading: Ch. 12; Ch. 16; online Ch. 17 (printed pages: 552–598; 710–742; online). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 20 §§20.7–20.11; Supplementary: Ch. 12; Ch. 16; online Ch. 17"
      },
      {
        number: "OS18-R",
        title: "Chapter Last-Minute Revision",
        description: "Primary reading: No separate textbook reading; synthesize all primary chapter topics. (printed pages: —). Supplementary reading: No separate textbook reading; supplement with relevant Stallings topics. (printed pages: —). Create a concise revision resource covering key concepts, definitions, comparisons, diagrams, algorithms, examples and common misconceptions from this chapter. Coverage note: Chapter-level TOC entry; revision resource, not a textbook reading unit.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: No separate textbook reading; synthesize all primary chapter topics.; Supplementary: No separate textbook reading; supplement with relevant Stallings topics."
      },
    ],
  },
  {
    number: "19",
    title: "Chapter 19 — Windows Operating-System Case Study",
    sections: [
      {
        number: "OS19-T01",
        title: "Windows history, design principles and system components",
        description: "Primary reading: Ch. 21 §§21.1–21.3 (printed pages: 821–873). Supplementary reading: Ch. 2 §2.5; Ch. 4 §4.4 (printed pages: 80–89; 185–189). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 21 §§21.1–21.3; Supplementary: Ch. 2 §2.5; Ch. 4 §4.4"
      },
      {
        number: "OS19-T02",
        title: "Terminal services, file system and networking",
        description: "Primary reading: Ch. 21 §§21.4–21.6 (printed pages: 874–883). Supplementary reading: Ch. 11; Ch. 12; Ch. 16 (printed pages: 495–598; 710–742). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 21 §§21.4–21.6; Supplementary: Ch. 11; Ch. 12; Ch. 16"
      },
      {
        number: "OS19-T03",
        title: "Windows programmer interface and architecture review",
        description: "Primary reading: Ch. 21 §21.7 (printed pages: 884–894). Supplementary reading: Ch. 2 §§2.1–2.4 (printed pages: 50–79). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 21 §21.7; Supplementary: Ch. 2 §§2.1–2.4"
      },
      {
        number: "OS19-R",
        title: "Chapter Last-Minute Revision",
        description: "Primary reading: No separate textbook reading; synthesize all primary chapter topics. (printed pages: —). Supplementary reading: No separate textbook reading; supplement with relevant Stallings topics. (printed pages: —). Create a concise revision resource covering key concepts, definitions, comparisons, diagrams, algorithms, examples and common misconceptions from this chapter. Coverage note: Chapter-level TOC entry; revision resource, not a textbook reading unit.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: No separate textbook reading; synthesize all primary chapter topics.; Supplementary: No separate textbook reading; supplement with relevant Stallings topics."
      },
    ],
  },
  {
    number: "20",
    title: "Chapter 20 — Embedded Operating Systems",
    sections: [
      {
        number: "OS20-T01",
        title: "Embedded systems and their characteristics",
        description: "Primary reading: No dedicated primary chapter; related Ch. 1 and Ch. 18 (printed pages: 4–54; 701–730). Supplementary reading: Ch. 13 §§13.1–13.2 (printed pages: 602–606). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: No dedicated primary chapter; related Ch. 1 and Ch. 18; Supplementary: Ch. 13 §§13.1–13.2"
      },
      {
        number: "OS20-T02",
        title: "eCOS and TinyOS case studies",
        description: "Primary reading: No direct primary chapter (printed pages: —). Supplementary reading: Ch. 13 §§13.3–13.4 (printed pages: 607–630). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: No direct primary chapter; Supplementary: Ch. 13 §§13.3–13.4"
      },
      {
        number: "OS20-R",
        title: "Chapter Last-Minute Revision",
        description: "Primary reading: No separate textbook reading; synthesize all primary chapter topics. (printed pages: —). Supplementary reading: No separate textbook reading; supplement with relevant Stallings topics. (printed pages: —). Create a concise revision resource covering key concepts, definitions, comparisons, diagrams, algorithms, examples and common misconceptions from this chapter. Coverage note: Chapter-level TOC entry; revision resource, not a textbook reading unit.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: No separate textbook reading; synthesize all primary chapter topics.; Supplementary: No separate textbook reading; supplement with relevant Stallings topics."
      },
    ],
  },
  {
    number: "21",
    title: "Chapter 21 — Distributed Process Management",
    sections: [
      {
        number: "OS21-T01",
        title: "Process migration and distributed global states",
        description: "Primary reading: No dedicated primary chapter; related Ch. 19 (printed pages: 733–770). Supplementary reading: Online Ch. 18 §§18.1–18.2 (printed pages: online chapter; page numbers not shown in supplied TOC). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: No dedicated primary chapter; related Ch. 19; Supplementary: Online Ch. 18 §§18.1–18.2"
      },
      {
        number: "OS21-T02",
        title: "Distributed mutual exclusion and distributed deadlock",
        description: "Primary reading: Ch. 19 (distributed systems context) (printed pages: 733–770). Supplementary reading: Online Ch. 18 §§18.3–18.4 (printed pages: online chapter; page numbers not shown in supplied TOC). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 19 (distributed systems context); Supplementary: Online Ch. 18 §§18.3–18.4"
      },
      {
        number: "OS21-R",
        title: "Chapter Last-Minute Revision",
        description: "Primary reading: No separate textbook reading; synthesize all primary chapter topics. (printed pages: —). Supplementary reading: No separate textbook reading; supplement with relevant Stallings topics. (printed pages: —). Create a concise revision resource covering key concepts, definitions, comparisons, diagrams, algorithms, examples and common misconceptions from this chapter. Coverage note: Chapter-level TOC entry; revision resource, not a textbook reading unit.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: No separate textbook reading; synthesize all primary chapter topics.; Supplementary: No separate textbook reading; supplement with relevant Stallings topics."
      },
    ],
  },
  {
    number: "22",
    title: "Chapter 22 — Operating-System History and Influential Systems",
    sections: [
      {
        number: "OS22-T01",
        title: "Historical OS feature migration and early systems",
        description: "Primary reading: Ch. 1 overview (printed pages: 4–54). Supplementary reading: Appendix A §§A.1–A.15 (printed pages: 1–21). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 1 overview; Supplementary: Appendix A §§A.1–A.15"
      },
      {
        number: "OS22-T02",
        title: "Atlas, XDS-940, THE, RC 4000, CTSS and MULTICS",
        description: "Primary reading: Ch. 1 overview (printed pages: 4–54). Supplementary reading: Appendix A §§A.3–A.8 (printed pages: 9–13). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 1 overview; Supplementary: Appendix A §§A.3–A.8"
      },
      {
        number: "OS22-T03",
        title: "OS/360, TOPS-20, CP/M, MS-DOS, Macintosh, Mach and others",
        description: "Primary reading: Ch. 1 overview; Ch. 2 (printed pages: 4–100). Supplementary reading: Appendix A §§A.9–A.15 (printed pages: 13–20). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 1 overview; Ch. 2; Supplementary: Appendix A §§A.9–A.15"
      },
      {
        number: "OS22-T04",
        title: "BSD UNIX and Mach system case studies",
        description: "Primary reading: Ch. 1 §1.8; Ch. 19–20 related (printed pages: 35–54; 733–819). Supplementary reading: Appendix C; Appendix D (printed pages: 1–25). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 1 §1.8; Ch. 19–20 related; Supplementary: Appendix C; Appendix D"
      },
      {
        number: "OS22-R",
        title: "Chapter Last-Minute Revision",
        description: "Primary reading: No separate textbook reading; synthesize all primary chapter topics. (printed pages: —). Supplementary reading: No separate textbook reading; supplement with relevant Stallings topics. (printed pages: —). Create a concise revision resource covering key concepts, definitions, comparisons, diagrams, algorithms, examples and common misconceptions from this chapter. Coverage note: Chapter-level TOC entry; revision resource, not a textbook reading unit.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: No separate textbook reading; synthesize all primary chapter topics.; Supplementary: No separate textbook reading; supplement with relevant Stallings topics."
      },
    ],
  },
  {
    number: "23",
    title: "Chapter 23 — Supplementary Topics, Projects and Further Study",
    sections: [
      {
        number: "OS23-T01",
        title: "Concurrency supplementary topics and programming models",
        description: "Primary reading: Ch. 6–7 (printed pages: 257–315). Supplementary reading: Appendix A; Appendix H (BACI) (printed pages: 744–764; online appendix). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 6–7; Supplementary: Appendix A; Appendix H (BACI)"
      },
      {
        number: "OS23-T02",
        title: "Object-oriented design and CORBA context",
        description: "Primary reading: Ch. 2; Ch. 19 (printed pages: 55–105; 733–770). Supplementary reading: Appendix B (printed pages: 765–776). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 2; Ch. 19; Supplementary: Appendix B"
      },
      {
        number: "OS23-T03",
        title: "OS programming, simulation, research and documentation projects",
        description: "Primary reading: Practice exercises and projects across chapters (printed pages: chapter-specific). Supplementary reading: Appendix C (printed pages: 777–784). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Practice exercises and projects across chapters; Supplementary: Appendix C"
      },
      {
        number: "OS23-T04",
        title: "Networking, sockets and protocol architecture for OS context",
        description: "Primary reading: Ch. 19 (printed pages: 733–770). Supplementary reading: Online Ch. 17; Appendix I (printed pages: online; 1–? (TOC does not show page spans)). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 19; Supplementary: Online Ch. 17; Appendix I"
      },
      {
        number: "OS23-T05",
        title: "Standards, cryptographic algorithms and reference material",
        description: "Primary reading: Ch. 16–17 (printed pages: 621–697). Supplementary reading: Online Appendices D–I (printed pages: online appendices). Read the primary source first. Use the supplementary source to deepen, compare implementations, and fill coverage gaps. Make notes using the topic ID; verify estimated page endpoints against the full chapter. Coverage note: Page ranges are based on supplied TOC section starts; some endpoints are estimates. 'Online' or '—' means the supplied TOC did not provide a printed page range or direct coverage.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: Ch. 16–17; Supplementary: Online Appendices D–I"
      },
      {
        number: "OS23-R",
        title: "Chapter Last-Minute Revision",
        description: "Primary reading: No separate textbook reading; synthesize all primary chapter topics. (printed pages: —). Supplementary reading: No separate textbook reading; supplement with relevant Stallings topics. (printed pages: —). Create a concise revision resource covering key concepts, definitions, comparisons, diagrams, algorithms, examples and common misconceptions from this chapter. Coverage note: Chapter-level TOC entry; revision resource, not a textbook reading unit.",
        sourceStatus: "To be developed",
        sourceMapping: "Primary: No separate textbook reading; synthesize all primary chapter topics.; Supplementary: No separate textbook reading; supplement with relevant Stallings topics."
      },
    ],
  },
];
