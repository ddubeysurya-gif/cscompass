// Generated from the approved Optimization & Operations Research Master Index — Version 1.0.
// Source of truth: Optimization_Operations_Research_Master_Index(1).xlsx, Master Index sheet.
// Preserves workbook chapter order, exact chapter titles, entry codes, and entry titles.
// Coverage descriptions and source mapping remain in the workbook; this file supplies website navigation data.

export type KnowledgeSection = {
  number: string;
  title: string;
  subsections?: KnowledgeSection[];
};

export type KnowledgeChapter = {
  number: string;
  title: string;
  sections: KnowledgeSection[];
};

export const optimizationOperationsResearchChapters: KnowledgeChapter[] = [
  {
    number: "00",
    title: "An Outline of Our Study",
    sections: [
      { number: "OR0.1", title: "What Is Optimization and Operations Research?" },
      { number: "OR0.2", title: "Why Study Operations Research? Applications and Real-World Problems" },
      { number: "OR0.3", title: "Mathematical Foundations Required for Operations Research" },
      { number: "OR0.4", title: "How to Study This Subject: Models, Algorithms and Problem-Solving" },
      { number: "OR0.5", title: "Overview of the Subject Syllabus and Chapter Structure" },
    ],
  },
  {
    number: "01",
    title: "Introduction to Operations Research: History, Scope and Methodology",
    sections: [
      { number: "OR01-T01", title: "Meaning, nature and scope of Operations Research" },
      { number: "OR01-T02", title: "Historical development and evolution" },
      { number: "OR01-T03", title: "Phases of an Operations Research study" },
      { number: "OR01-T04", title: "Applications of Operations Research" },
      { number: "OR01-T05", title: "Role of the OR team and decision-maker" },
      { number: "OR01-REV", title: "Introduction to Operations Research: History, Scope and Methodology — Last-Minute Revision" },
    ],
  },
  {
    number: "02",
    title: "Operations Research Models, Model Formulation and Mathematical Foundations",
    sections: [
      { number: "OR02-T01", title: "Operations Research models" },
      { number: "OR02-T02", title: "Elements of a mathematical model" },
      { number: "OR02-T03", title: "Model formulation from real situations" },
      { number: "OR02-T04", title: "Mathematical foundations" },
      { number: "OR02-T05", title: "Model validation and interpretation" },
      { number: "OR02-REV", title: "Operations Research Models, Model Formulation and Mathematical Foundations — Last-Minute Revision" },
    ],
  },
  {
    number: "03",
    title: "Linear Programming: Formulation and Graphical Solution",
    sections: [
      { number: "OR03-T01", title: "Introduction to Linear Programming" },
      { number: "OR03-T02", title: "Formulation of linear programming problems" },
      { number: "OR03-T03", title: "Graphical solution of two-variable LP problems" },
      { number: "OR03-T04", title: "Types of graphical solutions" },
      { number: "OR03-T05", title: "Applications and special formulations" },
      { number: "OR03-REV", title: "Linear Programming: Formulation and Graphical Solution — Last-Minute Revision" },
    ],
  },
  {
    number: "04",
    title: "Simplex Method and Artificial Variable Techniques",
    sections: [
      { number: "OR04-T01", title: "Standard and canonical forms" },
      { number: "OR04-T02", title: "Simplex method fundamentals" },
      { number: "OR04-T03", title: "Simplex algorithm and optimality" },
      { number: "OR04-T04", title: "Artificial starting solutions" },
      { number: "OR04-T05", title: "Special cases and computational issues" },
      { number: "OR04-REV", title: "Simplex Method and Artificial Variable Techniques — Last-Minute Revision" },
    ],
  },
  {
    number: "05",
    title: "Sensitivity Analysis, Duality and Post-Optimal Analysis",
    sections: [
      { number: "OR05-T01", title: "Sensitivity analysis: concepts and purpose" },
      { number: "OR05-T02", title: "Duality in linear programming" },
      { number: "OR05-T03", title: "Economic interpretation of duality" },
      { number: "OR05-T04", title: "Dual simplex and related methods" },
      { number: "OR05-T05", title: "Post-optimal and parametric analysis" },
      { number: "OR05-REV", title: "Sensitivity Analysis, Duality and Post-Optimal Analysis — Last-Minute Revision" },
    ],
  },
  {
    number: "06",
    title: "Advanced Linear Programming and Goal Programming",
    sections: [
      { number: "OR06-T01", title: "Revised simplex method" },
      { number: "OR06-T02", title: "Bounded-variable and advanced LP topics" },
      { number: "OR06-T03", title: "Goal programming formulation" },
      { number: "OR06-T04", title: "Goal programming solution methods" },
      { number: "OR06-T05", title: "Applications of advanced LP models" },
      { number: "OR06-REV", title: "Advanced Linear Programming and Goal Programming — Last-Minute Revision" },
    ],
  },
  {
    number: "07",
    title: "Transportation Problems and Transportation Algorithms",
    sections: [
      { number: "OR07-T01", title: "Transportation model formulation" },
      { number: "OR07-T02", title: "Initial basic feasible solutions" },
      { number: "OR07-T03", title: "Optimality testing and improvement" },
      { number: "OR07-T04", title: "Special transportation cases" },
      { number: "OR07-T05", title: "Applications and interpretation" },
      { number: "OR07-REV", title: "Transportation Problems and Transportation Algorithms — Last-Minute Revision" },
    ],
  },
  {
    number: "08",
    title: "Assignment Problems and the Hungarian Method",
    sections: [
      { number: "OR08-T01", title: "Assignment model and formulation" },
      { number: "OR08-T02", title: "Hungarian method" },
      { number: "OR08-T03", title: "Special assignment problems" },
      { number: "OR08-T04", title: "Applications of assignment models" },
      { number: "OR08-T05", title: "Solution verification and interpretation" },
      { number: "OR08-REV", title: "Assignment Problems and the Hungarian Method — Last-Minute Revision" },
    ],
  },
  {
    number: "09",
    title: "Network Models: Minimum Spanning Tree, Shortest Path and Maximum Flow",
    sections: [
      { number: "OR09-T01", title: "Network representation and terminology" },
      { number: "OR09-T02", title: "Minimum spanning tree" },
      { number: "OR09-T03", title: "Shortest-path problems" },
      { number: "OR09-T04", title: "Maximum-flow and minimum-cut models" },
      { number: "OR09-T05", title: "Network applications" },
      { number: "OR09-REV", title: "Network Models: Minimum Spanning Tree, Shortest Path and Maximum Flow — Last-Minute Revision" },
    ],
  },
  {
    number: "10",
    title: "Project Management Networks: PERT and Critical Path Method (CPM)",
    sections: [
      { number: "OR10-T01", title: "Project network fundamentals" },
      { number: "OR10-T02", title: "Critical Path Method" },
      { number: "OR10-T03", title: "PERT analysis" },
      { number: "OR10-T04", title: "Time-cost trade-offs and crashing" },
      { number: "OR10-T05", title: "Project scheduling and control" },
      { number: "OR10-REV", title: "Project Management Networks: PERT and Critical Path Method (CPM) — Last-Minute Revision" },
    ],
  },
  {
    number: "11",
    title: "Integer Linear Programming and Its Algorithms",
    sections: [
      { number: "OR11-T01", title: "Integer programming models" },
      { number: "OR11-T02", title: "Applications of integer programming" },
      { number: "OR11-T03", title: "Branch-and-bound method" },
      { number: "OR11-T04", title: "Cutting-plane methods" },
      { number: "OR11-T05", title: "Model interpretation and applications" },
      { number: "OR11-REV", title: "Integer Linear Programming and Its Algorithms — Last-Minute Revision" },
    ],
  },
  {
    number: "12",
    title: "Heuristic Programming, Metaheuristics and Constraint Programming",
    sections: [
      { number: "OR12-T01", title: "Heuristic search fundamentals" },
      { number: "OR12-T02", title: "Metaheuristic methods" },
      { number: "OR12-T03", title: "Design of heuristic algorithms" },
      { number: "OR12-T04", title: "Constraint programming" },
      { number: "OR12-T05", title: "Applications and evaluation" },
      { number: "OR12-REV", title: "Heuristic Programming, Metaheuristics and Constraint Programming — Last-Minute Revision" },
    ],
  },
  {
    number: "13",
    title: "Traveling Salesperson Problem and Combinatorial Optimization",
    sections: [
      { number: "OR13-T01", title: "TSP definition and applications" },
      { number: "OR13-T02", title: "Mathematical formulation" },
      { number: "OR13-T03", title: "Exact solution approaches" },
      { number: "OR13-T04", title: "Heuristic and metaheuristic approaches" },
      { number: "OR13-T05", title: "Broader combinatorial optimization" },
      { number: "OR13-REV", title: "Traveling Salesperson Problem and Combinatorial Optimization — Last-Minute Revision" },
    ],
  },
  {
    number: "14",
    title: "Sequencing Models and Scheduling Problems",
    sections: [
      { number: "OR14-T01", title: "Sequencing problem fundamentals" },
      { number: "OR14-T02", title: "Sequencing n jobs on two machines" },
      { number: "OR14-T03", title: "Sequencing extensions" },
      { number: "OR14-T04", title: "Scheduling concepts" },
      { number: "OR14-T05", title: "Applications and solution evaluation" },
      { number: "OR14-REV", title: "Sequencing Models and Scheduling Problems — Last-Minute Revision" },
    ],
  },
  {
    number: "15",
    title: "Replacement Models and Equipment Replacement Decisions",
    sections: [
      { number: "OR15-T01", title: "Replacement problem fundamentals" },
      { number: "OR15-T02", title: "Replacement of items that deteriorate" },
      { number: "OR15-T03", title: "Replacement with time value of money" },
      { number: "OR15-T04", title: "Sudden-failure replacement models" },
      { number: "OR15-T05", title: "Applications and decision considerations" },
      { number: "OR15-REV", title: "Replacement Models and Equipment Replacement Decisions — Last-Minute Revision" },
    ],
  },
  {
    number: "16",
    title: "Dynamic Programming: Principles, Recursion and Applications",
    sections: [
      { number: "OR16-T01", title: "Dynamic programming fundamentals" },
      { number: "OR16-T02", title: "Forward and backward recursion" },
      { number: "OR16-T03", title: "Deterministic dynamic programming applications" },
      { number: "OR16-T04", title: "Replacement and inventory applications" },
      { number: "OR16-T05", title: "Challenges and extensions" },
      { number: "OR16-REV", title: "Dynamic Programming: Principles, Recursion and Applications — Last-Minute Revision" },
    ],
  },
  {
    number: "17",
    title: "Deterministic Inventory Models and Economic Order Quantity",
    sections: [
      { number: "OR17-T01", title: "Inventory system fundamentals" },
      { number: "OR17-T02", title: "Basic Economic Order Quantity model" },
      { number: "OR17-T03", title: "EOQ model variations" },
      { number: "OR17-T04", title: "Dynamic and deterministic inventory models" },
      { number: "OR17-T05", title: "Inventory policy and applications" },
      { number: "OR17-REV", title: "Deterministic Inventory Models and Economic Order Quantity — Last-Minute Revision" },
    ],
  },
  {
    number: "18",
    title: "Probabilistic Inventory Models and Inventory Control Policies",
    sections: [
      { number: "OR18-T01", title: "Uncertainty in inventory systems" },
      { number: "OR18-T02", title: "Continuous-review models" },
      { number: "OR18-T03", title: "Single-period inventory models" },
      { number: "OR18-T04", title: "Multi-period probabilistic models" },
      { number: "OR18-T05", title: "Inventory performance and applications" },
      { number: "OR18-REV", title: "Probabilistic Inventory Models and Inventory Control Policies — Last-Minute Revision" },
    ],
  },
  {
    number: "19",
    title: "Probability Foundations and Probability Distributions for Operations Research",
    sections: [
      { number: "OR19-T01", title: "Probability concepts and laws" },
      { number: "OR19-T02", title: "Random variables and distributions" },
      { number: "OR19-T03", title: "Expectation and variability" },
      { number: "OR19-T04", title: "Common probability distributions" },
      { number: "OR19-T05", title: "Empirical distributions and OR applications" },
      { number: "OR19-REV", title: "Probability Foundations and Probability Distributions for Operations Research — Last-Minute Revision" },
    ],
  },
  {
    number: "20",
    title: "Decision Theory, Decision Analysis and Decision Trees",
    sections: [
      { number: "OR20-T01", title: "Decision problem structure" },
      { number: "OR20-T02", title: "Decision-making under certainty and uncertainty" },
      { number: "OR20-T03", title: "Decision-making under risk" },
      { number: "OR20-T04", title: "Decision trees and sequential decisions" },
      { number: "OR20-T05", title: "Multi-criteria decision analysis" },
      { number: "OR20-REV", title: "Decision Theory, Decision Analysis and Decision Trees — Last-Minute Revision" },
    ],
  },
  {
    number: "21",
    title: "Game Theory and Competitive Strategies",
    sections: [
      { number: "OR21-T01", title: "Game theory fundamentals" },
      { number: "OR21-T02", title: "Games with saddle points" },
      { number: "OR21-T03", title: "Games without saddle points" },
      { number: "OR21-T04", title: "Methods for solving games" },
      { number: "OR21-T05", title: "Applications and limitations" },
      { number: "OR21-REV", title: "Game Theory and Competitive Strategies — Last-Minute Revision" },
    ],
  },
  {
    number: "22",
    title: "Markov Chains and Stochastic Decision Processes",
    sections: [
      { number: "OR22-T01", title: "Markov process fundamentals" },
      { number: "OR22-T02", title: "Transition probabilities" },
      { number: "OR22-T03", title: "Classification of states" },
      { number: "OR22-T04", title: "Steady-state and long-run behaviour" },
      { number: "OR22-T05", title: "Absorbing chains and applications" },
      { number: "OR22-REV", title: "Markov Chains and Stochastic Decision Processes — Last-Minute Revision" },
    ],
  },
  {
    number: "23",
    title: "Queuing Theory and Waiting-Line Models",
    sections: [
      { number: "OR23-T01", title: "Queuing system fundamentals" },
      { number: "OR23-T02", title: "Birth-death processes and queue behaviour" },
      { number: "OR23-T03", title: "Single-server and multi-server models" },
      { number: "OR23-T04", title: "Performance measures and cost models" },
      { number: "OR23-T05", title: "Specialized queueing models" },
      { number: "OR23-REV", title: "Queuing Theory and Waiting-Line Models — Last-Minute Revision" },
    ],
  },
  {
    number: "24",
    title: "Simulation Models, Monte Carlo Methods and Discrete-Event Simulation",
    sections: [
      { number: "OR24-T01", title: "Simulation fundamentals" },
      { number: "OR24-T02", title: "Monte Carlo simulation" },
      { number: "OR24-T03", title: "Discrete-event simulation" },
      { number: "OR24-T04", title: "Statistical analysis of simulation output" },
      { number: "OR24-T05", title: "Simulation tools and applications" },
      { number: "OR24-REV", title: "Simulation Models, Monte Carlo Methods and Discrete-Event Simulation — Last-Minute Revision" },
    ],
  },
  {
    number: "25",
    title: "Classical Optimization Theory and Nonlinear Programming",
    sections: [
      { number: "OR25-T01", title: "Nonlinear optimization fundamentals" },
      { number: "OR25-T02", title: "Unconstrained optimization" },
      { number: "OR25-T03", title: "Constrained optimization" },
      { number: "OR25-T04", title: "Nonlinear programming algorithms" },
      { number: "OR25-T05", title: "Applications and model evaluation" },
      { number: "OR25-REV", title: "Classical Optimization Theory and Nonlinear Programming — Last-Minute Revision" },
    ],
  },
];
