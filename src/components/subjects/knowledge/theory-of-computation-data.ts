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

export const theoryOfComputationChapters: KnowledgeChapter[] = [
  {
    number: "0",
    title: "Introduction",
    sections: [
      { number: "0.1", title: "Automata, Computability, and Complexity" },
      { number: "0.2", title: "Mathematical Notions and Terminology" },
      { number: "0.3", title: "Definitions, Theorems, and Proofs" },
      { number: "0.4", title: "Types of Proof" },
    ],
  },
  {
    number: "1",
    title: "Introduction, Mathematical Foundations and Proof Techniques",
    sections: [
      { number: "1.1", title: "An Outline of Our Study" },
      { number: "1.2", title: "Automata, Computability and Complexity" },
      { number: "1.3", title: "Mathematical Notions and Terminology" },
      { number: "1.4", title: "Definitions, Theorems and Proof Techniques" },
      { number: "1.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "2",
    title: "Propositional Logic, Predicate Logic and Rules of Inference",
    sections: [
      { number: "2.1", title: "Propositions, Connectives and Well-Formed Formulas" },
      { number: "2.2", title: "Normal Forms in Propositional Logic" },
      { number: "2.3", title: "Propositional and Predicate Rules of Inference" },
      { number: "2.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "3",
    title: "Finite Automata and Transition Systems",
    sections: [
      { number: "3.1", title: "Automata and Finite-State Machine Foundations" },
      { number: "3.2", title: "Acceptance and Designing Finite Automata" },
      { number: "3.3", title: "Finite Automata with Outputs: Mealy and Moore Models" },
      { number: "3.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "4",
    title: "Nondeterminism and Equivalence of Finite Automata",
    sections: [
      { number: "4.1", title: "Nondeterministic Finite Automata" },
      { number: "4.2", title: "Equivalence of DFA and NFA" },
      { number: "4.3", title: "Automata Equivalence and Minimization" },
      { number: "4.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "5",
    title: "Regular Languages and Regular Expressions",
    sections: [
      { number: "5.1", title: "Regular Languages and Regular Operations" },
      { number: "5.2", title: "Regular Expressions and Their Equivalence" },
      { number: "5.3", title: "Conversions Between Regular Expressions and Automata" },
      { number: "5.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "6",
    title: "Regular Grammars, Closure Properties and Pumping Lemma",
    sections: [
      { number: "6.1", title: "Regular Grammars and Their Equivalence to Finite Automata" },
      { number: "6.2", title: "Pumping Lemma for Regular Languages" },
      { number: "6.3", title: "Closure Properties and Nonregular Languages" },
      { number: "6.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "7",
    title: "Context-Free Grammars and Context-Free Languages",
    sections: [
      { number: "7.1", title: "Context-Free Grammars and Derivations" },
      { number: "7.2", title: "Ambiguity in Context-Free Grammars" },
      { number: "7.3", title: "Context-Free Languages and Non-CFLs" },
      { number: "7.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "8",
    title: "Grammar Simplification, Normal Forms and Ambiguity",
    sections: [
      { number: "8.1", title: "Simplification of Context-Free Grammars" },
      { number: "8.2", title: "Normal Forms for Context-Free Grammars" },
      { number: "8.3", title: "Decision Algorithms for Context-Free Languages" },
      { number: "8.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "9",
    title: "Pushdown Automata and Context-Free Languages",
    sections: [
      { number: "9.1", title: "Pushdown Automata: Model and Acceptance" },
      { number: "9.2", title: "Equivalence of PDAs and Context-Free Grammars" },
      { number: "9.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "10",
    title: "Parsing and LR(k) Grammars",
    sections: [
      { number: "10.1", title: "Parsing with Pushdown Automata" },
      { number: "10.2", title: "LR(k) Grammars and Their Properties" },
      { number: "10.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "11",
    title: "Turing Machines and Their Variants",
    sections: [
      { number: "11.1", title: "Turing Machine Model and Representations" },
      { number: "11.2", title: "Design and Construction of Turing Machines" },
      { number: "11.3", title: "Variants and Equivalence of Turing Machines" },
      { number: "11.4", title: "The Definition of an Algorithm and Church–Turing Thesis" },
      { number: "11.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "12",
    title: "Linear Bounded Automata and Context-Sensitive Languages",
    sections: [
      { number: "12.1", title: "Linear Bounded Automata" },
      { number: "12.2", title: "Context-Sensitive Languages and Type-0 Grammars" },
      { number: "12.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "13",
    title: "Decidability and Undecidable Problems",
    sections: [
      { number: "13.1", title: "Decidable Languages and Decision Problems" },
      { number: "13.2", title: "Undecidability and the Halting Problem" },
      { number: "13.3", title: "Post Correspondence Problem" },
      { number: "13.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "14",
    title: "Computability and Recursive Functions",
    sections: [
      { number: "14.1", title: "Primitive Recursive Functions" },
      { number: "14.2", title: "Recursive and Partial Recursive Functions" },
      { number: "14.3", title: "Turing-Computable Functions and Function Construction" },
      { number: "14.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "15",
    title: "Reducibility and Advanced Computability Theory",
    sections: [
      { number: "15.1", title: "Mapping Reducibility and Undecidable Problems" },
      { number: "15.2", title: "The Recursion Theorem and Its Applications" },
      { number: "15.3", title: "Decidability of Logical Theories and Turing Reducibility" },
      { number: "15.4", title: "Information, Descriptional Complexity and Randomness" },
      { number: "15.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "16",
    title: "Time Complexity and Complexity Classes P and NP",
    sections: [
      { number: "16.1", title: "Measuring Time Complexity and Asymptotic Notation" },
      { number: "16.2", title: "The Complexity Class P" },
      { number: "16.3", title: "The Complexity Class NP" },
      { number: "16.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "17",
    title: "NP-Completeness and Computational Intractability",
    sections: [
      { number: "17.1", title: "Polynomial-Time Reducibility and NP-Completeness" },
      { number: "17.2", title: "Canonical NP-Complete Problems" },
      { number: "17.3", title: "Using NP-Completeness" },
      { number: "17.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "18",
    title: "Space Complexity and Complexity Classes",
    sections: [
      { number: "18.1", title: "Space Complexity and Savitch's Theorem" },
      { number: "18.2", title: "PSPACE and PSPACE-Completeness" },
      { number: "18.3", title: "L, NL and NL-Completeness" },
      { number: "18.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "19",
    title: "Advanced Complexity Theory",
    sections: [
      { number: "19.1", title: "Hierarchy Theorems and Relativization" },
      { number: "19.2", title: "Circuit Complexity" },
      { number: "19.3", title: "Interactive Proof Systems" },
      { number: "19.4", title: "Polynomial-Time Hierarchy and Alternation" },
      { number: "19.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "20",
    title: "Cryptography, Parallel and Quantum Computation",
    sections: [
      { number: "20.1", title: "Approximation and Probabilistic Algorithms" },
      { number: "20.2", title: "Parallel Computation" },
      { number: "20.3", title: "Cryptography and One-Way Functions" },
      { number: "20.4", title: "Quantum Computation and Church–Turing Context" },
      { number: "20.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
];
