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

export const sqlChapters: KnowledgeChapter[] = [
  {
    number: "0",
    title: "An Outline of Our Study",
    sections: [
      { number: "0.1", title: "Purpose and scope of the SQL subject" },
      { number: "0.2", title: "Prerequisite knowledge and learning approach" },
      { number: "0.3", title: "SQL ecosystem and database platforms" },
      { number: "0.4", title: "How to use the Master Index and source map" },
      { number: "0.5", title: "Learning outcomes, practice and revision strategy" },
    ],
  },
  {
    number: "1",
    title: "Introduction to SQL and Database Systems",
    sections: [
      { number: "1.1", title: "Database systems and database applications" },
      { number: "1.2", title: "Purpose, history and evolution of SQL" },
      { number: "1.3", title: "SQL standards and database products" },
      { number: "1.4", title: "SQL language categories: DDL, DML, DCL and transaction control" },
      { number: "1.5", title: "Client-server database environments" },
      { number: "1.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "2",
    title: "Relational Database Concepts",
    sections: [
      { number: "2.1", title: "Relations, tuples, attributes and domains" },
      { number: "2.2", title: "Candidate, primary and foreign keys" },
      { number: "2.3", title: "Relationships and referential integrity" },
      { number: "2.4", title: "Relational operations and relational algebra foundations" },
      { number: "2.5", title: "Tables and the relational model in SQL" },
      { number: "2.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "3",
    title: "SQL Data Types, Literals and Operators",
    sections: [
      { number: "3.1", title: "Numeric, character, date/time and Boolean data types" },
      { number: "3.2", title: "NULL and three-valued logic" },
      { number: "3.3", title: "Constants, literals and expressions" },
      { number: "3.4", title: "Arithmetic, comparison and logical operators" },
      { number: "3.5", title: "Type conversion and vendor-specific data types" },
      { number: "3.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "4",
    title: "Basic SQL Queries",
    sections: [
      { number: "4.1", title: "SELECT statement structure" },
      { number: "4.2", title: "Selecting columns and expressions" },
      { number: "4.3", title: "Column aliases and DISTINCT" },
      { number: "4.4", title: "FROM clause and table references" },
      { number: "4.5", title: "Basic query execution and result sets" },
      { number: "4.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "5",
    title: "Filtering, Sorting and Expressions",
    sections: [
      { number: "5.1", title: "WHERE clause and predicates" },
      { number: "5.2", title: "Comparison, logical and pattern-matching conditions" },
      { number: "5.3", title: "IN, BETWEEN, LIKE and NULL tests" },
      { number: "5.4", title: "ORDER BY and result ordering" },
      { number: "5.5", title: "CASE expressions and scalar expressions" },
      { number: "5.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "6",
    title: "Aggregate and Grouping Queries",
    sections: [
      { number: "6.1", title: "Aggregate functions: COUNT, SUM, AVG, MIN and MAX" },
      { number: "6.2", title: "GROUP BY clause" },
      { number: "6.3", title: "HAVING clause" },
      { number: "6.4", title: "Grouping rules and NULL handling" },
      { number: "6.5", title: "Aggregate query design and common errors" },
      { number: "6.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "7",
    title: "Joins and Multi-Table Queries",
    sections: [
      { number: "7.1", title: "Keys and join conditions" },
      { number: "7.2", title: "INNER JOIN" },
      { number: "7.3", title: "LEFT, RIGHT and FULL OUTER JOIN" },
      { number: "7.4", title: "CROSS JOIN and self-joins" },
      { number: "7.5", title: "Legacy join syntax and explicit JOIN syntax" },
      { number: "7.6", title: "Joining multiple tables and avoiding unintended row multiplication" },
      { number: "7.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "8",
    title: "Subqueries, Set Operations and Query Expressions",
    sections: [
      { number: "8.1", title: "Scalar and multi-row subqueries" },
      { number: "8.2", title: "IN, EXISTS and correlated subqueries" },
      { number: "8.3", title: "ANY, ALL and comparison subqueries" },
      { number: "8.4", title: "UNION, UNION ALL, INTERSECT and EXCEPT/MINUS variants" },
      { number: "8.5", title: "Derived tables and common table expressions (CTEs)" },
      { number: "8.6", title: "Query composition and evaluation considerations" },
      { number: "8.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "9",
    title: "INSERT, UPDATE and DELETE",
    sections: [
      { number: "9.1", title: "INSERT with VALUES and INSERT…SELECT" },
      { number: "9.2", title: "UPDATE with conditions and expressions" },
      { number: "9.3", title: "DELETE and safe row selection" },
      { number: "9.4", title: "MERGE/upsert concepts and vendor differences" },
      { number: "9.5", title: "Bulk data loading and modification practices" },
      { number: "9.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "10",
    title: "Constraints and Data Integrity",
    sections: [
      { number: "10.1", title: "NOT NULL and UNIQUE constraints" },
      { number: "10.2", title: "PRIMARY KEY and FOREIGN KEY constraints" },
      { number: "10.3", title: "CHECK constraints and DEFAULT values" },
      { number: "10.4", title: "Referential actions and cascading rules" },
      { number: "10.5", title: "Entity, domain and referential integrity" },
      { number: "10.6", title: "Constraint management and validation" },
      { number: "10.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "11",
    title: "Transactions and Concurrency",
    sections: [
      { number: "11.1", title: "Transaction concepts and ACID properties" },
      { number: "11.2", title: "COMMIT and ROLLBACK" },
      { number: "11.3", title: "Savepoints" },
      { number: "11.4", title: "Isolation levels and concurrency anomalies" },
      { number: "11.5", title: "Locks, deadlocks and concurrent access" },
      { number: "11.6", title: "Vendor-specific transaction behaviour" },
      { number: "11.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "12",
    title: "DDL and Database Objects",
    sections: [
      { number: "12.1", title: "CREATE, ALTER and DROP statements" },
      { number: "12.2", title: "Creating and modifying tables" },
      { number: "12.3", title: "Schemas and namespaces" },
      { number: "12.4", title: "Temporary tables and sequences/identity columns" },
      { number: "12.5", title: "Domains and other database objects" },
      { number: "12.6", title: "DDL differences across database products" },
      { number: "12.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "13",
    title: "Views and Virtual Tables",
    sections: [
      { number: "13.1", title: "Creating and replacing views" },
      { number: "13.2", title: "View queries and column naming" },
      { number: "13.3", title: "Updatable views and restrictions" },
      { number: "13.4", title: "WITH CHECK OPTION" },
      { number: "13.5", title: "Materialized views and refresh concepts" },
      { number: "13.6", title: "Security and abstraction through views" },
      { number: "13.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "14",
    title: "Indexes and Query Performance",
    sections: [
      { number: "14.1", title: "Index fundamentals and use cases" },
      { number: "14.2", title: "Unique, composite and clustered/nonclustered index concepts" },
      { number: "14.3", title: "B-tree and other index structures (overview)" },
      { number: "14.4", title: "Execution plans and query plans" },
      { number: "14.5", title: "Sargability and query optimization basics" },
      { number: "14.6", title: "Index trade-offs and performance measurement" },
      { number: "14.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "15",
    title: "SQL Security and Access Control",
    sections: [
      { number: "15.1", title: "Database users, roles and privileges" },
      { number: "15.2", title: "GRANT and REVOKE" },
      { number: "15.3", title: "Role-based access control" },
      { number: "15.4", title: "Object-level permissions and least privilege" },
      { number: "15.5", title: "SQL injection awareness and parameterized queries" },
      { number: "15.6", title: "Auditing and vendor-specific security features" },
      { number: "15.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "16",
    title: "Metadata, System Catalog and Information Schema",
    sections: [
      { number: "16.1", title: "System catalog concepts" },
      { number: "16.2", title: "INFORMATION_SCHEMA views" },
      { number: "16.3", title: "Inspecting tables, columns, constraints and indexes" },
      { number: "16.4", title: "Database metadata queries" },
      { number: "16.5", title: "Catalog differences across vendors" },
      { number: "16.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "17",
    title: "Stored Procedures and Functions",
    sections: [
      { number: "17.1", title: "Stored program concepts and use cases" },
      { number: "17.2", title: "Stored procedures and parameters" },
      { number: "17.3", title: "User-defined functions" },
      { number: "17.4", title: "Variables, control flow and exception handling" },
      { number: "17.5", title: "Procedural SQL dialects and vendor differences" },
      { number: "17.6", title: "Deployment, permissions and maintainability" },
      { number: "17.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "18",
    title: "Triggers and Advanced Database Programming",
    sections: [
      { number: "18.1", title: "Trigger concepts and use cases" },
      { number: "18.2", title: "BEFORE, AFTER and INSTEAD OF trigger concepts" },
      { number: "18.3", title: "Row-level and statement-level triggers" },
      { number: "18.4", title: "Trigger ordering, recursion and side effects" },
      { number: "18.5", title: "Auditing and automated integrity enforcement" },
      { number: "18.6", title: "When to avoid triggers" },
      { number: "18.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "19",
    title: "Embedded SQL, Dynamic SQL and Database APIs",
    sections: [
      { number: "19.1", title: "Embedded SQL concepts and host-language interaction" },
      { number: "19.2", title: "Precompilation and host variables" },
      { number: "19.3", title: "Dynamic SQL concepts and prepared statements" },
      { number: "19.4", title: "Database connectivity and driver/API concepts" },
      { number: "19.5", title: "Connection management, parameter binding and transactions" },
      { number: "19.6", title: "Legacy SQL APIs versus modern connectivity approaches" },
      { number: "19.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "20",
    title: "SQL in Data Warehousing and Analytics",
    sections: [
      { number: "20.1", title: "Operational databases versus analytical systems" },
      { number: "20.2", title: "Data warehouse architecture and dimensional concepts" },
      { number: "20.3", title: "Fact and dimension tables" },
      { number: "20.4", title: "OLAP and analytical query patterns" },
      { number: "20.5", title: "Window functions and analytical calculations" },
      { number: "20.6", title: "ETL/ELT concepts and reporting queries" },
      { number: "20.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "21",
    title: "Distributed Databases and Database Connectivity",
    sections: [
      { number: "21.1", title: "Distributed database concepts" },
      { number: "21.2", title: "Client-server and multi-tier database architectures" },
      { number: "21.3", title: "Remote access and database connectivity" },
      { number: "21.4", title: "Replication, partitioning and distributed transactions (overview)" },
      { number: "21.5", title: "Consistency, availability and failure considerations" },
      { number: "21.6", title: "Federated and cloud database services" },
      { number: "21.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "22",
    title: "Object-Relational Features, Modern SQL and Emerging Trends",
    sections: [
      { number: "22.1", title: "Object-relational concepts and user-defined types" },
      { number: "22.2", title: "JSON and semi-structured data support" },
      { number: "22.3", title: "Recursive queries and advanced query features" },
      { number: "22.4", title: "Temporal and geospatial data concepts (overview)" },
      { number: "22.5", title: "SQL standard evolution and vendor extensions" },
      { number: "22.6", title: "Modern SQL ecosystem and emerging directions" },
      { number: "22.REV", title: "Chapter Last-Minute Revision" },
    ],
  },
];
