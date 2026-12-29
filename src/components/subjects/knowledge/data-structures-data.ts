
/**
 * CS Compass — Data Structures Master Index
 * Draft 1.1
 *
 * Primary:
 * Mark Allen Weiss — Data Structures and Algorithm Analysis in C++,
 * 4th Edition.
 *
 * Supplementary:
 * Reema Thareja — Data Structures Using C,
 * 2nd Edition (2014).
 *
 * Structure:
 * DS00 — An Outline of Our Study
 * DS01–DS23 — Substantive chapters
 * Each substantive chapter ends with Chapter Last-Minute Revision.
 */

type DataStructuresSection = {
  id: string;
  number: string;
  title: string;
};

type DataStructuresChapter = {
  id: string;
  slug: string;
  number: string;
  title: string;
  sections: DataStructuresSection[];
};

const createChapter = (
  id: string,
  title: string,
  topics: string[],
): DataStructuresChapter => {
  const chapterNumber = Number(id.replace("DS", ""));

  return {
    id,
    slug: title
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, ""),
    number: String(chapterNumber),
    title,
    sections: [
      ...topics.map((topic, index) => ({
        id: `${id}-T${String(index + 1).padStart(2, "0")}`,
        number: `${chapterNumber}.${index + 1}`,
        title: topic,
      })),
      {
        id: `${id}-REV`,
        number: `${chapterNumber}.REV`,
        title: "Chapter Last-Minute Revision",
      },
    ],
  };
};

