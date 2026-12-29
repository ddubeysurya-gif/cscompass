
/**
 * CS Compass — Design & Analysis of Algorithms
 * Website navigation derived from the approved Consolidated Master Index Draft 1.0.
 *
 * Each Detailed Master Index reading group is rendered as an individual topic card.
 * Source mappings and coverage descriptions are intentionally not rendered here.
 * DAA00 is the subject orientation; DAA01–DAA27 are substantive chapters.
 * Each substantive chapter retains its T99 revision card.
 */

type DAASection = {
  id: string;
  number: string;
  title: string;
};

type DAAChapter = {
  id: string;
  slug: string;
  number: string;
  title: string;
  sections: DAASection[];
};

type DAATopic = {
  title: string;
};

const createDAAChapter = (
  id: string,
  number: string,
  title: string,
  topics: DAATopic[],
): DAAChapter => ({
  id,
  slug: title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, ""),
  number,
  title,
  sections: [
    ...topics.map((topic, index) => ({
      id: `${id}-T01-G${String(index + 1).padStart(2, "0")}`,
      number: `${number}.${index + 1}`,
      title: topic.title,
    })),
    {
      id: `${id}-T99`,
      number: `${number}-R`,
      title: "Chapter Last-Minute Revision",
    },
  ],
});

export const designAnalysisAlgorithmsChapters: DAAChapter[] = [
  {
    id: "DAA00",
    slug: "an-outline-of-our-study",
    number: "0",
    title: "An Outline of Our Study",
    sections: [
      {
        id: "DAA00-T00",
        number: "0",
        title: "An Outline of Our Study",
      },
    ],
  },

  // CHAPTER 1
  createDAAChapter(
    "DAA01",
    "1",
    "Introduction to Algorithms and Algorithm Specification",
    [
      { title: "Understanding algorithms" },
      { title: "Algorithm specification" },
      { title: "Pseudocode" },
      { title: "Recursive algorithms" },
      { title: "Representative problems" },
    ],
  ),

  // CHAPTER 2
  createDAAChapter(
    "DAA02",
    "2",
    "Mathematical Foundations and Discrete Mathematics",
    [
      { title: "Sets and relations" },
      { title: "Functions" },
      { title: "Graphs and trees" },
      { title: "Summations" },
      { title: "Counting and probability" },
      { title: "Matrices" },
      { title: "Probability foundations" },
    ],
  ),

  // CHAPTER 3
  createDAAChapter(
    "DAA03",
    "3",
    "Algorithm Analysis and Asymptotic Notation",
    [
      { title: "Algorithm analysis" },
      { title: "Complexity measures" },
      { title: "Growth of functions" },
      { title: "Asymptotic notation" },
      { title: "Practical performance" },
      { title: "Implementation and analysis" },
    ],
  ),

  // CHAPTER 4
  createDAAChapter(
    "DAA04",
    "4",
    "Probabilistic Analysis and Randomized Algorithms",
    [
      { title: "Probability foundations" },
      { title: "Probabilistic analysis" },
      { title: "Randomized algorithms" },
      { title: "Randomized examples" },
      { title: "Applications" },
    ],
  ),

  // CHAPTER 5
  createDAAChapter(
    "DAA05",
    "5",
    "Divide-and-Conquer and Recurrence Relations",
    [
      { title: "General method" },
      { title: "Recurrence relations" },
      { title: "Recurrence-solving methods" },
      { title: "Merge sort and binary search" },
      { title: "Maximum and minimum" },
      { title: "Maximum subarray" },
      { title: "Matrix multiplication" },
      { title: "Other applications" },
    ],
  ),

  // CHAPTER 6
  createDAAChapter(
    "DAA06",
    "6",
    "Sorting, Searching and Order Statistics",
    [
      { title: "Elementary sorting" },
      { title: "Heap-based sorting" },
      { title: "Quicksort" },
      { title: "Merge sort" },
      { title: "Linear-time sorting" },
      { title: "Sorting lower bounds" },
      { title: "Searching" },
      { title: "Minimum and maximum" },
      { title: "Order statistics" },
    ],
  ),

  // CHAPTER 7
  createDAAChapter(
    "DAA07",
    "7",
    "Data Structures and Their Applications",
    [
      { title: "Elementary structures" },
      { title: "Trees" },
      { title: "Dictionaries" },
      { title: "Binary search trees" },
      { title: "Hash tables" },
      { title: "Balanced search trees" },
      { title: "Augmented structures" },
    ],
  ),

  // CHAPTER 8
  createDAAChapter(
    "DAA08",
    "8",
    "Advanced Data Structures and Amortized Analysis",
    [
      { title: "Amortized analysis" },
      { title: "B-trees" },
      { title: "Fibonacci heaps" },
      { title: "van Emde Boas trees" },
      { title: "Disjoint sets" },
      { title: "Union-find analysis" },
    ],
  ),

  // CHAPTER 9
  createDAAChapter(
    "DAA09",
    "9",
    "Greedy Algorithms",
    [
      { title: "Greedy method" },
      { title: "Scheduling" },
      { title: "Knapsack" },
      { title: "Exchange arguments" },
      { title: "Huffman coding" },
      { title: "Matroids" },
      { title: "Other applications" },
      { title: "Arborescences" },
    ],
  ),

  // CHAPTER 10
  createDAAChapter(
    "DAA10",
    "10",
    "Dynamic Programming",
    [
      { title: "General method" },
      { title: "Rod cutting" },
      { title: "Matrix-chain multiplication" },
      { title: "Sequence problems" },
      { title: "Search-tree optimization" },
      { title: "Scheduling and least squares" },
      { title: "Graph problems" },
      { title: "Other optimization problems" },
      { title: "Further applications" },
    ],
  ),

  // CHAPTER 11
  createDAAChapter(
    "DAA11",
    "11",
    "Graph Representations and Traversal",
    [
      { title: "Graph foundations" },
      { title: "Graph connectivity" },
      { title: "Breadth-first search" },
      { title: "Depth-first search" },
      { title: "Tree traversal" },
      { title: "Topological ordering" },
      { title: "Components" },
      { title: "Applications" },
    ],
  ),

  // CHAPTER 12
  createDAAChapter(
    "DAA12",
    "12",
    "Minimum Spanning Trees and Clustering",
    [
      { title: "MST foundations" },
      { title: "Growing an MST" },
      { title: "Prim's algorithm" },
      { title: "Kruskal's algorithm" },
      { title: "Clustering" },
      { title: "Related methods" },
    ],
  ),

  // CHAPTER 13
  createDAAChapter(
    "DAA13",
    "13",
    "Shortest-Path Algorithms",
    [
      { title: "Foundations" },
      { title: "Single-source algorithms" },
      { title: "Difference constraints" },
      { title: "Proofs" },
      { title: "All-pairs algorithms" },
      { title: "General weights" },
      { title: "Applications" },
    ],
  ),

  // CHAPTER 14
  createDAAChapter(
    "DAA14",
    "14",
    "Network Flow and Matching Algorithms",
    [
      { title: "Flow foundations" },
      { title: "Ford–Fulkerson" },
      { title: "Maximum flow and minimum cut" },
      { title: "Augmenting paths" },
      { title: "Push-relabel" },
      { title: "Matching" },
      { title: "Applications" },
      { title: "Cost extensions" },
    ],
  ),

  // CHAPTER 15
  createDAAChapter(
    "DAA15",
    "15",
    "Backtracking and State-Space Search",
    [
      { title: "General method" },
      { title: "8-Queens" },
      { title: "Sum of subsets" },
      { title: "Graph coloring" },
      { title: "Hamiltonian cycles" },
      { title: "Knapsack" },
    ],
  ),

  // CHAPTER 16
  createDAAChapter(
    "DAA16",
    "16",
    "Branch-and-Bound Algorithms",
    [
      { title: "General method" },
      { title: "Search strategies" },
      { title: "15-puzzle" },
      { title: "Control abstractions" },
      { title: "Assignment problem" },
      { title: "Traveling salesperson" },
      { title: "0/1 knapsack" },
    ],
  ),

  // CHAPTER 17
  createDAAChapter(
    "DAA17",
    "17",
    "Computational Geometry",
    [
      { title: "Geometric foundations" },
      { title: "Line-segment properties" },
      { title: "Determining segment intersections" },
      { title: "Finding convex hulls" },
      { title: "Closest pair" },
      { title: "Lower-bound example" },
    ],
  ),

  // CHAPTER 18
  createDAAChapter(
    "DAA18",
    "18",
    "String Algorithms and Sequence Processing",
    [
      { title: "String matching foundations" },
      { title: "Rabin–Karp" },
      { title: "Finite automata" },
      { title: "Knuth–Morris–Pratt" },
      { title: "String editing" },
      { title: "Sequence alignment" },
    ],
  ),

  // CHAPTER 19
  createDAAChapter(
    "DAA19",
    "19",
    "Algebraic Algorithms and Number Theory",
    [
      { title: "Polynomial foundations" },
      { title: "DFT and FFT" },
      { title: "Efficient FFT" },
      { title: "Polynomial evaluation" },
      { title: "Modular arithmetic" },
      { title: "Number-theoretic foundations" },
      { title: "Modular equations" },
      { title: "Cryptographic algorithms" },
    ],
  ),

  // CHAPTER 20
  createDAAChapter(
    "DAA20",
    "20",
    "Matrix Operations and Linear Algebra Algorithms",
    [
      { title: "Matrix foundations" },
      { title: "Linear systems" },
      { title: "Matrix inversion" },
      { title: "Special matrices" },
      { title: "Least squares" },
      { title: "Lower-bound examples" },
    ],
  ),

  // CHAPTER 21
  createDAAChapter(
    "DAA21",
    "21",
    "Linear Programming and Optimization",
    [
      { title: "Foundations" },
      { title: "Formulation" },
      { title: "Simplex" },
      { title: "Duality" },
      { title: "Feasible solutions" },
      { title: "LP approximation applications" },
    ],
  ),

  // CHAPTER 22
  createDAAChapter(
    "DAA22",
    "22",
    "Lower-Bound Theory and Algorithmic Optimality",
    [
      { title: "Comparison trees" },
      { title: "Ordered searching" },
      { title: "Sorting and selection" },
      { title: "Oracles and adversaries" },
      { title: "Merging and selection examples" },
      { title: "State-space method" },
      { title: "Reductions" },
      { title: "Further examples" },
      { title: "Algebraic lower bounds" },
      { title: "Parallel lower bounds" },
    ],
  ),

  // CHAPTER 23
  createDAAChapter(
    "DAA23",
    "23",
    "NP-Hardness, NP-Completeness and Computational Intractability",
    [
      { title: "Polynomial-time foundations" },
      { title: "Verification and certificates" },
      { title: "Nondeterminism and classes" },
      { title: "Reductions" },
      { title: "Cook's theorem" },
      { title: "NP-completeness proofs" },
      { title: "NP-complete problems" },
      { title: "Complexity classification" },
      { title: "PSPACE" },
      { title: "Extending tractability" },
    ],
  ),

  // CHAPTER 24
  createDAAChapter(
    "DAA24",
    "24",
    "Approximation Algorithms",
    [
      { title: "Foundations" },
      { title: "Vertex cover" },
      { title: "Traveling salesperson" },
      { title: "Set cover" },
      { title: "Scheduling and load balancing" },
      { title: "Center selection" },
      { title: "Disjoint paths" },
      { title: "LP-based approximation" },
      { title: "Knapsack approximation" },
      { title: "Approximation schemes" },
      { title: "Other methods" },
      { title: "Randomized approximation" },
    ],
  ),

  // CHAPTER 25
  createDAAChapter(
    "DAA25",
    "25",
    "Local Search and Heuristic Optimization",
    [
      { title: "Optimization landscape" },
      { title: "Simulated annealing" },
      { title: "Neural-network application" },
      { title: "Maximum cut" },
      { title: "Neighborhood design" },
      { title: "Classification" },
      { title: "Game-theoretic application" },
    ],
  ),

  // CHAPTER 26
  createDAAChapter(
    "DAA26",
    "26",
    "Parallel and Multithreaded Algorithms",
    [
      { title: "Multithreading" },
      { title: "Parallel applications" },
      { title: "PRAM model" },
      { title: "PRAM techniques" },
      { title: "Parallel selection" },
      { title: "Parallel merging" },
      { title: "Parallel sorting" },
      { title: "Parallel graph algorithms" },
      { title: "Mesh algorithms" },
      { title: "Mesh graph problems" },
      { title: "Hypercube foundations" },
      { title: "Hypercube applications" },
      { title: "Hypercube selection and sorting" },
      { title: "Hypercube graph applications" },
    ],
  ),

  // CHAPTER 27
  createDAAChapter(
    "DAA27",
    "27",
    "Algorithm Design Integration and Comparative Problem Solving",
    [
      { title: "Algorithm design selection" },
      { title: "Analysis comparison" },
      { title: "Data structure selection" },
      { title: "Graph problem selection" },
      { title: "Optimization comparison" },
      { title: "Complexity and optimality" },
      { title: "Integrated practice" },
    ],
  ),
];

// Backward-compatible export used by the knowledge catalogue.
export const designAnalysisOfAlgorithmsChapters =
  designAnalysisAlgorithmsChapters;
