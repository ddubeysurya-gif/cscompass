
export type MasterNoteBlock =
  | {
      type: "paragraph";
      text: string;
    }
  | {
      type: "bullets";
      items: string[];
    }
  | {
      type: "definition";
      term: string;
      text: string;
    }
  | {
      type: "example";
      title: string;
      content: string[];
    }
  | {
      type: "table";
      headers: string[];
      rows: string[][];
    };

export type MasterNoteSection = {
  id: string;
  title: string;
  blocks: MasterNoteBlock[];
};

export type MasterNote = {
  id: string;
  version: string;
  title: string;
  subject: string;
  chapter: string;
  summary: string;
  learningOutcomes: string[];
  prerequisites: string[];
  sections: MasterNoteSection[];
  source: {
    title: string;
    chapter: string;
  };
};

export const normalizationMasterNote: MasterNote = {
  id: "dbms-normalization",
  version: "1.0",
  title: "Normalization in Relational Databases",
  subject: "Database Management Systems",
  chapter: "Chapter 7 — Relational Database Design",
  summary:
    "Normalization is a systematic approach to relational database design. " +
    "It uses dependencies and normal-form rules to reduce unnecessary " +
    "redundancy and avoid insertion, deletion and update anomalies.",

  learningOutcomes: [
    "Explain why normalization is needed in relational database design.",
    "Recognize functional dependencies and interpret their notation.",
    "Explain decomposition and the lossless-join requirement.",
    "Distinguish 1NF, 2NF, 3NF and BCNF.",
    "Identify partial and transitive dependency patterns.",
    "Explain the trade-off between BCNF and dependency preservation.",
    "Use attribute closure to reason about keys and dependencies.",
    "Recognize common misconceptions about normalization.",
  ],

  prerequisites: [
    "Relation or table",
    "Attribute or column",
    "Tuple or row",
    "Superkey and candidate key",
    "Functional dependency",
    "Redundancy and database anomalies",
    "Relational decomposition",
  ],

  source: {
    title: "Database System Concepts",
    chapter: "Chapter 7 — Relational Database Design",
  },

  sections: [
    {
      id: "foundation",
      title: "1. Concept Foundation",
      blocks: [
        {
          type: "paragraph",
          text:
            "A relational database represents data using relations, commonly " +
            "displayed as tables. Each relation has attributes, and each " +
            "tuple represents one row of related values.",
        },
        {
          type: "definition",
          term: "Superkey",
          text:
            "A set of one or more attributes that uniquely identifies every " +
            "tuple in a relation.",
        },
        {
          type: "definition",
          term: "Candidate key",
          text:
            "A minimal superkey. Removing any attribute from it means it no " +
            "longer uniquely identifies every tuple.",
        },
        {
          type: "definition",
          term: "Functional dependency",
          text:
            "An attribute set X functionally determines an attribute set Y " +
            "when any two valid tuples that agree on X must also agree on Y. " +
            "It is written X → Y.",
        },
        {
          type: "definition",
          term: "Redundancy",
          text:
            "Unnecessary repetition of the same fact across multiple rows.",
        },
        {
          type: "paragraph",
          text:
            "Repeated facts can cause anomalies. An insertion anomaly makes " +
            "a fact difficult to store independently; an update anomaly " +
            "requires multiple copies of a fact to be changed consistently; " +
            "a deletion anomaly can remove a fact unintentionally when a " +
            "different fact is deleted.",
        },
      ],
    },

    {
      id: "purpose",
      title: "2. Purpose of Normalization",
      blocks: [
        {
          type: "paragraph",
          text:
            "Normalization organizes relational schemas using dependencies " +
            "and normal-form conditions. Its purpose is to reduce unnecessary " +
            "redundancy and make database facts easier to maintain without " +
            "losing information during decomposition.",
        },
        {
          type: "bullets",
          items: [
            "Reduce unnecessary repetition of facts.",
            "Reduce insertion, update and deletion anomalies.",
            "Make relationships between facts explicit.",
            "Support sound decomposition into smaller relations.",
            "Help designers reason systematically about schema quality.",
          ],
        },
        {
          type: "paragraph",
          text:
            "Normalization does not mean creating as many tables as possible. " +
            "A decomposition must be evaluated for information preservation " +
            "and, where relevant, dependency preservation.",
        },
      ],
    },

    {
      id: "functional-dependencies",
      title: "3. Functional Dependencies",
      blocks: [
        {
          type: "paragraph",
          text:
            "In X → Y, X is the determinant and Y is the dependent attribute " +
            "set. The dependency describes a constraint that must hold for " +
            "every valid instance of the relation; it is not merely a pattern " +
            "noticed in a few sample rows.",
        },
        {
          type: "example",
          title: "Student identifier",
          content: [
            "STUDENT(StudentID, StudentName)",
            "StudentID → StudentName",
            "This dependency states that a StudentID determines one StudentName.",
            "It does not establish that StudentName → StudentID.",
          ],
        },
        {
          type: "paragraph",
          text:
            "A dependency may have multiple attributes on either side. A " +
            "dependency X → Y is trivial when Y is a subset of X. A dependency " +
            "can also follow from other dependencies, even when it is not " +
            "listed explicitly.",
        },
      ],
    },

    {
      id: "closures",
      title: "4. Attribute Closure and Dependency Closure",
      blocks: [
        {
          type: "definition",
          term: "Attribute closure X⁺",
          text:
            "The set of all attributes functionally determined by X under " +
            "the given functional dependencies.",
        },
        {
          type: "definition",
          term: "Dependency closure F⁺",
          text:
            "The set of all functional dependencies logically implied by " +
            "the dependency set F.",
        },
        {
          type: "paragraph",
          text:
            "These are different objects: X⁺ is an attribute set, whereas " +
            "F⁺ is a set of functional dependencies. A dependency X → Y " +
            "follows from F exactly when Y is a subset of X⁺ computed using F.",
        },
        {
          type: "example",
          title: "Finding an attribute closure",
          content: [
            "Let F = {A → B, B → C}.",
            "Start with A⁺ = {A}.",
            "Using A → B, add B: A⁺ = {A, B}.",
            "Using B → C, add C: A⁺ = {A, B, C}.",
            "Therefore, A → C follows from F.",
          ],
        },
        {
          type: "paragraph",
          text:
            "If X⁺ contains every attribute of a relation, X is a superkey. " +
            "To establish that X is a candidate key, also verify minimality.",
        },
      ],
    },

    {
      id: "armstrong",
      title: "5. Armstrong’s Axioms and Canonical Covers",
      blocks: [
        {
          type: "bullets",
          items: [
            "Reflexivity: if Y is a subset of X, then X → Y.",
            "Augmentation: if X → Y, then XZ → YZ.",
            "Transitivity: if X → Y and Y → Z, then X → Z.",
          ],
        },
        {
          type: "paragraph",
          text:
            "Union, decomposition and pseudotransitivity are useful rules " +
            "that can be derived from Armstrong’s axioms.",
        },
        {
          type: "definition",
          term: "Canonical cover",
          text:
            "A simplified set of functional dependencies equivalent to " +
            "the original set, with redundant dependencies and extraneous " +
            "attributes removed according to the applicable definition.",
        },
        {
          type: "example",
          title: "Simplifying dependencies",
          content: [
            "F = {A → BC, B → C, A → B, AB → C}.",
            "A → BC can be represented using A → B and A → C.",
            "A → C follows from A → B and B → C.",
            "A → C is therefore redundant when A → B and B → C are retained.",
            "One equivalent reduced set is {A → B, B → C}.",
          ],
        },
      ],
    },

    {
      id: "decomposition",
      title: "6. Decomposition and Information Preservation",
      blocks: [
        {
          type: "definition",
          term: "Decomposition",
          text:
            "Replacing a relation schema with two or more smaller relation " +
            "schemas while preserving the information represented by the " +
            "original relation.",
        },
        {
          type: "definition",
          term: "Lossless-join decomposition",
          text:
            "A decomposition is lossless when joining the projections of " +
            "every valid original relation reconstructs exactly that relation.",
        },
        {
          type: "paragraph",
          text:
            "A lossy decomposition can introduce spurious tuples when the " +
            "decomposed relations are joined. A lossless decomposition avoids " +
            "that problem.",
        },
        {
          type: "definition",
          term: "Dependency preservation",
          text:
            "A decomposition is dependency-preserving when the original " +
            "functional dependencies can be enforced by checking the " +
            "decomposed relations individually, without requiring joins " +
            "to test those dependencies.",
        },
        {
          type: "paragraph",
          text:
            "Losslessness and dependency preservation are separate properties. " +
            "A decomposition can be lossless without preserving every " +
            "functional dependency.",
        },
      ],
    },

    {
      id: "first-normal-form",
      title: "7. First Normal Form (1NF)",
      blocks: [
        {
          type: "paragraph",
          text:
            "The source chapter discusses first normal form through the idea " +
            "of atomic domains. A relation is in 1NF when its attributes " +
            "contain values that are atomic relative to their intended domains.",
        },
        {
          type: "example",
          title: "Multiple phone numbers in one cell",
          content: [
            "STUDENT(StudentID, StudentName, PhoneNumbers)",
            "A PhoneNumbers cell containing a list of several phone numbers " +
            "may violate the intended atomic-domain design.",
            "One possible design is STUDENT(StudentID, StudentName) and " +
            "STUDENT_PHONE(StudentID, PhoneNumber).",
          ],
        },
        {
          type: "paragraph",
          text:
            "Atomicity depends on the intended domain and data model. A value " +
            "is not non-atomic merely because it contains multiple characters. " +
            "Meeting 1NF alone does not establish 2NF, 3NF or BCNF.",
        },
      ],
    },

    {
      id: "second-normal-form",
      title: "8. Second Normal Form (2NF)",
      blocks: [
        {
          type: "paragraph",
          text:
            "This section provides supplementary teaching for the conventional " +
            "2NF concept. It is not presented as a dedicated main section in " +
            "the supplied Chapter 7 index.",
        },
        {
          type: "paragraph",
          text:
            "The central idea is to avoid a non-prime attribute depending on " +
            "only part of a candidate key when that key contains multiple " +
            "attributes.",
        },
        {
          type: "example",
          title: "Enrollment information",
          content: [
            "ENROLLMENT(StudentID, CourseID, StudentName, CourseName, Grade)",
            "Candidate key: (StudentID, CourseID).",
            "StudentID → StudentName.",
            "CourseID → CourseName.",
            "(StudentID, CourseID) → Grade.",
            "The first two dependencies involve only part of the composite key.",
            "A possible decomposition is STUDENT(StudentID, StudentName), " +
            "COURSE(CourseID, CourseName), and ENROLLMENT(StudentID, CourseID, Grade).",
          ],
        },
      ],
    },

    {
      id: "third-normal-form",
      title: "9. Third Normal Form (3NF)",
      blocks: [
        {
          type: "paragraph",
          text:
            "For a relation schema and functional-dependency set F, the formal " +
            "3NF condition examines every nontrivial dependency X → A in F⁺. " +
            "At least one of the following must hold: X is a superkey, or A " +
            "is a prime attribute (an attribute belonging to at least one " +
            "candidate key).",
        },
        {
          type: "paragraph",
          text:
            "Equivalently, for every X → Y in F⁺, the dependency is trivial, " +
            "or X is a superkey, or every attribute in Y − X is prime.",
        },
        {
          type: "paragraph",
          text:
            "3NF permits certain dependencies whose determinant is not a " +
            "superkey when the dependent attribute is prime. This allowance " +
            "is important when comparing 3NF with BCNF.",
        },
        {
          type: "bullets",
          items: [
            "Check the applicable functional dependencies.",
            "Determine candidate keys and prime attributes.",
            "Check whether each dependency satisfies the 3NF condition.",
            "Do not infer 3NF merely from the absence of obvious duplicate rows.",
          ],
        },
      ],
    },


{
  id: "bcnf",
  title: "10. Boyce–Codd Normal Form (BCNF)",
  blocks: [
    {
      type: "paragraph",
      text:
        "A relation is in BCNF when, for every nontrivial functional dependency X → Y that holds for it, X is a superkey. A dependency is nontrivial when at least one attribute on its right-hand side is not already present on its left-hand side.",
    },
    {
      type: "paragraph",
      text:
        "BCNF is stricter than 3NF. Every BCNF relation satisfies 3NF, but a relation in 3NF does not necessarily satisfy BCNF. BCNF decomposition repeatedly splits a relation that violates this condition.",
    },
    {
      type: "definition",
      term: "BCNF violation",
      text:
        "A nontrivial functional dependency X → Y violates BCNF when X does not functionally determine every attribute of the relation. Equivalently, X is not a superkey.",
    },
    {
      type: "paragraph",
      text:
        "To decompose a violating relation schema Ri, choose a violating dependency X → Y whose attribute sets are disjoint. Replace Ri with Ri − Y and X ∪ Y. Check the resulting schemas again and repeat until each satisfies BCNF.",
    },
    {
      type: "example",
      title: "Illustrative Teaching Example — BCNF Decomposition",
      content: [
        "Given R(A, B, C) and F = {A → B, B → C}.",
        "Step 1 — Find a candidate key. Start with A⁺ = {A}. A → B adds B, giving A⁺ = {A, B}. B → C adds C, giving A⁺ = {A, B, C}. Therefore, A is a candidate key.",
        "Step 2 — Find a violation. B⁺ = {B, C}. Since B⁺ does not contain A, B is not a superkey. Therefore, the nontrivial dependency B → C violates BCNF.",
        "Step 3 — Decompose. Choose X = {B} and Y = {C}. The first schema is R − Y = R(A, B); the second is X ∪ Y = R(B, C).",
        "Step 4 — Check the results. In R(A, B), A → B and A is a key. In R(B, C), B → C and B is a key. Both schemas satisfy BCNF.",
        "Step 5 — Check losslessness. The common attribute is B, and B determines all attributes of R(B, C). Joining the two projections therefore reconstructs the original relation without spurious tuples.",
        "Both original dependencies can also be checked in their respective schemas in this example. This does not mean every BCNF decomposition preserves all dependencies."
      ],
    },
    {
      type: "paragraph",
      text:
        "BCNF testing requires care after decomposition. A dependency implied by F may violate BCNF even when it is not explicitly listed in F. The source explains that attribute closure can be used to test a decomposed schema Ri: for every subset X of its attributes, check whether X⁺ under F contains no attribute outside X that belongs to Ri, or contains every attribute of Ri. If neither condition holds, the schema violates BCNF.",
    },
    {
      type: "example",
      title: "Why testing only listed dependencies can fail",
      content: [
        "Suppose F contains A → B and BC → D, and a decomposition produces R(A, C, D, E).",
        "Neither listed dependency has all its attributes inside this schema.",
        "However, AC → D follows from the original dependencies using pseudotransitivity.",
        "This implied dependency can demonstrate a BCNF violation in R(A, C, D, E). Therefore, checking only the dependencies explicitly listed in F is insufficient in general.",
        "This example illustrates the testing issue described in Database System Concepts, Chapter 7, Section 7.5.1."
      ],
    },
    {
      type: "bullets",
      items: [
        "The general BCNF decomposition algorithm produces schemas in BCNF and guarantees a lossless decomposition.",
        "Dependency preservation is not guaranteed for every BCNF decomposition.",
        "The source notes that general BCNF testing can take exponential time in the size of the initial schema.",
        "Always check the resulting schemas rather than assuming one split completes the entire process."
      ],
    },
  ],
},



{
  id: "three-nf-synthesis",
  title: "11. 3NF Synthesis, Correctness and the BCNF Trade-off",
  blocks: [
    {
      type: "paragraph",
      text:
        "The 3NF synthesis algorithm constructs relation schemas from a canonical cover of the functional dependencies. Unlike BCNF decomposition, which repeatedly splits a relation that violates a normal-form condition, synthesis adds relation schemas one at a time.",
    },
    {
      type: "definition",
      term: "Canonical cover",
      text:
        "A canonical cover Fc is an equivalent, simplified set of functional dependencies used to construct the 3NF schemas. The cover is simplified according to the applicable definition by removing redundant dependencies and extraneous attributes.",
    },
    {
      type: "paragraph",
      text:
        "The standard 3NF synthesis algorithm proceeds as follows. First, find a canonical cover Fc for F. For each dependency X → Y in Fc, create a relation schema containing X ∪ Y. Next, check whether at least one created schema contains a candidate key of the original relation. If none does, add a schema containing any candidate key. Finally, schemas contained entirely within other schemas may optionally be removed.",
    },
    {
      type: "example",
      title: "Textbook example: dept_advisor",
      content: [
        "The source uses the relation dept_advisor(sID, iID, deptName) with functional dependencies iID → deptName and (sID, deptName) → iID.",
        "Step 1 — Find the canonical cover. The source states that these dependencies form a canonical cover for this example.",
        "Step 2 — Create a schema for iID → deptName: R1(iID, deptName).",
        "Step 3 — Create a schema for (sID, deptName) → iID: R2(sID, deptName, iID).",
        "Step 4 — Check for a candidate key. The set (sID, deptName) determines iID and therefore all attributes. It is a candidate key, and R2 contains it. No additional key schema is needed.",
        "Step 5 — Remove a redundant schema if desired. R1 is contained entirely within R2, so R1 can be removed. The remaining schema is R2(sID, deptName, iID).",
        "The example follows the construction and optional redundancy-removal steps described in Database System Concepts, Chapter 7, Section 7.5.2."
      ],
    },
    {
      type: "paragraph",
      text:
        "Removing a contained schema does not lose a dependency that could only be tested there: every attribute of the removed schema is present in the containing schema. The source explains that dependencies testable on the smaller schema can also be tested on the containing schema.",
    },
    {
      type: "definition",
      term: "Dependency preservation",
      text:
        "The 3NF synthesis algorithm preserves dependencies by constructing schemas from the dependencies in a canonical cover. Since the cover is equivalent to the original dependency set, the original dependencies can be enforced by checking the decomposed relations individually.",
    },
    {
      type: "definition",
      term: "Lossless decomposition",
      text:
        "The algorithm guarantees losslessness by ensuring that at least one resulting schema contains a candidate key of the original relation. If none of the schemas generated from the canonical cover contains a candidate key, the algorithm adds a candidate-key schema.",
    },
    {
      type: "paragraph",
      text:
        "The algorithm is also called the 3NF synthesis algorithm because it constructs schemas from dependencies rather than repeatedly decomposing the original schema. Its output is not necessarily unique: a functional-dependency set can have more than one canonical cover. The algorithm may also decompose a relation that is already in 3NF, while still producing a 3NF design.",
    },
    {
      type: "paragraph",
      text:
        "Why is the result in 3NF? The source's correctness argument considers the functional dependencies that hold on each generated schema. The schemas are constructed from the canonical cover, and the proof shows that the dependencies on those schemas satisfy the 3NF condition. In practical terms, a dependency must be trivial, have a superkey as its determinant, or have dependent attributes that are prime.",
    },
    {
      type: "bullets",
      items: [
        "The dependency-preservation guarantee follows from constructing a schema for each dependency in the canonical cover.",
        "The losslessness guarantee follows from ensuring that at least one schema contains a candidate key of the original relation.",
        "The 3NF guarantee follows from the algorithm's construction and the correctness argument for dependencies on the generated schemas.",
        "The formal correctness proof is more detailed than these summary statements; the key point is to understand the reason behind each guarantee rather than memorize the outcomes alone."
      ],
    },
    {
      type: "table",
      headers: ["Property", "3NF synthesis", "BCNF decomposition"],
      rows: [
        [
          "Starting point",
          "Canonical cover of the functional dependencies",
          "Original relation and a dependency that violates BCNF"
        ],
        [
          "Main operation",
          "Constructs schemas from dependencies",
          "Repeatedly splits violating schemas"
        ],
        [
          "Target normal form",
          "3NF",
          "BCNF"
        ],
        [
          "Lossless decomposition",
          "Guaranteed by the standard algorithm",
          "Guaranteed by the standard algorithm"
        ],
        [
          "Dependency preservation",
          "Guaranteed by the standard algorithm",
          "Not guaranteed in every case"
        ]
      ],
    },
    {
      type: "paragraph",
      text:
        "The source describes a useful alternative when BCNF is desired: first generate a 3NF design, then apply BCNF decomposition to schemas that violate BCNF. If the further decomposition fails to preserve dependencies, revert to the 3NF design. This approach makes the trade-off explicit instead of assuming BCNF is always the best practical outcome.",
    },
    {
      type: "bullets",
      items: [
        "Use BCNF decomposition when the stricter normal form is the goal and its dependency-preservation trade-off is acceptable.",
        "Use standard 3NF synthesis when a lossless, dependency-preserving design is required.",
        "Do not assume that a lossless decomposition automatically preserves dependencies.",
        "Do not assume that a 3NF design must also satisfy BCNF."
      ],
    },
  ],
},


    {
      id: "higher-normal-forms",
      title: "12. Higher Normal Forms and Design Boundaries",
      blocks: [
        {
          type: "paragraph",
          text:
            "The supplied source continues beyond functional dependencies to " +
            "multivalued dependencies, higher normal forms, database-design " +
            "processes and temporal data. These are related topics, but they " +
            "are not all developed in detail in this introductory Master Note.",
        },
        {
          type: "bullets",
          items: [
            "Multivalued dependencies and 4NF require additional concepts.",
            "Other normal forms extend the design framework.",
            "The database-design process considers requirements and dependencies.",
            "Denormalization may be considered deliberately for particular workloads.",
            "Temporal data introduces additional modeling concerns.",
          ],
        },
      ],
    },

    {
      id: "misconceptions",
      title: "13. Common Misconceptions",
      blocks: [
        {
          type: "bullets",
          items: [
            "Normalization is not simply the act of splitting every table.",
            "A relation in 1NF is not automatically in 2NF, 3NF or BCNF.",
            "A functional dependency is a schema constraint, not just an observed sample-data pattern.",
            "Lossless decomposition and dependency preservation are not synonymous.",
            "A 3NF relation is not necessarily in BCNF.",
            "A determinant is not automatically a candidate key.",
            "Atomicity is interpreted relative to the intended domain.",
          ],
        },
      ],
    },

    {
      id: "relationships",
      title: "14. Related Concepts and Further Learning",
      blocks: [
        {
          type: "bullets",
          items: [
            "Relational model and relational schemas",
            "Superkeys and candidate keys",
            "Functional dependencies and attribute closure",
            "Canonical covers",
            "Lossless-join decomposition",
            "Dependency preservation",
            "Multivalued dependencies and higher normal forms",
            "Database-design process and temporal data",
          ],
        },
      ],
    },



    {
      id: "source-traceability",
      title: "15. Source Traceability",
      blocks: [
        {
          type: "paragraph",
          text:
            "Primary structural source: Database System Concepts, Chapter 7 — " +
            "Relational Database Design, using the chapter PDF supplied for " +
            "this pilot. The mappings below identify the principal source " +
            "sections supporting the corresponding Master Note topics.",
        },
        {
          type: "table",
          headers: ["Master Note topic", "Textbook source"],
          rows: [
            [
              "Good relational designs and decomposition",
              "§7.1; §7.1.1 Decomposition; §7.1.2 Lossless Decomposition; §7.1.3 Normalization Theory",
            ],
            [
              "Functional dependencies, keys and notation",
              "§7.2; §7.2.1 Notational Conventions; §7.2.2 Keys and Functional Dependencies",
            ],
            [
              "BCNF definition and dependency preservation",
              "§7.3.1; §7.3.1.1 Definition; §7.3.1.2 BCNF and Dependency Preservation",
            ],
            [
              "Third Normal Form and comparison with BCNF",
              "§7.3.2 Third Normal Form; §7.3.3 Comparison of BCNF and 3NF",
            ],
            [
              "Higher normal forms",
              "§7.3.4 Higher Normal Forms; §7.6 Decomposition Using Multivalued Dependencies; §7.7 More Normal Forms",
            ],
            [
              "Functional-dependency closure and attribute closure",
              "§7.4.1 Closure of a Set of Functional Dependencies; §7.4.2 Closure of Attribute Sets",
            ],
            [
              "Canonical cover and dependency preservation",
              "§7.4.3 Canonical Cover; §7.4.4 Dependency Preservation",
            ],
            [
              "BCNF testing and decomposition algorithm",
              "§7.5.1.1 Testing for BCNF; §7.5.1.2 BCNF Decomposition Algorithm",
            ],
            [
              "3NF synthesis and correctness",
              "§7.5.2 3NF Decomposition; §7.5.3 Correctness of the 3NF Algorithm",
            ],
            [
              "First Normal Form and atomic domains",
              "§7.8 Atomic Domains and First Normal Form",
            ],
            [
              "Database-design process and temporal data",
              "§7.9 Database-Design Process; §7.10 Modeling Temporal Data",
            ],
          ],
        },
        {
          type: "paragraph",
          text:
            "Supplementary teaching: the 2NF section is included to help " +
            "beginners understand partial dependencies. It is supplementary " +
            "teaching rather than a reproduction of a dedicated main section " +
            "in the supplied chapter.",
        },
        {
          type: "paragraph",
          text:
            "Example provenance: the R(A, B, C) example used to demonstrate " +
            "BCNF decomposition is an illustrative teaching example created " +
            "for this Master Note, not a worked example attributed to the " +
            "textbook. The separate dept_advisor example is adapted from " +
            "the textbook discussion; see §§7.3.1.2–7.3.2. The 3NF " +
            "decomposition algorithm and its correctness are discussed in " +
            "§§7.5.2–7.5.3.",
        },
        {
          type: "paragraph",
          text:
            "Scope note: these mappings identify the principal source " +
            "sections for the topics taught here. They do not claim that " +
            "every sentence, worked step or supplementary example appears " +
            "verbatim in the source. Advanced topics are introduced briefly " +
            "and require further study in their corresponding sections.",
        },
      ],
    },
  ],
};

export const normalizationLastMinuteRevision = {

  id: "dbms-chapter-7-last-minute-revision",
  title: "Chapter 7 — Last-Minute Revision",
  subject: "Database Management Systems",
  chapter: "Chapter 7 — Relational Database Design",
  items: [
    "Normalization aims to reduce unnecessary redundancy and anomalies.",
    "X → Y means X functionally determines Y.",
    "X⁺ is attribute closure; F⁺ is dependency closure.",
    "X is a superkey if X⁺ contains every attribute of the relation.",
    "A candidate key is a minimal superkey.",
    "A lossless decomposition reconstructs the original relation exactly.",
    "Dependency preservation and losslessness are separate properties.",
    "1NF concerns atomic values relative to their intended domains.",
    "2NF addresses partial dependencies of non-prime attributes on candidate keys.",
    "3NF permits a non-superkey determinant when the dependent attribute is prime.",
    "BCNF requires every nontrivial determinant to be a superkey.",
    "BCNF decomposition is lossless but may not preserve all dependencies.",
    "Standard 3NF synthesis can preserve dependencies and produce a lossless decomposition.",
    "A relation can be in 3NF without being in BCNF.",
  ],
};
