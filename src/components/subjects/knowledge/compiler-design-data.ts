
export type KnowledgeSection = {
  id: string;
  number: string;
  title: string;
};

export type KnowledgeChapter = {
  id: string;
  slug: string;
  number: string;
  title: string;
  sections: KnowledgeSection[];
};

export const compilerDesignChapters: KnowledgeChapter[] = [
  {
    id: "CD-C00",
    slug: "an-outline-of-our-study",
    number: "0",
    title: "An Outline of Our Study",
    sections: [
      { id: "CD-C00-G01", number: "0.1", title: "How to study Compiler Design; source hierarchy and note-making workflow" },
    ],
  },
  {
    id: "CD-C01",
    slug: "propositional-and-predicate-logic",
    number: "1",
    title: "Propositional and Predicate Logic",
    sections: [
      { id: "CD-C01-M1", number: "1.1", title: "Propositions, connectives, well-formed formulas, truth tables and equivalence" },
      { id: "CD-C01-M2", number: "1.2", title: "Normal forms and propositional inference" },
      { id: "CD-C01-M3", number: "1.3", title: "Predicate calculus and inference rules" },
      { id: "CD-C01-EX", number: "1.4", title: "Supplementary examples, self-test and chapter-end exercises" },
      { id: "CD-C01-REV", number: "1.R", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    id: "CD-C02",
    slug: "mathematical-foundations",
    number: "2",
    title: "Mathematical Foundations",
    sections: [
      { id: "CD-C02-M1", number: "2.1", title: "Sets, operations, relations, closure and functions" },
      { id: "CD-C02-M2", number: "2.2", title: "Graphs, trees, strings and terminal/nonterminal symbols" },
      { id: "CD-C02-M3", number: "2.3", title: "Induction and proof by contradiction" },
      { id: "CD-C02-D1", number: "2.4", title: "Finding linearly independent solutions; Algorithm B.1" },
      { id: "CD-C02-EX", number: "2.5", title: "Supplementary examples, self-test and chapter-end exercises" },
      { id: "CD-C02-REV", number: "2.R", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    id: "CD-C03",
    slug: "compiler-foundations-and-language-processors",
    number: "3",
    title: "Compiler Foundations and Language Processors",
    sections: [
      { id: "CD-C03-D1", number: "3.1", title: "Language processors and compiler structure/phases" },
      { id: "CD-C03-D2", number: "3.2", title: "Evolution, compiler science and applications" },
      { id: "CD-C03-REV", number: "3.R", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    id: "CD-C04",
    slug: "programming-language-foundations",
    number: "4",
    title: "Programming Language Foundations",
    sections: [
      { id: "CD-C04-D1", number: "4.1", title: "Static/dynamic distinction, environments, scope and access control" },
      { id: "CD-C04-D2", number: "4.2", title: "Parameter passing and aliasing" },
      { id: "CD-C04-REV", number: "4.R", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    id: "CD-C05",
    slug: "automata-and-transition-systems",
    number: "5",
    title: "Automata and Transition Systems",
    sections: [
      { id: "CD-C05-M1", number: "5.1", title: "Automaton definition, finite automata, transition systems and functions" },
      { id: "CD-C05-M2", number: "5.2", title: "String acceptance, nondeterminism and DFA/NDFA equivalence" },
      { id: "CD-C05-M3", number: "5.3", title: "Mealy/Moore models and minimization" },
      { id: "CD-C05-EX", number: "5.4", title: "Supplementary examples, self-test and chapter-end exercises" },
      { id: "CD-C05-REV", number: "5.R", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    id: "CD-C06",
    slug: "formal-languages-and-grammars",
    number: "6",
    title: "Formal Languages and Grammars",
    sections: [
      { id: "CD-C06-M1", number: "6.1", title: "Grammar definitions, derivations and generated languages" },
      { id: "CD-C06-M2", number: "6.2", title: "Chomsky classification, language relations and operations" },
      { id: "CD-C06-D1", number: "6.3", title: "Syntax definition, derivations, parse trees and ambiguity" },
      { id: "CD-C06-EX", number: "6.4", title: "Supplementary examples, self-test and chapter-end exercises" },
      { id: "CD-C06-REV", number: "6.R", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    id: "CD-C07",
    slug: "regular-languages-and-regular-grammars",
    number: "7",
    title: "Regular Languages and Regular Grammars",
    sections: [
      { id: "CD-C07-M1", number: "7.1", title: "Regular expressions and identities" },
      { id: "CD-C07-M2", number: "7.2", title: "Automata/RE conversions, lambda moves, Arden theorem and equivalence" },
      { id: "CD-C07-M3", number: "7.3", title: "Pumping lemma, closure and regular grammars" },
      { id: "CD-C07-D1", number: "7.4", title: "Strings, languages, regular expressions and regular definitions" },
      { id: "CD-C07-EX", number: "7.5", title: "Supplementary examples, self-test and chapter-end exercises" },
      { id: "CD-C07-REV", number: "7.R", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    id: "CD-C08",
    slug: "context-free-languages-and-grammars",
    number: "8",
    title: "Context-Free Languages and Grammars",
    sections: [
      { id: "CD-C08-M1", number: "8.1", title: "CFG derivation trees, ambiguity and simplification" },
      { id: "CD-C08-M2", number: "8.2", title: "CNF/GNF, pumping lemma and decision algorithms" },
      { id: "CD-C08-D1", number: "8.3", title: "CFGs, grammar writing, ambiguity elimination and left factoring" },
      { id: "CD-C08-EX", number: "8.4", title: "Supplementary examples, self-test and chapter-end exercises" },
      { id: "CD-C08-REV", number: "8.R", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    id: "CD-C09",
    slug: "pushdown-automata-and-parsing-foundations",
    number: "9",
    title: "Pushdown Automata and Parsing Foundations",
    sections: [
      { id: "CD-C09-M1", number: "9.1", title: "PDA definitions and acceptance" },
      { id: "CD-C09-M2", number: "9.2", title: "PDA/CFL relationship and top-down/bottom-up parsing" },
      { id: "CD-C09-EX", number: "9.3", title: "Supplementary examples, self-test and chapter-end exercises" },
      { id: "CD-C09-REV", number: "9.R", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    id: "CD-C10",
    slug: "lr-k-grammars-and-advanced-parsing",
    number: "10",
    title: "LR(k) Grammars and Advanced Parsing",
    sections: [
      { id: "CD-C10-M1", number: "10.1", title: "LR(k) grammars, properties and closure" },
      { id: "CD-C10-D1", number: "10.2", title: "LR(0), SLR, LR parsing algorithm and viable prefixes" },
      { id: "CD-C10-D2", number: "10.3", title: "Canonical LR(1), LALR tables and compaction" },
      { id: "CD-C10-EX", number: "10.4", title: "Supplementary examples, self-test and chapter-end exercises" },
      { id: "CD-C10-REV", number: "10.R", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    id: "CD-C11",
    slug: "syntax-analysis-and-parser-construction",
    number: "11",
    title: "Syntax Analysis and Parser Construction",
    sections: [
      { id: "CD-C11-D1", number: "11.1", title: "Parser role, syntax errors and grammar writing" },
      { id: "CD-C11-D2", number: "11.2", title: "Recursive descent, FIRST/FOLLOW, LL(1) and predictive parsing" },
      { id: "CD-C11-D3", number: "11.3", title: "Reductions, handle pruning, shift-reduce parsing and conflicts" },
      { id: "CD-C11-D4", number: "11.4", title: "Ambiguous grammars, precedence, error recovery and Yacc" },
      { id: "CD-C11-A01", number: "11.5", title: "Appendix A: source language, main and lexical analyzer" },
      { id: "CD-C11-REV", number: "11.R", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    id: "CD-C12",
    slug: "lexical-analysis-and-lexical-analyzer-generators",
    number: "12",
    title: "Lexical Analysis and Lexical-Analyzer Generators",
    sections: [
      { id: "CD-C12-D1", number: "12.1", title: "Tokens, patterns, lexemes, lexical errors and input buffering" },
      { id: "CD-C12-D2", number: "12.2", title: "Token specification, regular expressions and transition diagrams" },
      { id: "CD-C12-D3", number: "12.3", title: "Lex programs, NFA/DFA recognition, generator design and optimization" },
      { id: "CD-C12-REV", number: "12.R", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    id: "CD-C13",
    slug: "syntax-directed-definitions-and-translation",
    number: "13",
    title: "Syntax-Directed Definitions and Translation",
    sections: [
      { id: "CD-C13-D1", number: "13.1", title: "Postfix notation, synthesized attributes and simple SDDs" },
      { id: "CD-C13-D2", number: "13.2", title: "Inherited/synthesized attributes, dependency graphs and evaluation order" },
      { id: "CD-C13-D3", number: "13.3", title: "Syntax trees, type structures, translation schemes and parser implementation" },
      { id: "CD-C13-REV", number: "13.R", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    id: "CD-C14",
    slug: "intermediate-representations-and-code-translation",
    number: "14",
    title: "Intermediate Representations and Code Translation",
    sections: [
      { id: "CD-C14-D1", number: "14.1", title: "Intermediate representations, syntax trees and DAGs" },
      { id: "CD-C14-D2", number: "14.2", title: "Three-address code, quadruples, triples and SSA" },
      { id: "CD-C14-D3", number: "14.3", title: "Expression, array, control-flow and backpatching translation" },
      { id: "CD-C14-A1", number: "14.4", title: "Complete front end: expressions, Boolean code, statements and parser" },
      { id: "CD-C14-A03", number: "14.5", title: "Appendix A: intermediate code for expressions, Boolean expressions and statements" },
      { id: "CD-C14-REV", number: "14.R", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    id: "CD-C15",
    slug: "semantic-analysis-and-type-systems",
    number: "15",
    title: "Semantic Analysis and Type Systems",
    sections: [
      { id: "CD-C15-D1", number: "15.1", title: "Symbol tables, scopes, static checking and types" },
      { id: "CD-C15-D2", number: "15.2", title: "Type expressions, equivalence, declarations, type checking and unification" },
      { id: "CD-C15-A1", number: "15.3", title: "Symbol tables and types in complete front end" },
      { id: "CD-C15-A02", number: "15.4", title: "Appendix A: symbol tables and types" },
      { id: "CD-C15-REV", number: "15.R", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    id: "CD-C16",
    slug: "run-time-environments-and-memory-management",
    number: "16",
    title: "Run-Time Environments and Memory Management",
    sections: [
      { id: "CD-C16-D1", number: "16.1", title: "Storage organization, stack allocation, activation records and calling sequences" },
      { id: "CD-C16-D2", number: "16.2", title: "Nonlocal data access, heap management and garbage collection" },
      { id: "CD-C16-REV", number: "16.R", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    id: "CD-C17",
    slug: "target-code-generation-and-register-allocation",
    number: "17",
    title: "Target Code Generation and Register Allocation",
    sections: [
      { id: "CD-C17-D1", number: "17.1", title: "Code-generator design, target language, instruction selection and register allocation" },
      { id: "CD-C17-D2", number: "17.2", title: "Target-code addresses and static/stack allocation" },
      { id: "CD-C17-REV", number: "17.R", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    id: "CD-C18",
    slug: "basic-blocks-flow-graphs-and-local-optimization",
    number: "18",
    title: "Basic Blocks, Flow Graphs and Local Optimization",
    sections: [
      { id: "CD-C18-D1", number: "18.1", title: "Basic blocks, next-use information, flow graphs and loops" },
      { id: "CD-C18-D2", number: "18.2", title: "DAG optimization, common subexpressions, dead code and algebraic identities" },
      { id: "CD-C18-REV", number: "18.R", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    id: "CD-C19",
    slug: "machine-independent-optimization-and-data-flow-analysis",
    number: "19",
    title: "Machine-Independent Optimization and Data-Flow Analysis",
    sections: [
      { id: "CD-C19-D1", number: "19.1", title: "Machine-independent optimization and data-flow foundations" },
      { id: "CD-C19-D2", number: "19.2", title: "Constant propagation and partial-redundancy elimination" },
      { id: "CD-C19-D3", number: "19.3", title: "Dominators, loops, region-based and symbolic analysis" },
      { id: "CD-C19-REV", number: "19.R", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    id: "CD-C20",
    slug: "instruction-level-parallelism",
    number: "20",
    title: "Instruction-Level Parallelism",
    sections: [
      { id: "CD-C20-D1", number: "20.1", title: "Processor architectures, pipelines and code-scheduling constraints" },
      { id: "CD-C20-D2", number: "20.2", title: "Basic-block/global scheduling and software pipelining" },
      { id: "CD-C20-REV", number: "20.R", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    id: "CD-C21",
    slug: "parallelism-locality-and-loop-transformations",
    number: "21",
    title: "Parallelism, Locality and Loop Transformations",
    sections: [
      { id: "CD-C21-D1", number: "21.1", title: "Multiprocessors, loop-level parallelism, locality and affine transforms" },
      { id: "CD-C21-D2", number: "21.2", title: "Iteration spaces, array indexes, data reuse and dependence analysis" },
      { id: "CD-C21-D3", number: "21.3", title: "Synchronization-free parallelism, synchronization and pipelining" },
      { id: "CD-C21-D4", number: "21.4", title: "Locality optimizations and other affine-transform uses" },
      { id: "CD-C21-REV", number: "21.R", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    id: "CD-C22",
    slug: "interprocedural-analysis-and-program-analysis",
    number: "22",
    title: "Interprocedural Analysis and Program Analysis",
    sections: [
      { id: "CD-C22-D1", number: "22.1", title: "Call graphs, context sensitivity and interprocedural-analysis applications" },
      { id: "CD-C22-D2", number: "22.2", title: "Datalog, pointer analysis, context-sensitive analysis and BDDs" },
      { id: "CD-C22-REV", number: "22.R", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    id: "CD-C23",
    slug: "turing-machines-decidability-and-computability",
    number: "23",
    title: "Turing Machines, Decidability and Computability",
    sections: [
      { id: "CD-C23-M1", number: "23.1", title: "Turing-machine model, representations, acceptance and construction" },
      { id: "CD-C23-M2", number: "23.2", title: "TM variants, LBA, context-sensitive languages and Type 0 grammars" },
      { id: "CD-C23-M3", number: "23.3", title: "Decidability, halting problem and Post Correspondence Problem" },
      { id: "CD-C23-M4", number: "23.4", title: "Primitive recursive, recursive and partial recursive functions" },
      { id: "CD-C23-EX", number: "23.5", title: "Supplementary examples, self-test and chapter-end exercises" },
      { id: "CD-C23-REV", number: "23.R", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    id: "CD-C24",
    slug: "complexity-theory-and-quantum-computation",
    number: "24",
    title: "Complexity Theory and Quantum Computation",
    sections: [
      { id: "CD-C24-M1", number: "24.1", title: "Growth rates and classes P and NP" },
      { id: "CD-C24-M2", number: "24.2", title: "Polynomial reductions, NP-completeness, SAT and Cook's theorem" },
      { id: "CD-C24-M3", number: "24.3", title: "Applications, quantum computation and Church–Turing thesis" },
      { id: "CD-C24-EX", number: "24.4", title: "Supplementary examples, self-test and chapter-end exercises" },
      { id: "CD-C24-REV", number: "24.R", title: "Chapter Last-Minute Revision" },
    ],
  },
];