export const dataStructuresChapters: DataStructuresChapter[] = [
  // ============================================================
  // CHAPTER 0 — AN OUTLINE OF OUR STUDY
  // ============================================================

  {
    id: "DS00",
    slug: "an-outline-of-our-study",
    number: "0",
    title: "An Outline of Our Study",
    sections: [
      {
        id: "DS00-T01",
        number: "0.1",
        title: "Purpose and scope of the Data Structures subject",
      },
      {
        id: "DS00-T02",
        number: "0.2",
        title: "Relationship between data structures and algorithms",
      },
      {
        id: "DS00-T03",
        number: "0.3",
        title: "Source books, roles and C/C++ coverage approach",
      },
      {
        id: "DS00-T04",
        number: "0.4",
        title: "Learning sequence, prerequisites and implementation practice",
      },
      {
        id: "DS00-T05",
        number: "0.5",
        title: "How to use the Master Index and revision entries",
      },
    ],
  },

  // ============================================================
  // DS01 — INTRODUCTION TO DATA STRUCTURES AND ALGORITHMS
  // ============================================================

  createChapter(
    "DS01",
    "Introduction to Data Structures and Algorithms",
    [
      "Foundations, terminology, classification and ADTs",
      "Algorithms, operations and design approaches",
    ],
  ),

  // ============================================================
  // DS02 — PROGRAMMING FOUNDATIONS FOR DATA STRUCTURES
  // ============================================================

  createChapter(
    "DS02",
    "Programming Foundations for Data Structures: C and C++",
    [
      "C fundamentals, functions and control flow",
      "Pointers, pointer arithmetic and pointer arrays",
      "C++ classes, pointers, references and Big-Five",
      "Templates, function objects, vector and string",
    ],
  ),

  // ============================================================
  // DS03 — ALGORITHM ANALYSIS AND COMPLEXITY
  // ============================================================

  createChapter(
    "DS03",
    "Algorithm Analysis and Complexity",
    [
      "Mathematical foundations: exponents, logs, series and modular arithmetic",
      "Time/space complexity and running-time calculations",
      "Big-O, Omega, Theta and case analysis",
      "Amortized analysis",
    ],
  ),

  // ============================================================
  // DS04 — ARRAYS AND MULTIDIMENSIONAL ARRAYS
  // ============================================================

  createChapter(
    "DS04",
    "Arrays and Multidimensional Arrays",
    [
      "Array representation, addressing and operations",
      "Pointers and arrays; multidimensional arrays",
      "Sparse matrices and applications",
    ],
  ),

  // ============================================================
  // DS05 — STRINGS AND STRING PROCESSING
  // ============================================================

  createChapter(
    "DS05",
    "Strings and String Processing",
    [
      "C strings, input/output and operations",
      "Pointers and strings; C++ string",
    ],
  ),

  // ============================================================
  // DS06 — STRUCTURES, CLASSES, POINTERS AND DYNAMIC MEMORY
  // ============================================================

  createChapter(
    "DS06",
    "Structures, Classes, Pointers and Dynamic Memory",
    [
      "Structures, nested/array structures, functions and unions",
      "Self-referential structures and dynamic allocation",
      "C++ object lifetime, destructors and resource management",
      "Garbage collection",
    ],
  ),

  // ============================================================
  // DS07 — LINKED LISTS AND THEIR APPLICATIONS
  // ============================================================

  createChapter(
    "DS07",
    "Linked Lists and Their Applications",
    [
      "List concepts, nodes and array comparison",
      "Singly linked lists and operations",
      "Circular, doubly, header and multilinked lists",
      "Applications; STL list/vector and iterators",
    ],
  ),

  // ============================================================
  // DS08 — STACKS AND THEIR APPLICATIONS
  // ============================================================

  createChapter(
    "DS08",
    "Stacks and Their Applications",
    [
      "Stack ADT and array/linked representations",
      "Stack operations and complexity",
      "Applications: list reversal, parentheses, expressions and recursion",
    ],
  ),

  // ============================================================
  // DS09 — QUEUES, DEQUES AND PRIORITY-BASED QUEUES
  // ============================================================

  createChapter(
    "DS09",
    "Queues, Deques and Priority-Based Queues",
    [
      "Queue ADT and array/linked implementations",
      "Circular queues, deques and multiple queues",
      "Priority queues and applications",
    ],
  ),

  // ============================================================
  // DS10 — RECURSION AND RECURSIVE PROBLEM SOLVING
  // ============================================================

  createChapter(
    "DS10",
    "Recursion and Recursive Problem Solving",
    [
      "Recursion fundamentals and call behavior",
      "Backtracking and recursive applications",
      "Josephus problem",
    ],
  ),

  // ============================================================
  // DS11 — TREES: CONCEPTS, REPRESENTATIONS AND TRAVERSALS
  // ============================================================

  createChapter(
    "DS11",
    "Trees: Concepts, Representations and Traversals",
    [
      "Tree terminology, types and representations",
      "Tree traversals and reconstruction",
      "Expression, tournament and Huffman trees",
    ],
  ),

  // ============================================================
  // DS12 — BINARY SEARCH TREES
  // ============================================================

  createChapter(
    "DS12",
    "Binary Search Trees and Search Tree Operations",
    [
      "BST properties, searching, minimum and maximum",
      "Insertion, deletion, height and average-case analysis",
      "Threaded binary trees",
    ],
  ),

  // ============================================================
  // DS13 — BALANCED AND SELF-ADJUSTING SEARCH TREES
  // ============================================================

  createChapter(
    "DS13",
    "Balanced and Self-Adjusting Search Trees",
    [
      "AVL trees and rotations",
      "Red-black trees",
      "Splay trees and amortized behavior",
      "Treaps",
    ],
  ),

  // ============================================================
  // DS14 — MULTIWAY SEARCH TREES, B-TREES AND TRIES
  // ============================================================

  createChapter(
    "DS14",
    "Multiway Search Trees, B-Trees and Tries",
    [
      "M-way search trees and B-trees",
      "B+ trees and 2–3 trees",
      "Tries, suffix arrays and suffix trees",
    ],
  ),

  // ============================================================
  // DS15 — HEAPS AND PRIORITY QUEUE IMPLEMENTATIONS
  // ============================================================

  createChapter(
    "DS15",
    "Heaps and Priority Queue Implementations",
    [
      "Binary heaps and operations",
      "d-heaps and priority-queue applications",
      "Leftist, skew and binomial heaps/queues",
      "Fibonacci and pairing heaps",
    ],
  ),

  // ============================================================
  // DS16 — HASHING AND HASH TABLES
  // ============================================================

  createChapter(
    "DS16",
    "Hashing and Hash Tables",
    [
      "Hash tables, functions and methods",
      "Collision resolution: chaining and open addressing",
      "Rehashing and standard-library hash tables",
      "Perfect, cuckoo, hopscotch, universal and extendible hashing",
    ],
  ),

  // ============================================================
  // DS17 — GRAPHS: REPRESENTATIONS AND TRAVERSAL
  // ============================================================

  createChapter(
    "DS17",
    "Graphs: Representations and Traversal",
    [
      "Graph terminology and types",
      "Adjacency matrix, adjacency list and multilist",
      "BFS, DFS and traversal applications",
    ],
  ),

  // ============================================================
  // DS18 — GRAPH ALGORITHMS AND APPLICATIONS
  // ============================================================

  createChapter(
    "DS18",
    "Graph Algorithms and Applications",
    [
      "Topological sorting",
      "Shortest paths: unweighted, Dijkstra, negative edges and all-pairs",
      "Minimum spanning trees: Prim and Kruskal",
      "Connectivity, transitive closure, flow and applications",
    ],
  ),

  // ============================================================
  // DS19 — SEARCHING ALGORITHMS
  // ============================================================

  createChapter(
    "DS19",
    "Searching Algorithms",
    [
      "Linear and binary search",
      "Interpolation and jump search",
      "Selection problems and lower bounds",
    ],
  ),

  // ============================================================
  // DS20 — SORTING ALGORITHMS AND EXTERNAL SORTING
  // ============================================================

  createChapter(
    "DS20",
    "Sorting Algorithms and External Sorting",
    [
      "Sorting foundations and elementary sorts",
      "Merge, quick, heap, shell and tree sorting",
      "Lower bounds and decision trees",
      "Radix/bucket and external sorting",
    ],
  ),

  // ============================================================
  // DS21 — DISJOINT SETS AND DYNAMIC EQUIVALENCE
  // ============================================================

  createChapter(
    "DS21",
    "Disjoint Sets and Dynamic Equivalence",
    [
      "Equivalence relations and dynamic equivalence",
      "Disjoint-set representation, union and path compression",
      "Union-by-rank, complexity and applications",
    ],
  ),

  // ============================================================
  // DS22 — ALGORITHM DESIGN TECHNIQUES AND AMORTIZED ANALYSIS
  // ============================================================

  createChapter(
    "DS22",
    "Algorithm Design Techniques and Amortized Analysis",
    [
      "Greedy algorithms, scheduling and Huffman coding",
      "Divide and conquer",
      "Dynamic programming",
      "Randomized algorithms and skip lists",
      "Backtracking and NP-completeness",
      "Amortized analysis",
    ],
  ),

  // ============================================================
  // DS23 — ADVANCED DATA STRUCTURES AND SPECIALIZED APPLICATIONS
  // ============================================================

  createChapter(
    "DS23",
    "Advanced Data Structures and Specialized Applications",
    [
      "Suffix structures, k-d trees and advanced heaps",
      "C++ STL containers and associative structures",
      "File organization, indexing and file handling",
      "Memory, garbage collection and specialized sorting appendices",
    ],
  ),
];
