
import type {
  SyllabusUnit,
  SyllabusTopic,
  TopicMapping,
} from "./types";

const mcs207CourseId =
  "ignou-bca-new-july-2024-s3-mcs-207";

const mcs207UnitDefinitions = [
  {
    code: "Block 1 · Unit 1",
    title: "Database Management System – An Introduction",
    topics: [
      "Need for a Database Management System",
      "Logical DBMS Architecture - Three level architecture of DBMS",
      "Mappings between levels and data independence",
      "Physical DBMS Structure - DML Precompiler, DDL Compiler, File Manager, Database Manager",
      "Query Processor, Database Administrator, Data files indices and Data Dictionary",
      "Introduction to Different Data Models and Current Trends",
    ],
  },
  {
    code: "Block 1 · Unit 2",
    title: "Relational Database",
    topics: [
      "The Relational Model",
      "Domains, Attributes, Tuple and Relation, Super keys Candidate keys and Primary keys for the Relations",
      "Relational Constraints",
      "Domain Constraint, Key Constraint, Integrity Constraint, Update Operations and Dealing with Constraint Violations",
      "Relational Algebra",
      "Basic Set Operation, Cartesian product, Relational Operations",
      "Example of queries using relational algebra",
    ],
  },
  {
    code: "Block 1 · Unit 3",
    title: "ER Model",
    topics: [
      "Entity Relationship (ER) Model",
      "Entities, Attributes, Relationships",
      "E-R Diagram",
      "Enhanced ER tools",
      "Subclasses, Super class, and Inheritance, Specialization and Generalization, Constraints and Characteristics of Specialization and Generalization",
      "Converting ER and EER diagram to tables",
    ],
  },
  {
    code: "Block 1 · Unit 4",
    title: "File Organisation in DBMS",
    topics: [
      "Physical Database",
      "Storage of Database on Hard Disks",
      "File Organisation and Its Types",
      "Sequential File Organisation, Indexed File Organisation, Hashed File Organisation",
      "Types of Indexes, Index and Tree Structure, Multi-key File Importance of File Organisation in Databases",
    ],
  },
  {
    code: "Block 2 · Unit 5",
    title: "Integrity, Functional Dependence and Normalization",
    topics: [
      "Relational Database Integrity (The Keys, Referential Integrity, Entity Integrity)",
      "Redundancy and Associated Problems",
      "Functional Dependencies",
      "Normalization (The First Normal Form, The Second Normal Form, The Third Normal Form, Boyce Codd Normal Form)",
      "Desirable Properties of Decomposition with examples",
    ],
  },
  {
    code: "Block 2 · Unit 6",
    title: "Higher Normal Forms",
    topics: [
      "Multi value dependency",
      "4NF",
      "Join Dependency",
      "5NF",
      "Introduction to other normal form",
    ],
  },
  {
    code: "Block 2 · Unit 7",
    title: "Structured Query language",
    topics: [
      "Data Definition Language",
      "Data Manipulation Language",
      "Data Control Language",
      "SQL Introduction",
      "Aggregate functions, Group by and having clause",
    ],
  },
  {
    code: "Block 2 · Unit 8",
    title: "Complex Queries",
    topics: [
      "Joins",
      "Equi join, self join, outer joins etc.",
      "Sub-queries and correlated sub-queries",
      "Views, Sequences, Indexes, Synonyms",
      "Nested Queries",
    ],
  },
  {
    code: "Block 2 · Unit 9",
    title: "Advanced SQL",
    topics: [
      "Assertion and views",
      "Cursors, triggers and stored procedures",
      "Embedded SQL",
      "Dynamic SQL",
      "Advanced Features of SQL",
    ],
  },
  {
    code: "Block 3 · Unit 10",
    title: "Transaction Management",
    topics: [
      "The Transactions and its Properties",
      "The Concurrent Transactions and associated problems",
      "The Locking Protocol (Serialisable Schedules, Locks, Two Phase Locking (2PL), Deadlock and its Prevention, Deadlock Handling)",
      "Optimistic Concurrency Control",
      "Timestamp based Protocol",
      "Multi-version Schemes",
      "Weak Levels of Consistency",
      "SQL commands for Transactions",
    ],
  },
  {
    code: "Block 3 · Unit 11",
    title: "Database Recovery and Security",
    topics: [
      "Recovery and Atomicity",
      "Recovery with Concurrent Transaction",
      "Checkpointing",
      "Buffer Management",
      "Levels of database security",
      "Access control",
      "Audit trails in the databases",
      "Relationship between Security and Integrity",
      "SQL support for recovery and security",
    ],
  },
  {
    code: "Block 3 · Unit 12",
    title: "Query Evaluation",
    topics: [
      "Measures of Query Cost (Selection Operation, Sorting, Join Operation, other Operations)",
      "Evaluation of Expression",
      "Transformation of Relational Expressions",
      "Role of Relational Algebra in query optimization",
      "Estimating Statistics of Expression",
      "Choice of Evaluation Plans",
      "Views and query processing",
      "Storage and query optimization",
    ],
  },
  {
    code: "Block 4 · Unit 13",
    title: "Object Oriented Database",
    topics: [],
  },
  {
    code: "Block 4 · Unit 14",
    title: "Data Mining and Data Warehousing",
    topics: [],
  },
  {
    code: "Block 4 · Unit 15",
    title: "NOSQL databases",
    topics: [],
  },
  {
    code: "Block 4 · Unit 16",
    title: "Emerging Database Models",
    topics: [],
  },
] as const;

export const syllabusUnits: SyllabusUnit[] =
  mcs207UnitDefinitions.map((unit, index) => ({
    id: `mcs207-unit-${String(index + 1).padStart(2, "0")}`,
    courseId: mcs207CourseId,
    code: unit.code,
    title: unit.title,
    order: index + 1,
  }));

export const syllabusTopics: SyllabusTopic[] =
  mcs207UnitDefinitions.flatMap((unit, unitIndex) => {
    const unitId =
      `mcs207-unit-${String(unitIndex + 1).padStart(2, "0")}`;

    return unit.topics.map((title, topicIndex) => ({
      id: `${unitId}-topic-${String(topicIndex + 1).padStart(2, "0")}`,
      unitId,
      title,
      order: topicIndex + 1,
    }));
  });

/**
 * Initial mapping state:
 * Every extracted syllabus topic starts as unmapped.
 *
 * Resource mappings will be added only after checking
 * the actual coverage of existing CS Compass resources.
 */
export const topicMappings: TopicMapping[] =
  syllabusTopics.map((topic) => ({
    id: `mapping-${topic.id}`,
    syllabusTopicId: topic.id,
    status: "unmapped",
  }));
