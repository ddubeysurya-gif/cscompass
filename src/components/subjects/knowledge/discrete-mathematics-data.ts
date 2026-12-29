
export type KnowledgeSection = {
  number: string;
  title: string;
  slug: string;
  entryCode?: string;
  entryType?: string;
  coverage?: string;
  sourceMapping?: string;
  subsections?: KnowledgeSection[];
};

export type KnowledgeSourceMapping = {
  theme: string;
  rosen: string;
  tremblayManohar: string;
  schaum: string;
  mendelson: string;
  notes: string;
};

export type KnowledgeChapter = {
  number: number;
  title: string;
  slug: string;
  part?: string;
  chapterCode?: string;
  sourceMapping?: KnowledgeSourceMapping;
  sections: KnowledgeSection[];
};

type Entry = [
  string,
  string,
  string,
  string,
  string,
  string
];

type Chapter = [
  string,
  number,
  string,
  string,
  string,
  KnowledgeSourceMapping | undefined,
  Entry[]
];

const index: Chapter[] = [
  ["DM00", 0, "Chapter 0 — An Outline of Our Study", "An Outline of Our Study", "an-outline-of-our-study",
    undefined,
    [
      ["DM0.1", "0.1", "Introduction, Purpose and Scope of Discrete Mathematics", "Orientation", "Purpose and role of discrete mathematics; discrete objects and structures; applications in computer science", "Rosen Chs. 1–13 (subject roadmap); Tremblay Chs. 1–6; Schaum Chs. 1–15; Mendelson Chs. 1–5 (specialized logic)"],
      ["DM0.2", "0.2", "Mathematical Foundations and Prerequisite Knowledge", "Orientation", "Number systems and elementary algebra; mathematical notation; sets and functions; basic logical reasoning", "Rosen Chs. 1–13 (subject roadmap); Tremblay Chs. 1–6; Schaum Chs. 1–15; Mendelson Chs. 1–5 (specialized logic)"],
      ["DM0.3", "0.3", "Subject Structure and Chapter-Wise Learning Roadmap", "Orientation", "Six-part structure; chapter dependencies; progression from logic and sets to algorithms, counting, graphs and computation", "Rosen Chs. 1–13 (subject roadmap); Tremblay Chs. 1–6; Schaum Chs. 1–15; Mendelson Chs. 1–5 (specialized logic)"],
      ["DM0.4", "0.4", "Learning Outcomes and Computer Science Applications", "Orientation", "Proof and reasoning; modelling and algorithms; data structures and networks; formal languages and computability", "Rosen Chs. 1–13 (subject roadmap); Tremblay Chs. 1–6; Schaum Chs. 1–15; Mendelson Chs. 1–5 (specialized logic)"],
      ["DM0.5", "0.5", "How to Study, Practise and Revise Discrete Mathematics", "Orientation", "Reading and note-making; proof writing; worked examples and exercises; spaced revision and problem-solving practice", "Rosen Chs. 1–13 (subject roadmap); Tremblay Chs. 1–6; Schaum Chs. 1–15; Mendelson Chs. 1–5 (specialized logic)"],
    ]],
  ["DM01", 1, "Part I — Mathematical Logic and Proof Techniques", "Foundations of Discrete Mathematics and Mathematical Reasoning", "chapter-1-foundations-of-discrete-mathematics-and-mathematical-reasoning",
    { theme: "Foundations / reasoning", rosen: "Rosen Ch. 1 §§1.7–1.8", tremblayManohar: "Tremblay Ch. 1 introductory framework", schaum: "Schaum Ch. 1 §1.8; Ch. 11 §11.3", mendelson: "Mendelson Chs. 1–2 (advanced formal logic)", notes: "Rosen/Tremblay primary; Mendelson advanced supplement" },
    [
      ["DM01-T01", "1.1", "Nature and scope of discrete mathematics", "Topic", "Discrete versus continuous mathematics; Role in computer science and mathematical modelling; Discrete objects, structures and finite/infinite domains", "Rosen Ch. 1 §§1.7–1.8; Tremblay Ch. 1 (introductory logic/proof context); Schaum Ch. 1 §1.8; Mendelson Chs. 1–2 (advanced supplement)"],
      ["DM01-T02", "1.2", "Mathematical language and notation", "Topic", "Sets, variables, constants and predicates as mathematical language; Logical and set-theoretic notation; Quantifiers and proof-related notation", "Rosen Ch. 1 §§1.7–1.8; Tremblay Ch. 1 (introductory logic/proof context); Schaum Ch. 1 §1.8; Mendelson Chs. 1–2 (advanced supplement)"],
      ["DM01-T03", "1.3", "Mathematical reasoning and argument structure", "Topic", "Statements, assumptions and conclusions; Valid and invalid arguments; Logical structure of mathematical arguments", "Rosen Ch. 1 §§1.7–1.8; Tremblay Ch. 1 (introductory logic/proof context); Schaum Ch. 1 §1.8; Mendelson Chs. 1–2 (advanced supplement)"],
      ["DM01-T04", "1.4", "Mathematical statements, theorems and definitions", "Topic", "Definitions, propositions, lemmas, theorems and corollaries; Necessary and sufficient conditions; Mathematical conventions", "Rosen Ch. 1 §§1.7–1.8; Tremblay Ch. 1 (introductory logic/proof context); Schaum Ch. 1 §1.8; Mendelson Chs. 1–2 (advanced supplement)"],
      ["DM01-T05", "1.5", "Introduction to mathematical structures and models", "Topic", "Elements, relations and operations; Abstract structures and their representations; Mathematical models in computing", "Rosen Ch. 1 §§1.7–1.8; Tremblay Ch. 1 (introductory logic/proof context); Schaum Ch. 1 §1.8; Mendelson Chs. 1–2 (advanced supplement)"],
      ["DM01-REV", "1.R", "Foundations of Discrete Mathematics and Mathematical Reasoning — Chapter Last-Minute Revision", "Mandatory revision", "Chapter summary; key definitions and notation; core laws, theorems and algorithms; representative worked problems; common errors; exam-focused recall and self-check questions", "Rosen Ch. 1 §§1.7–1.8; Tremblay Ch. 1; Schaum Ch. 1 §1.8; Ch. 11 §11.3; Mendelson Chs. 1–2"],
    ]],
  ["DM02", 2, "Part I — Mathematical Logic and Proof Techniques", "Propositional Logic, Logical Connectives and Truth Tables", "chapter-2-propositional-logic-logical-connectives-and-truth-tables",
    { theme: "Propositional logic", rosen: "Rosen Ch. 1 §§1.1–1.3", tremblayManohar: "Tremblay Ch. 1 §§1-1–1-2", schaum: "Schaum Ch. 4 §§4.2–4.5", mendelson: "Mendelson Ch. 1 §§1.1–1.3", notes: "Primary sources aligned; Mendelson deepens formal calculus" },
    [
      ["DM02-T01", "2.1", "Propositions and compound propositions", "Topic", "Propositions and truth values; Simple and compound propositions; Well-formed propositional expressions", "Rosen Ch. 1 §§1.1–1.3; Tremblay Ch. 1 §§1-1–1-2; Schaum Ch. 4 §§4.2–4.5; Mendelson Ch. 1 §§1.1–1.3"],
      ["DM02-T02", "2.2", "Logical connectives and their meanings", "Topic", "Negation, conjunction and disjunction; Conditional and biconditional; Exclusive OR and related connectives", "Rosen Ch. 1 §§1.1–1.3; Tremblay Ch. 1 §§1-1–1-2; Schaum Ch. 4 §§4.2–4.5; Mendelson Ch. 1 §§1.1–1.3"],
      ["DM02-T03", "2.3", "Truth tables and evaluating compound propositions", "Topic", "Truth-table construction; Evaluating compound propositions; Number of rows and variables", "Rosen Ch. 1 §§1.1–1.3; Tremblay Ch. 1 §§1-1–1-2; Schaum Ch. 4 §§4.2–4.5; Mendelson Ch. 1 §§1.1–1.3"],
      ["DM02-T04", "2.4", "Precedence and translating statements into symbolic form", "Topic", "Operator precedence and parentheses; Translating natural language into symbols; Evaluating symbolic statements", "Rosen Ch. 1 §§1.1–1.3; Tremblay Ch. 1 §§1-1–1-2; Schaum Ch. 4 §§4.2–4.5; Mendelson Ch. 1 §§1.1–1.3"],
      ["DM02-T05", "2.5", "Applications of propositional logic", "Topic", "Logic in specifications and reasoning; Translating real-world conditions; Applications in computer science", "Rosen Ch. 1 §§1.1–1.3; Tremblay Ch. 1 §§1-1–1-2; Schaum Ch. 4 §§4.2–4.5; Mendelson Ch. 1 §§1.1–1.3"],
      ["DM02-REV", "2.R", "Propositional Logic, Logical Connectives and Truth Tables — Chapter Last-Minute Revision", "Mandatory revision", "Chapter summary; key definitions and notation; core laws, theorems and algorithms; representative worked problems; common errors; exam-focused recall and self-check questions", "Rosen Ch. 1 §§1.1–1.3; Tremblay Ch. 1 §§1-1–1-2; Schaum Ch. 4 §§4.2–4.5; Mendelson Ch. 1 §§1.1–1.3"],
    ]],
  ["DM03", 3, "Part I — Mathematical Logic and Proof Techniques", "Predicate Logic, Quantifiers and First-Order Logic", "chapter-3-predicate-logic-quantifiers-and-first-order-logic",
    { theme: "Predicate / first-order logic", rosen: "Rosen Ch. 1 §§1.4–1.5", tremblayManohar: "Tremblay Ch. 1 §1-5", schaum: "Schaum Ch. 4 §§4.10–4.11", mendelson: "Mendelson Ch. 2 §§2.1–2.2", notes: "Mendelson used selectively; advanced model theory beyond core" },
    [
      ["DM03-T01", "3.1", "Predicates and propositional functions", "Topic", "Predicates and variables; Domains of discourse; Open sentences and truth sets", "Rosen Ch. 1 §§1.4–1.5; Tremblay Ch. 1 §1-5; Schaum Ch. 4 §§4.10–4.11; Mendelson Ch. 2 §§2.1–2.2"],
      ["DM03-T02", "3.2", "Universal and existential quantifiers", "Topic", "Universal quantification; Existential quantification; Quantifier notation and interpretation", "Rosen Ch. 1 §§1.4–1.5; Tremblay Ch. 1 §1-5; Schaum Ch. 4 §§4.10–4.11; Mendelson Ch. 2 §§2.1–2.2"],
      ["DM03-T03", "3.3", "Bound and free variables; scope of quantifiers", "Topic", "Bound and free variables; Scope and nesting; Variable substitution and interpretation", "Rosen Ch. 1 §§1.4–1.5; Tremblay Ch. 1 §1-5; Schaum Ch. 4 §§4.10–4.11; Mendelson Ch. 2 §§2.1–2.2"],
      ["DM03-T04", "3.4", "Nested quantifiers and order of quantification", "Topic", "Nested universal and existential quantifiers; Order and meaning; Translating quantified statements", "Rosen Ch. 1 §§1.4–1.5; Tremblay Ch. 1 §1-5; Schaum Ch. 4 §§4.10–4.11; Mendelson Ch. 2 §§2.1–2.2"],
      ["DM03-T05", "3.5", "Negating quantified statements and logical translation", "Topic", "Negation of universal and existential statements; Quantifier equivalences; Translating English statements", "Rosen Ch. 1 §§1.4–1.5; Tremblay Ch. 1 §1-5; Schaum Ch. 4 §§4.10–4.11; Mendelson Ch. 2 §§2.1–2.2"],
      ["DM03-REV", "3.R", "Predicate Logic, Quantifiers and First-Order Logic — Chapter Last-Minute Revision", "Mandatory revision", "Chapter summary; key definitions and notation; core laws, theorems and algorithms; representative worked problems; common errors; exam-focused recall and self-check questions", "Rosen Ch. 1 §§1.4–1.5; Tremblay Ch. 1 §1-5; Schaum Ch. 4 §§4.10–4.11; Mendelson Ch. 2 §§2.1–2.2"],
    ]],
  ["DM04", 4, "Part I — Mathematical Logic and Proof Techniques", "Logical Equivalence, Normal Forms and Rules of Inference", "chapter-4-logical-equivalence-normal-forms-and-rules-of-inference",
    { theme: "Equivalence / normal forms / inference", rosen: "Rosen Ch. 1 §§1.3, 1.6", tremblayManohar: "Tremblay Ch. 1 §§1-3–1-6", schaum: "Schaum Ch. 4 §§4.5–4.9", mendelson: "Mendelson Ch. 1", notes: "Tremblay gives detailed normal forms and inference topics" },
    [
      ["DM04-T01", "4.1", "Logical equivalence and laws of logic", "Topic", "Logical equivalence; Fundamental equivalence laws; De Morgan's laws and implication laws", "Rosen Ch. 1 §§1.3, 1.6; Tremblay Ch. 1 §§1-3–1-6; Schaum Ch. 4 §§4.5–4.9; Mendelson Ch. 1"],
      ["DM04-T02", "4.2", "Tautologies, contradictions and contingencies", "Topic", "Tautologies and contradictions; Contingencies; Testing equivalence with truth tables", "Rosen Ch. 1 §§1.3, 1.6; Tremblay Ch. 1 §§1-3–1-6; Schaum Ch. 4 §§4.5–4.9; Mendelson Ch. 1"],
      ["DM04-T03", "4.3", "Conjunctive and disjunctive normal forms", "Topic", "CNF and DNF; Principal normal forms; Conversion and simplification", "Rosen Ch. 1 §§1.3, 1.6; Tremblay Ch. 1 §§1-3–1-6; Schaum Ch. 4 §§4.5–4.9; Mendelson Ch. 1"],
      ["DM04-T04", "4.4", "Rules of inference and valid arguments", "Topic", "Modus ponens and modus tollens; Hypothetical and disjunctive syllogisms; Rules involving quantifiers", "Rosen Ch. 1 §§1.3, 1.6; Tremblay Ch. 1 §§1-3–1-6; Schaum Ch. 4 §§4.5–4.9; Mendelson Ch. 1"],
      ["DM04-T05", "4.5", "Applications of logical equivalence and inference", "Topic", "Deriving conclusions; Validity of arguments; Logical reasoning in proofs and computing", "Rosen Ch. 1 §§1.3, 1.6; Tremblay Ch. 1 §§1-3–1-6; Schaum Ch. 4 §§4.5–4.9; Mendelson Ch. 1"],
      ["DM04-REV", "4.R", "Logical Equivalence, Normal Forms and Rules of Inference — Chapter Last-Minute Revision", "Mandatory revision", "Chapter summary; key definitions and notation; core laws, theorems and algorithms; representative worked problems; common errors; exam-focused recall and self-check questions", "Rosen Ch. 1 §§1.3, 1.6; Tremblay Ch. 1 §§1-3–1-6; Schaum Ch. 4 §§4.5–4.9; Mendelson Ch. 1"],
    ]],
  ["DM05", 5, "Part I — Mathematical Logic and Proof Techniques", "Mathematical Proof Techniques and Proof Strategies", "chapter-5-mathematical-proof-techniques-and-proof-strategies",
    { theme: "Proof methods", rosen: "Rosen Ch. 1 §§1.7–1.8; Ch. 5 §§5.1–5.2", tremblayManohar: "Tremblay Ch. 1 §1-4", schaum: "Schaum Ch. 1 §1.8; Ch. 11 §11.3", mendelson: "Mendelson Chs. 1–3 (advanced)", notes: "Proof techniques kept distinct from induction chapter DM12" },
    [
      ["DM05-T01", "5.1", "Direct proofs and proof structure", "Topic", "Assumptions and conclusions; Direct proof construction; Proof organization and mathematical writing", "Rosen Ch. 1 §§1.7–1.8; Ch. 5 §§5.1–5.2; Tremblay Ch. 1 §1-4; Schaum Ch. 1 §1.8; Ch. 11 §11.3; Mendelson Chs. 1–3 (advanced)"],
      ["DM05-T02", "5.2", "Proof by contrapositive and contradiction", "Topic", "Contrapositive method; Contradiction method; Choosing an appropriate proof strategy", "Rosen Ch. 1 §§1.7–1.8; Ch. 5 §§5.1–5.2; Tremblay Ch. 1 §1-4; Schaum Ch. 1 §1.8; Ch. 11 §11.3; Mendelson Chs. 1–3 (advanced)"],
      ["DM05-T03", "5.3", "Proof by cases and existence proofs", "Topic", "Proof by cases; Constructive and non-constructive existence proofs; Uniqueness proofs", "Rosen Ch. 1 §§1.7–1.8; Ch. 5 §§5.1–5.2; Tremblay Ch. 1 §1-4; Schaum Ch. 1 §1.8; Ch. 11 §11.3; Mendelson Chs. 1–3 (advanced)"],
      ["DM05-T04", "5.4", "Counterexamples and disproof", "Topic", "Disproving universal statements; Constructing counterexamples; Common proof errors and invalid reasoning", "Rosen Ch. 1 §§1.7–1.8; Ch. 5 §§5.1–5.2; Tremblay Ch. 1 §1-4; Schaum Ch. 1 §1.8; Ch. 11 §11.3; Mendelson Chs. 1–3 (advanced)"],
      ["DM05-T05", "5.5", "Proof strategy, presentation and mathematical communication", "Topic", "Selecting proof methods; Structuring multi-step arguments; Clear mathematical exposition", "Rosen Ch. 1 §§1.7–1.8; Ch. 5 §§5.1–5.2; Tremblay Ch. 1 §1-4; Schaum Ch. 1 §1.8; Ch. 11 §11.3; Mendelson Chs. 1–3 (advanced)"],
      ["DM05-REV", "5.R", "Mathematical Proof Techniques and Proof Strategies — Chapter Last-Minute Revision", "Mandatory revision", "Chapter summary; key definitions and notation; core laws, theorems and algorithms; representative worked problems; common errors; exam-focused recall and self-check questions", "Rosen Ch. 1 §§1.7–1.8; Ch. 5 §§5.1–5.2; Tremblay Ch. 1 §1-4; Schaum Ch. 1 §1.8; Ch. 11 §11.3; Mendelson Chs. 1–3"],
    ]],
  ["DM06", 6, "Part II — Sets, Functions and Relations", "Set Theory, Set Operations and Set Identities", "chapter-6-set-theory-set-operations-and-set-identities",
    { theme: "Set theory", rosen: "Rosen Ch. 2 §§2.1–2.2", tremblayManohar: "Tremblay Ch. 2 §2-1", schaum: "Schaum Ch. 1 §§1.1–1.7", mendelson: "Mendelson Ch. 4 (axiomatic set theory)", notes: "Mendelson advanced topics excluded from core unless approved" },
    [
      ["DM06-T01", "6.1", "Sets, elements and set representation", "Topic", "Set notation and membership; Roster and set-builder forms; Empty, finite and infinite sets", "Rosen Ch. 2 §§2.1–2.2; Tremblay Ch. 2 §2-1; Schaum Ch. 1 §§1.1–1.7; Mendelson Ch. 4 (axiomatic set theory)"],
      ["DM06-T02", "6.2", "Subsets, equality and power sets", "Topic", "Subset and proper subset; Set equality; Power sets and cardinality", "Rosen Ch. 2 §§2.1–2.2; Tremblay Ch. 2 §2-1; Schaum Ch. 1 §§1.1–1.7; Mendelson Ch. 4 (axiomatic set theory)"],
      ["DM06-T03", "6.3", "Set operations and Venn diagrams", "Topic", "Union, intersection and difference; Complement and symmetric difference; Venn diagram representation", "Rosen Ch. 2 §§2.1–2.2; Tremblay Ch. 2 §2-1; Schaum Ch. 1 §§1.1–1.7; Mendelson Ch. 4 (axiomatic set theory)"],
      ["DM06-T04", "6.4", "Set identities and algebra of sets", "Topic", "Commutative, associative and distributive laws; De Morgan's laws for sets; Simplification of set expressions", "Rosen Ch. 2 §§2.1–2.2; Tremblay Ch. 2 §2-1; Schaum Ch. 1 §§1.1–1.7; Mendelson Ch. 4 (axiomatic set theory)"],
      ["DM06-T05", "6.5", "Cartesian products and indexed families of sets", "Topic", "Ordered pairs and Cartesian products; Relations to product sets; Indexed collections and unions/intersections", "Rosen Ch. 2 §§2.1–2.2; Tremblay Ch. 2 §2-1; Schaum Ch. 1 §§1.1–1.7; Mendelson Ch. 4 (axiomatic set theory)"],
      ["DM06-REV", "6.R", "Set Theory, Set Operations and Set Identities — Chapter Last-Minute Revision", "Mandatory revision", "Chapter summary; key definitions and notation; core laws, theorems and algorithms; representative worked problems; common errors; exam-focused recall and self-check questions", "Rosen Ch. 2 §§2.1–2.2; Tremblay Ch. 2 §2-1; Schaum Ch. 1 §§1.1–1.7; Mendelson Ch. 4"],
    ]],
  ["DM07", 7, "Part II — Sets, Functions and Relations", "Functions, Sequences, Cardinality and Mathematical Structures", "chapter-7-functions-sequences-cardinality-and-mathematical-structures",
    { theme: "Functions / sequences / cardinality", rosen: "Rosen Ch. 2 §§2.3–2.5", tremblayManohar: "Tremblay Ch. 2 §§2-4, 2-5.2", schaum: "Schaum Ch. 3 §§3.2–3.7", mendelson: "Mendelson Ch. 4 §4.3", notes: "Cardinality includes finite/countable concepts; avoid set-theory duplication" },
    [
      ["DM07-T01", "7.1", "Functions, domains, codomains and ranges", "Topic", "Function definition and notation; Domain, codomain and range; Function evaluation and equality", "Rosen Ch. 2 §§2.3–2.5; Tremblay Ch. 2 §§2-4, 2-5.2; Schaum Ch. 3 §§3.2–3.7; Mendelson Ch. 4 §4.3"],
      ["DM07-T02", "7.2", "Injective, surjective and bijective functions", "Topic", "One-to-one and onto functions; Bijective functions; Testing and proving function properties", "Rosen Ch. 2 §§2.3–2.5; Tremblay Ch. 2 §§2-4, 2-5.2; Schaum Ch. 3 §§3.2–3.7; Mendelson Ch. 4 §4.3"],
      ["DM07-T03", "7.3", "Composition and inverse functions", "Topic", "Function composition; Identity functions; Inverse functions and conditions for existence", "Rosen Ch. 2 §§2.3–2.5; Tremblay Ch. 2 §§2-4, 2-5.2; Schaum Ch. 3 §§3.2–3.7; Mendelson Ch. 4 §4.3"],
      ["DM07-T04", "7.4", "Sequences and summations", "Topic", "Sequence notation and recurrence descriptions; Arithmetic and geometric sequences; Summation notation and standard sums", "Rosen Ch. 2 §§2.3–2.5; Tremblay Ch. 2 §§2-4, 2-5.2; Schaum Ch. 3 §§3.2–3.7; Mendelson Ch. 4 §4.3"],
      ["DM07-T05", "7.5", "Finite, countable and uncountable sets", "Topic", "Finite and infinite cardinality; Countability and countable sets; Basic comparisons of cardinality", "Rosen Ch. 2 §§2.3–2.5; Tremblay Ch. 2 §§2-4, 2-5.2; Schaum Ch. 3 §§3.2–3.7; Mendelson Ch. 4 §4.3"],
      ["DM07-REV", "7.R", "Functions, Sequences, Cardinality and Mathematical Structures — Chapter Last-Minute Revision", "Mandatory revision", "Chapter summary; key definitions and notation; core laws, theorems and algorithms; representative worked problems; common errors; exam-focused recall and self-check questions", "Rosen Ch. 2 §§2.3–2.5; Tremblay Ch. 2 §§2-4, 2-5.2; Schaum Ch. 3 §§3.2–3.7; Mendelson Ch. 4 §4.3"],
    ]],
  ["DM08", 8, "Part II — Sets, Functions and Relations", "Relations, Properties, Equivalence Relations and Closures", "chapter-8-relations-properties-equivalence-relations-and-closures",
    { theme: "Relations", rosen: "Rosen Ch. 9 §§9.1–9.5", tremblayManohar: "Tremblay Ch. 2 §§2-2–2-3", schaum: "Schaum Ch. 2 §§2.1–2.8", mendelson: "Not a primary source for this chapter", notes: "Relations and their properties form the core; partial orders developed separately in DM09" },
    [
      ["DM08-T01", "8.1", "Relations and their representations", "Topic", "Binary relations and ordered pairs; Relations as sets of pairs; Matrix and digraph representations", "Rosen Ch. 9 §§9.1–9.5; Tremblay Ch. 2 §§2-2–2-3; Schaum Ch. 2 §§2.1–2.8"],
      ["DM08-T02", "8.2", "Properties of relations", "Topic", "Reflexive, irreflexive and symmetric relations; Antisymmetric and transitive relations; Testing relation properties", "Rosen Ch. 9 §§9.1–9.5; Tremblay Ch. 2 §§2-2–2-3; Schaum Ch. 2 §§2.1–2.8"],
      ["DM08-T03", "8.3", "Equivalence relations and equivalence classes", "Topic", "Equivalence relation conditions; Equivalence classes; Partitions induced by equivalence relations", "Rosen Ch. 9 §§9.1–9.5; Tremblay Ch. 2 §§2-2–2-3; Schaum Ch. 2 §§2.1–2.8"],
      ["DM08-T04", "8.4", "Closures of relations", "Topic", "Reflexive, symmetric and transitive closures; Computing closures; Relation matrices and reachability", "Rosen Ch. 9 §§9.1–9.5; Tremblay Ch. 2 §§2-2–2-3; Schaum Ch. 2 §§2.1–2.8"],
      ["DM08-T05", "8.5", "Applications of relations in computer science", "Topic", "Database and information relations; Dependency and reachability relations; Modelling with relations", "Rosen Ch. 9 §§9.1–9.5; Tremblay Ch. 2 §§2-2–2-3; Schaum Ch. 2 §§2.1–2.8"],
      ["DM08-REV", "8.R", "Relations, Properties, Equivalence Relations and Closures — Chapter Last-Minute Revision", "Mandatory revision", "Chapter summary; key definitions and notation; core laws, theorems and algorithms; representative worked problems; common errors; exam-focused recall and self-check questions", "Rosen Ch. 9 §§9.1–9.5; Tremblay Ch. 2 §§2-2–2-3; Schaum Ch. 2 §§2.1–2.8"],
    ]],
  ["DM09", 9, "Part II — Sets, Functions and Relations", "Partial Orders, Posets, Hasse Diagrams and Lattices", "chapter-9-partial-orders-posets-hasse-diagrams-and-lattices",
    { theme: "Partial orders / lattices", rosen: "Rosen Ch. 9 §§9.6–9.7", tremblayManohar: "Tremblay Ch. 2 (order relations)", schaum: "Schaum Ch. 2 (relations and order)", mendelson: "Not a primary source for this chapter", notes: "Posets and lattices are kept distinct from equivalence relations" },
    [
      ["DM09-T01", "9.1", "Partial orders and partially ordered sets", "Topic", "Partial-order properties; Posets; Comparable and incomparable elements", "Rosen Ch. 9 §§9.6–9.7; Tremblay Ch. 2 (order relations); Schaum Ch. 2 (relations and order)"],
      ["DM09-T02", "9.2", "Total orders, well-orders and ordered sets", "Topic", "Total and linear orders; Well-ordered sets; Examples and comparisons", "Rosen Ch. 9 §§9.6–9.7; Tremblay Ch. 2 (order relations); Schaum Ch. 2 (relations and order)"],
      ["DM09-T03", "9.3", "Hasse diagrams and extremal elements", "Topic", "Hasse diagram construction; Minimal, maximal, least and greatest elements; Upper and lower bounds", "Rosen Ch. 9 §§9.6–9.7; Tremblay Ch. 2 (order relations); Schaum Ch. 2 (relations and order)"],
      ["DM09-T04", "9.4", "Lattices and lattice properties", "Topic", "Meet and join; Lattice laws; Bounded and complemented lattices", "Rosen Ch. 9 §§9.6–9.7; Tremblay Ch. 2 (order relations); Schaum Ch. 2 (relations and order)"],
      ["DM09-T05", "9.5", "Applications of posets and lattices", "Topic", "Hierarchy and dependency modelling; Information ordering; Applications in computer science", "Rosen Ch. 9 §§9.6–9.7; Tremblay Ch. 2 (order relations); Schaum Ch. 2 (relations and order)"],
      ["DM09-REV", "9.R", "Partial Orders, Posets, Hasse Diagrams and Lattices — Chapter Last-Minute Revision", "Mandatory revision", "Chapter summary; key definitions and notation; core laws, theorems and algorithms; representative worked problems; common errors; exam-focused recall and self-check questions", "Rosen Ch. 9 §§9.6–9.7; Tremblay Ch. 2; Schaum Ch. 2"],
    ]],
  ["DM10", 10, "Part III — Algorithms, Number Theory and Recursion", "Algorithms, Growth of Functions and Complexity", "chapter-10-algorithms-growth-of-functions-and-complexity",
    { theme: "Algorithms / complexity", rosen: "Rosen Ch. 3 §§3.1–3.3", tremblayManohar: "Tremblay Ch. 3 §§3-1–3-2", schaum: "Schaum Ch. 5", mendelson: "Not applicable", notes: "Algorithm analysis is introductory; advanced algorithm design belongs to DAA" },
    [
      ["DM10-T01", "10.1", "Algorithms and algorithm specification", "Topic", "Algorithm concept and properties; Pseudocode and flow of control; Input, output and correctness", "Rosen Ch. 3 §§3.1–3.3; Tremblay Ch. 3 §§3-1–3-2; Schaum Ch. 5"],
      ["DM10-T02", "10.2", "Searching and sorting algorithms", "Topic", "Linear and binary search; Elementary sorting methods; Algorithm tracing and operation counts", "Rosen Ch. 3 §§3.1–3.3; Tremblay Ch. 3 §§3-1–3-2; Schaum Ch. 5"],
      ["DM10-T03", "10.3", "Growth of functions and asymptotic notation", "Topic", "Big-O, Big-Omega and Big-Theta; Asymptotic comparisons; Common growth rates", "Rosen Ch. 3 §§3.1–3.3; Tremblay Ch. 3 §§3-1–3-2; Schaum Ch. 5"],
      ["DM10-T04", "10.4", "Time and space complexity", "Topic", "Basic time-complexity analysis; Space requirements; Best, average and worst cases", "Rosen Ch. 3 §§3.1–3.3; Tremblay Ch. 3 §§3-1–3-2; Schaum Ch. 5"],
      ["DM10-T05", "10.5", "Algorithmic problem-solving and correctness", "Topic", "Problem specification; Correctness arguments; Efficiency and practical algorithm selection", "Rosen Ch. 3 §§3.1–3.3; Tremblay Ch. 3 §§3-1–3-2; Schaum Ch. 5"],
      ["DM10-REV", "10.R", "Algorithms, Growth of Functions and Complexity — Chapter Last-Minute Revision", "Mandatory revision", "Chapter summary; key definitions and notation; core laws, theorems and algorithms; representative worked problems; common errors; exam-focused recall and self-check questions", "Rosen Ch. 3 §§3.1–3.3; Tremblay Ch. 3 §§3-1–3-2; Schaum Ch. 5"],
    ]],
  ["DM11", 11, "Part III — Algorithms, Number Theory and Recursion", "Number Theory, Divisibility and Modular Arithmetic", "chapter-11-number-theory-divisibility-and-modular-arithmetic",
    { theme: "Number theory", rosen: "Rosen Ch. 4 §§4.1–4.4", tremblayManohar: "Tremblay Ch. 4", schaum: "Schaum Ch. 6", mendelson: "Not applicable", notes: "Number-theoretic foundations and modular arithmetic; cryptography applications treated only at introductory level" },
    [
      ["DM11-T01", "11.1", "Divisibility and prime numbers", "Topic", "Divisibility properties; Prime and composite numbers; Fundamental theorem of arithmetic", "Rosen Ch. 4 §§4.1–4.4; Tremblay Ch. 4; Schaum Ch. 6"],
      ["DM11-T02", "11.2", "Greatest common divisors and Euclidean algorithm", "Topic", "GCD and relatively prime integers; Euclidean algorithm; Extended Euclidean algorithm", "Rosen Ch. 4 §§4.1–4.4; Tremblay Ch. 4; Schaum Ch. 6"],
      ["DM11-T03", "11.3", "Integers, congruences and modular arithmetic", "Topic", "Congruence modulo n; Modular addition and multiplication; Residue classes", "Rosen Ch. 4 §§4.1–4.4; Tremblay Ch. 4; Schaum Ch. 6"],
      ["DM11-T04", "11.4", "Solving congruences and modular equations", "Topic", "Linear congruences; Modular inverses; Basic systems of congruences", "Rosen Ch. 4 §§4.1–4.4; Tremblay Ch. 4; Schaum Ch. 6"],
      ["DM11-T05", "11.5", "Applications of number theory in computing", "Topic", "Integer arithmetic in algorithms; Modular arithmetic applications; Introductory cryptographic context", "Rosen Ch. 4 §§4.1–4.4; Tremblay Ch. 4; Schaum Ch. 6"],
      ["DM11-REV", "11.R", "Number Theory, Divisibility and Modular Arithmetic — Chapter Last-Minute Revision", "Mandatory revision", "Chapter summary; key definitions and notation; core laws, theorems and algorithms; representative worked problems; common errors; exam-focused recall and self-check questions", "Rosen Ch. 4 §§4.1–4.4; Tremblay Ch. 4; Schaum Ch. 6"],
    ]],
  ["DM12", 12, "Part III — Algorithms, Number Theory and Recursion", "Mathematical Induction, Recursion and Recursive Definitions", "chapter-12-mathematical-induction-recursion-and-recursive-definitions",
    { theme: "Induction / recursion", rosen: "Rosen Ch. 5 §§5.1–5.3", tremblayManohar: "Tremblay Ch. 3 (induction and recursion)", schaum: "Schaum Ch. 11 §§11.1–11.3", mendelson: "Not applicable", notes: "Induction and recursive definitions; recurrence solving is developed separately in DM13" },
    [
      ["DM12-T01", "12.1", "Principle of mathematical induction", "Topic", "Base case and inductive step; Standard induction; Proof structure and common errors", "Rosen Ch. 5 §§5.1–5.3; Tremblay Ch. 3 (induction and recursion); Schaum Ch. 11 §§11.1–11.3"],
      ["DM12-T02", "12.2", "Strong induction and well-ordering", "Topic", "Strong induction; Principle of well-ordering; Choosing induction hypotheses", "Rosen Ch. 5 §§5.1–5.3; Tremblay Ch. 3 (induction and recursion); Schaum Ch. 11 §§11.1–11.3"],
      ["DM12-T03", "12.3", "Recursive definitions and recursive sequences", "Topic", "Recursive definitions; Initial conditions; Recursive sequences and examples", "Rosen Ch. 5 §§5.1–5.3; Tremblay Ch. 3 (induction and recursion); Schaum Ch. 11 §§11.1–11.3"],
      ["DM12-T04", "12.4", "Recursive algorithms and program correctness", "Topic", "Recursive algorithm structure; Termination and correctness; Recursion tracing", "Rosen Ch. 5 §§5.1–5.3; Tremblay Ch. 3 (induction and recursion); Schaum Ch. 11 §§11.1–11.3"],
      ["DM12-T05", "12.5", "Applications of induction and recursion", "Topic", "Summation and divisibility proofs; Recursive structures; Inductive reasoning in computer science", "Rosen Ch. 5 §§5.1–5.3; Tremblay Ch. 3 (induction and recursion); Schaum Ch. 11 §§11.1–11.3"],
      ["DM12-REV", "12.R", "Mathematical Induction, Recursion and Recursive Definitions — Chapter Last-Minute Revision", "Mandatory revision", "Chapter summary; key definitions and notation; core laws, theorems and algorithms; representative worked problems; common errors; exam-focused recall and self-check questions", "Rosen Ch. 5 §§5.1–5.3; Tremblay Ch. 3; Schaum Ch. 11 §§11.1–11.3"],
    ]],
  ["DM13", 13, "Part III — Algorithms, Number Theory and Recursion", "Recurrence Relations and Their Applications", "chapter-13-recurrence-relations-and-their-applications",
    { theme: "Recurrence relations", rosen: "Rosen Ch. 5 §§5.4–5.6", tremblayManohar: "Tremblay Ch. 3 (recurrence relations)", schaum: "Schaum Ch. 11", mendelson: "Not applicable", notes: "Recurrence modelling and elementary solution methods; advanced algorithm recurrence analysis belongs to DAA" },
    [
      ["DM13-T01", "13.1", "Recurrence relations and initial conditions", "Topic", "Definition and order of recurrence relations; Initial conditions; Modelling sequences recursively", "Rosen Ch. 5 §§5.4–5.6; Tremblay Ch. 3 (recurrence relations); Schaum Ch. 11"],
      ["DM13-T02", "13.2", "Linear recurrence relations", "Topic", "Linear and homogeneous recurrences; Constant coefficients; Characteristic roots", "Rosen Ch. 5 §§5.4–5.6; Tremblay Ch. 3 (recurrence relations); Schaum Ch. 11"],
      ["DM13-T03", "13.3", "Methods for solving recurrence relations", "Topic", "Iteration and substitution; Characteristic equation method; Particular and general solutions", "Rosen Ch. 5 §§5.4–5.6; Tremblay Ch. 3 (recurrence relations); Schaum Ch. 11"],
      ["DM13-T04", "13.4", "Generating functions and recurrence relations", "Topic", "Ordinary generating functions; Basic operations; Using generating functions to solve recurrences", "Rosen Ch. 5 §§5.4–5.6; Tremblay Ch. 3 (recurrence relations); Schaum Ch. 11"],
      ["DM13-T05", "13.5", "Applications of recurrence relations", "Topic", "Counting problems; Sequence and combinatorial models; Introductory algorithmic applications", "Rosen Ch. 5 §§5.4–5.6; Tremblay Ch. 3 (recurrence relations); Schaum Ch. 11"],
      ["DM13-REV", "13.R", "Recurrence Relations and Their Applications — Chapter Last-Minute Revision", "Mandatory revision", "Chapter summary; key definitions and notation; core laws, theorems and algorithms; representative worked problems; common errors; exam-focused recall and self-check questions", "Rosen Ch. 5 §§5.4–5.6; Tremblay Ch. 3; Schaum Ch. 11"],
    ]],
  ["DM14", 14, "Part IV — Counting and Discrete Probability", "Basic Counting Principles, Permutations and Combinations", "chapter-14-basic-counting-principles-permutations-and-combinations",
    { theme: "Basic counting", rosen: "Rosen Ch. 6 §§6.1–6.3", tremblayManohar: "Tremblay Ch. 5 (counting)", schaum: "Schaum Ch. 7", mendelson: "Not applicable", notes: "Fundamental counting, permutations and combinations; advanced counting techniques reserved for DM15" },
    [
      ["DM14-T01", "14.1", "Basic counting principles", "Topic", "Sum rule and product rule; Counting by cases; Complementary counting", "Rosen Ch. 6 §§6.1–6.3; Tremblay Ch. 5 (counting); Schaum Ch. 7"],
      ["DM14-T02", "14.2", "Permutations and arrangements", "Topic", "Permutations of distinct objects; Arrangements with repetition; Circular permutations", "Rosen Ch. 6 §§6.1–6.3; Tremblay Ch. 5 (counting); Schaum Ch. 7"],
      ["DM14-T03", "14.3", "Combinations and selections", "Topic", "Combinations without repetition; Combinations with repetition; Binomial coefficients", "Rosen Ch. 6 §§6.1–6.3; Tremblay Ch. 5 (counting); Schaum Ch. 7"],
      ["DM14-T04", "14.4", "Binomial theorem and combinatorial identities", "Topic", "Binomial expansion; Pascal identity; Basic combinatorial proofs and identities", "Rosen Ch. 6 §§6.1–6.3; Tremblay Ch. 5 (counting); Schaum Ch. 7"],
      ["DM14-T05", "14.5", "Applications of elementary counting", "Topic", "Counting arrangements and selections; Counting in computing; Translating problems into counting models", "Rosen Ch. 6 §§6.1–6.3; Tremblay Ch. 5 (counting); Schaum Ch. 7"],
      ["DM14-REV", "14.R", "Basic Counting Principles, Permutations and Combinations — Chapter Last-Minute Revision", "Mandatory revision", "Chapter summary; key definitions and notation; core laws, theorems and algorithms; representative worked problems; common errors; exam-focused recall and self-check questions", "Rosen Ch. 6 §§6.1–6.3; Tremblay Ch. 5; Schaum Ch. 7"],
    ]],
  ["DM15", 15, "Part IV — Counting and Discrete Probability", "Advanced Counting, Pigeonhole Principle and Inclusion–Exclusion", "chapter-15-advanced-counting-pigeonhole-principle-and-inclusion-exclusion",
    { theme: "Advanced counting", rosen: "Rosen Ch. 6 §§6.4–6.5", tremblayManohar: "Tremblay Ch. 5 (advanced counting)", schaum: "Schaum Ch. 7", mendelson: "Not applicable", notes: "Pigeonhole and inclusion-exclusion are distinct from elementary counting in DM14" },
    [
      ["DM15-T01", "15.1", "Pigeonhole principle", "Topic", "Basic pigeonhole principle; Generalized pigeonhole principle; Applications and proof patterns", "Rosen Ch. 6 §§6.4–6.5; Tremblay Ch. 5 (advanced counting); Schaum Ch. 7"],
      ["DM15-T02", "15.2", "Principle of inclusion and exclusion", "Topic", "Two-set and three-set inclusion-exclusion; General formula; Counting with overlapping conditions", "Rosen Ch. 6 §§6.4–6.5; Tremblay Ch. 5 (advanced counting); Schaum Ch. 7"],
      ["DM15-T03", "15.3", "Derangements and restricted arrangements", "Topic", "Derangements; Restricted permutations; Introductory counting of constrained arrangements", "Rosen Ch. 6 §§6.4–6.5; Tremblay Ch. 5 (advanced counting); Schaum Ch. 7"],
      ["DM15-T04", "15.4", "Combinatorial arguments and counting identities", "Topic", "Combinatorial proofs; Double counting; Applications of counting identities", "Rosen Ch. 6 §§6.4–6.5; Tremblay Ch. 5 (advanced counting); Schaum Ch. 7"],
      ["DM15-T05", "15.5", "Applications of advanced counting", "Topic", "Counting constrained objects; Counting with exclusions; Computer science and discrete modelling applications", "Rosen Ch. 6 §§6.4–6.5; Tremblay Ch. 5 (advanced counting); Schaum Ch. 7"],
      ["DM15-REV", "15.R", "Advanced Counting, Pigeonhole Principle and Inclusion–Exclusion — Chapter Last-Minute Revision", "Mandatory revision", "Chapter summary; key definitions and notation; core laws, theorems and algorithms; representative worked problems; common errors; exam-focused recall and self-check questions", "Rosen Ch. 6 §§6.4–6.5; Tremblay Ch. 5; Schaum Ch. 7"],
    ]],
  ["DM16", 16, "Part IV — Counting and Discrete Probability", "Discrete Probability, Conditional Probability and Expected Value", "chapter-16-discrete-probability-conditional-probability-and-expected-value",
    { theme: "Discrete probability", rosen: "Rosen Ch. 7 §§7.1–7.4", tremblayManohar: "Tremblay Ch. 5 (probability)", schaum: "Schaum Ch. 8", mendelson: "Not applicable", notes: "Discrete probability concepts and finite sample spaces; advanced statistics belongs to Probability and Statistics subject" },
    [
      ["DM16-T01", "16.1", "Probability spaces and sample spaces", "Topic", "Experiments and outcomes; Sample spaces and events; Equally likely outcomes and probability axioms", "Rosen Ch. 7 §§7.1–7.4; Tremblay Ch. 5 (probability); Schaum Ch. 8"],
      ["DM16-T02", "16.2", "Conditional probability and independence", "Topic", "Conditional probability; Independent events; Multiplication rule and event relationships", "Rosen Ch. 7 §§7.1–7.4; Tremblay Ch. 5 (probability); Schaum Ch. 8"],
      ["DM16-T03", "16.3", "Bayes' theorem and total probability", "Topic", "Law of total probability; Bayes' theorem; Applications to discrete problems", "Rosen Ch. 7 §§7.1–7.4; Tremblay Ch. 5 (probability); Schaum Ch. 8"],
      ["DM16-T04", "16.4", "Random variables and probability distributions", "Topic", "Discrete random variables; Probability mass functions; Expected value and variance", "Rosen Ch. 7 §§7.1–7.4; Tremblay Ch. 5 (probability); Schaum Ch. 8"],
      ["DM16-T05", "16.5", "Applications of discrete probability", "Topic", "Counting-based probability; Conditional reasoning; Basic computing and reliability examples", "Rosen Ch. 7 §§7.1–7.4; Tremblay Ch. 5 (probability); Schaum Ch. 8"],
      ["DM16-REV", "16.R", "Discrete Probability, Conditional Probability and Expected Value — Chapter Last-Minute Revision", "Mandatory revision", "Chapter summary; key definitions and notation; core laws, theorems and algorithms; representative worked problems; common errors; exam-focused recall and self-check questions", "Rosen Ch. 7 §§7.1–7.4; Tremblay Ch. 5; Schaum Ch. 8"],
    ]],
  ["DM17", 17, "Part V — Graph Theory and Trees", "Graph Theory: Fundamentals, Representations and Properties", "chapter-17-graph-theory-fundamentals-representations-and-properties",
    { theme: "Graph fundamentals", rosen: "Rosen Ch. 10 §§10.1–10.4", tremblayManohar: "Tremblay Ch. 4 (graphs)", schaum: "Schaum Ch. 9", mendelson: "Not applicable", notes: "Graph definitions and properties; algorithmic treatments are expanded in DM18" },
    [
      ["DM17-T01", "17.1", "Graphs, vertices and edges", "Topic", "Graph definitions and notation; Simple graphs and multigraphs; Directed and undirected graphs", "Rosen Ch. 10 §§10.1–10.4; Tremblay Ch. 4 (graphs); Schaum Ch. 9"],
      ["DM17-T02", "17.2", "Graph terminology and special types of graphs", "Topic", "Degree and adjacency; Complete, regular and bipartite graphs; Subgraphs and graph isomorphism", "Rosen Ch. 10 §§10.1–10.4; Tremblay Ch. 4 (graphs); Schaum Ch. 9"],
      ["DM17-T03", "17.3", "Graph representations", "Topic", "Adjacency matrices; Adjacency lists; Incidence matrices and representation comparison", "Rosen Ch. 10 §§10.1–10.4; Tremblay Ch. 4 (graphs); Schaum Ch. 9"],
      ["DM17-T04", "17.4", "Paths, cycles and connectedness", "Topic", "Walks, trails, paths and circuits; Connected graphs; Components and cut vertices", "Rosen Ch. 10 §§10.1–10.4; Tremblay Ch. 4 (graphs); Schaum Ch. 9"],
      ["DM17-T05", "17.5", "Euler and Hamilton paths and circuits", "Topic", "Euler trails and circuits; Hamilton paths and cycles; Conditions and applications", "Rosen Ch. 10 §§10.1–10.4; Tremblay Ch. 4 (graphs); Schaum Ch. 9"],
      ["DM17-REV", "17.R", "Graph Theory: Fundamentals, Representations and Properties — Chapter Last-Minute Revision", "Mandatory revision", "Chapter summary; key definitions and notation; core laws, theorems and algorithms; representative worked problems; common errors; exam-focused recall and self-check questions", "Rosen Ch. 10 §§10.1–10.4; Tremblay Ch. 4; Schaum Ch. 9"],
    ]],
  ["DM18", 18, "Part V — Graph Theory and Trees", "Graph Algorithms, Connectivity, Paths and Graph Applications", "chapter-18-graph-algorithms-connectivity-paths-and-graph-applications",
    { theme: "Graph algorithms", rosen: "Rosen Ch. 10 §§10.5–10.8", tremblayManohar: "Tremblay Ch. 4 (graph algorithms)", schaum: "Schaum Ch. 9", mendelson: "Not applicable", notes: "Graph algorithms and applications; advanced algorithm analysis remains in DAA" },
    [
      ["DM18-T01", "18.1", "Graph traversal: breadth-first and depth-first search", "Topic", "BFS and DFS principles; Traversal trees; Applications and complexity at an introductory level", "Rosen Ch. 10 §§10.5–10.8; Tremblay Ch. 4 (graph algorithms); Schaum Ch. 9"],
      ["DM18-T02", "18.2", "Shortest paths and path algorithms", "Topic", "Shortest-path problem; Basic shortest-path methods; Path reconstruction and applications", "Rosen Ch. 10 §§10.5–10.8; Tremblay Ch. 4 (graph algorithms); Schaum Ch. 9"],
      ["DM18-T03", "18.3", "Planar graphs and graph colouring", "Topic", "Planar graphs and embeddings; Euler's formula; Graph colouring and chromatic number", "Rosen Ch. 10 §§10.5–10.8; Tremblay Ch. 4 (graph algorithms); Schaum Ch. 9"],
      ["DM18-T04", "18.4", "Matching and network flow foundations", "Topic", "Matchings and bipartite matching; Flow networks; Introductory network applications", "Rosen Ch. 10 §§10.5–10.8; Tremblay Ch. 4 (graph algorithms); Schaum Ch. 9"],
      ["DM18-T05", "18.5", "Applications of graphs in computer science", "Topic", "Networks and communication; Dependency and state-transition models; Graph-based problem modelling", "Rosen Ch. 10 §§10.5–10.8; Tremblay Ch. 4 (graph algorithms); Schaum Ch. 9"],
      ["DM18-REV", "18.R", "Graph Algorithms, Connectivity, Paths and Graph Applications — Chapter Last-Minute Revision", "Mandatory revision", "Chapter summary; key definitions and notation; core laws, theorems and algorithms; representative worked problems; common errors; exam-focused recall and self-check questions", "Rosen Ch. 10 §§10.5–10.8; Tremblay Ch. 4; Schaum Ch. 9"],
    ]],
  ["DM19", 19, "Part V — Graph Theory and Trees", "Trees, Rooted Trees, Binary Trees and Tree Algorithms", "chapter-19-trees-rooted-trees-binary-trees-and-tree-algorithms",
    { theme: "Trees", rosen: "Rosen Ch. 11 §§11.1–11.3", tremblayManohar: "Tremblay Ch. 4 (trees)", schaum: "Schaum Ch. 10", mendelson: "Not applicable", notes: "Tree structures and traversal; implementation-specific data structures remain in relevant programming subjects" },
    [
      ["DM19-T01", "19.1", "Trees and basic tree properties", "Topic", "Trees as connected acyclic graphs; Tree properties and characterizations; Leaves and internal vertices", "Rosen Ch. 11 §§11.1–11.3; Tremblay Ch. 4 (trees); Schaum Ch. 10"],
      ["DM19-T02", "19.2", "Rooted trees and ordered trees", "Topic", "Rooted trees and parent-child relationships; Ancestors and descendants; Ordered trees and level/height", "Rosen Ch. 11 §§11.1–11.3; Tremblay Ch. 4 (trees); Schaum Ch. 10"],
      ["DM19-T03", "19.3", "Binary trees and tree traversals", "Topic", "Binary tree properties; Preorder, inorder and postorder traversals; Level-order traversal", "Rosen Ch. 11 §§11.1–11.3; Tremblay Ch. 4 (trees); Schaum Ch. 10"],
      ["DM19-T04", "19.4", "Spanning trees and minimum spanning trees", "Topic", "Spanning trees; Minimum spanning tree concept; Basic construction methods", "Rosen Ch. 11 §§11.1–11.3; Tremblay Ch. 4 (trees); Schaum Ch. 10"],
      ["DM19-T05", "19.5", "Applications of trees in computer science", "Topic", "Hierarchies and expression trees; Search and decision trees; Tree-based modelling", "Rosen Ch. 11 §§11.1–11.3; Tremblay Ch. 4 (trees); Schaum Ch. 10"],
      ["DM19-REV", "19.R", "Trees, Rooted Trees, Binary Trees and Tree Algorithms — Chapter Last-Minute Revision", "Mandatory revision", "Chapter summary; key definitions and notation; core laws, theorems and algorithms; representative worked problems; common errors; exam-focused recall and self-check questions", "Rosen Ch. 11 §§11.1–11.3; Tremblay Ch. 4; Schaum Ch. 10"],
    ]],
  ["DM20", 20, "Part VI — Algebraic Structures and Models of Computation", "Boolean Algebra, Boolean Functions and Logic Circuits", "chapter-20-boolean-algebra-boolean-functions-and-logic-circuits",
    { theme: "Boolean algebra", rosen: "Rosen Ch. 12 §§12.1–12.3", tremblayManohar: "Tremblay Ch. 6 (Boolean algebra)", schaum: "Schaum Ch. 14", mendelson: "Not applicable", notes: "Discrete mathematical treatment of Boolean algebra; hardware-level digital logic belongs to Digital Logic subject" },
    [
      ["DM20-T01", "20.1", "Boolean algebra and Boolean expressions", "Topic", "Boolean variables and operations; Boolean expressions; Fundamental Boolean laws", "Rosen Ch. 12 §§12.1–12.3; Tremblay Ch. 6 (Boolean algebra); Schaum Ch. 14"],
      ["DM20-T02", "20.2", "Boolean functions and truth tables", "Topic", "Boolean functions; Truth-table representation; Function equivalence", "Rosen Ch. 12 §§12.1–12.3; Tremblay Ch. 6 (Boolean algebra); Schaum Ch. 14"],
      ["DM20-T03", "20.3", "Boolean identities and simplification", "Topic", "Boolean identities; Algebraic simplification; Duality principle", "Rosen Ch. 12 §§12.1–12.3; Tremblay Ch. 6 (Boolean algebra); Schaum Ch. 14"],
      ["DM20-T04", "20.4", "Boolean expressions and logic circuits", "Topic", "Basic logic-gate representation; Boolean expressions as circuits; Introductory circuit equivalence", "Rosen Ch. 12 §§12.1–12.3; Tremblay Ch. 6 (Boolean algebra); Schaum Ch. 14"],
      ["DM20-T05", "20.5", "Applications of Boolean algebra in computing", "Topic", "Switching and logical models; Boolean conditions in programming; Applications in digital systems", "Rosen Ch. 12 §§12.1–12.3; Tremblay Ch. 6 (Boolean algebra); Schaum Ch. 14"],
      ["DM20-REV", "20.R", "Boolean Algebra, Boolean Functions and Logic Circuits — Chapter Last-Minute Revision", "Mandatory revision", "Chapter summary; key definitions and notation; core laws, theorems and algorithms; representative worked problems; common errors; exam-focused recall and self-check questions", "Rosen Ch. 12 §§12.1–12.3; Tremblay Ch. 6; Schaum Ch. 14"],
    ]],
  ["DM21", 21, "Part VI — Algebraic Structures and Models of Computation", "Algebraic Structures: Semigroups, Monoids, Groups and Applications", "chapter-21-algebraic-structures-semigroups-monoids-groups-and-applications",
    { theme: "Algebraic structures", rosen: "Rosen Ch. 12 §§12.4–12.5", tremblayManohar: "Tremblay Ch. 6 (algebraic structures)", schaum: "Schaum Ch. 15", mendelson: "Not applicable", notes: "Core algebraic structures and discrete applications; abstract algebra beyond this scope is excluded" },
    [
      ["DM21-T01", "21.1", "Binary operations and algebraic properties", "Topic", "Binary operations; Closure, associativity and commutativity; Identity and inverse elements", "Rosen Ch. 12 §§12.4–12.5; Tremblay Ch. 6 (algebraic structures); Schaum Ch. 15"],
      ["DM21-T02", "21.2", "Semigroups and monoids", "Topic", "Semigroup definition and examples; Monoids and identity elements; Substructures and homomorphism introduction", "Rosen Ch. 12 §§12.4–12.5; Tremblay Ch. 6 (algebraic structures); Schaum Ch. 15"],
      ["DM21-T03", "21.3", "Groups and their properties", "Topic", "Group axioms; Abelian groups; Identity, inverse and cancellation properties", "Rosen Ch. 12 §§12.4–12.5; Tremblay Ch. 6 (algebraic structures); Schaum Ch. 15"],
      ["DM21-T04", "21.4", "Subgroups, cyclic groups and permutations", "Topic", "Subgroups; Cyclic groups and generators; Permutation groups and examples", "Rosen Ch. 12 §§12.4–12.5; Tremblay Ch. 6 (algebraic structures); Schaum Ch. 15"],
      ["DM21-T05", "21.5", "Applications of algebraic structures", "Topic", "Algebraic models in computing; Symmetry and transformations; Introductory coding and cryptographic context", "Rosen Ch. 12 §§12.4–12.5; Tremblay Ch. 6 (algebraic structures); Schaum Ch. 15"],
      ["DM21-REV", "21.R", "Algebraic Structures: Semigroups, Monoids, Groups and Applications — Chapter Last-Minute Revision", "Mandatory revision", "Chapter summary; key definitions and notation; core laws, theorems and algorithms; representative worked problems; common errors; exam-focused recall and self-check questions", "Rosen Ch. 12 §§12.4–12.5; Tremblay Ch. 6; Schaum Ch. 15"],
    ]],
  ["DM22", 22, "Part VI — Algebraic Structures and Models of Computation", "Formal Languages, Automata, Turing Machines and Computability", "chapter-22-formal-languages-automata-turing-machines-and-computability",
    { theme: "Formal languages / automata / computability", rosen: "Rosen Ch. 13 §§13.1–13.5", tremblayManohar: "Tremblay Ch. 3 §§3-3–3-4; Ch. 6", schaum: "Schaum Chs. 12–13", mendelson: "Mendelson Ch. 5 §§5.1–5.6", notes: "Mendelson supplies advanced computability theory; core follows Rosen/Tremblay" },
    [
      ["DM22-T01", "22.1", "Formal languages and grammars", "Topic", "Alphabets, strings and languages; Language operations; Grammars and language generation", "Rosen Ch. 13 §§13.1–13.5; Tremblay Ch. 3 §§3-3–3-4; Ch. 6; Schaum Chs. 12–13; Mendelson Ch. 5 §§5.1–5.6"],
      ["DM22-T02", "22.2", "Finite-state machines and finite automata", "Topic", "Finite-state machine model; Deterministic and nondeterministic finite automata; State diagrams and transition tables", "Rosen Ch. 13 §§13.1–13.5; Tremblay Ch. 3 §§3-3–3-4; Ch. 6; Schaum Chs. 12–13; Mendelson Ch. 5 §§5.1–5.6"],
      ["DM22-T03", "22.3", "Regular languages and regular expressions", "Topic", "Regular expressions; Regular languages; Finite automata and regular-language equivalence", "Rosen Ch. 13 §§13.1–13.5; Tremblay Ch. 3 §§3-3–3-4; Ch. 6; Schaum Chs. 12–13; Mendelson Ch. 5 §§5.1–5.6"],
      ["DM22-T04", "22.4", "Context-free grammars and pushdown automata", "Topic", "Context-free grammar concepts; Derivations and parse trees; Pushdown automata foundations", "Rosen Ch. 13 §§13.1–13.5; Tremblay Ch. 3 §§3-3–3-4; Ch. 6; Schaum Chs. 12–13; Mendelson Ch. 5 §§5.1–5.6"],
      ["DM22-T05", "22.5", "Turing machines and computability", "Topic", "Turing machine model; Computable and non-computable problems; Decidability and introductory limits of computation", "Rosen Ch. 13 §§13.1–13.5; Tremblay Ch. 3 §§3-3–3-4; Ch. 6; Schaum Chs. 12–13; Mendelson Ch. 5 §§5.1–5.6"],
      ["DM22-REV", "22.R", "Formal Languages, Automata, Turing Machines and Computability — Chapter Last-Minute Revision", "Mandatory revision", "Chapter summary; key definitions and notation; core laws, theorems and algorithms; representative worked problems; common errors; exam-focused recall and self-check questions", "Rosen Ch. 13 §§13.1–13.5; Schaum Chs. 12–13; Mendelson Ch. 5 §§5.1–5.6; Tremblay Ch. 3 §§3-3–3-4 and Ch. 6"],
    ]],
];

const slugify = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[–—]/g, "-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const discreteMathematicsChapters: KnowledgeChapter[] = index.map(
  ([chapterCode, number, part, title, slug, sourceMapping, entries]) => ({
    chapterCode,
    number,
    part,
    title,
    slug,
    sourceMapping,
    sections: entries.map(
      ([entryCode, displayNumber, entryTitle, entryType, coverage, sourceMappingText]) => {
        const subtopics = coverage
          .split(";")
          .map((item) => item.trim())
          .filter(Boolean);

        return {
          number: displayNumber,
          title: entryTitle,
          slug: `${displayNumber.replace(/\./g, "-")}-${slugify(entryTitle)}`,
          entryCode,
          entryType,
          coverage,
          sourceMapping: sourceMappingText,
          subsections: subtopics.map((subtopic, index) => ({
            number: `${displayNumber}.${index + 1}`,
            title: subtopic,
            slug: `${displayNumber.replace(/\./g, "-")}-${index + 1}-${slugify(subtopic)}`,
          })),
        };
      },
    ),
  }),
);
