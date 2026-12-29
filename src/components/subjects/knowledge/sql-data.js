"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sqlChapters = void 0;
exports.sqlChapters = [
    {
        number: "1",
        title: "Introduction",
        sections: [
            { number: "1.1", title: "The SQL Language" },
            { number: "1.2", title: "The Role of SQL" },
            {
                number: "1.3",
                title: "SQL Success Factors",
                subsections: [
                    { number: "1.3.1", title: "Vendor Independence" },
                    { number: "1.3.2", title: "Portability Across Computer Systems" },
                    { number: "1.3.3", title: "Official SQL Standards" },
                    { number: "1.3.4", title: "Early IBM Commitment" },
                    { number: "1.3.5", title: "Microsoft Support" },
                    { number: "1.3.6", title: "Relational Foundation" },
                    { number: "1.3.7", title: "High-Level, English-Like Structure" },
                    { number: "1.3.8", title: "Interactive, Ad Hoc Queries" },
                    { number: "1.3.9", title: "Programmatic Database Access" },
                    { number: "1.3.10", title: "Multiple Views of Data" },
                    { number: "1.3.11", title: "Complete Database Language" },
                    { number: "1.3.12", title: "Dynamic Data Definition" },
                    { number: "1.3.13", title: "Client/Server Architecture" },
                    { number: "1.3.14", title: "Enterprise Application Support" },
                    { number: "1.3.15", title: "Extensibility and Object Technology" },
                    { number: "1.3.16", title: "Internet Database Access" },
                    { number: "1.3.17", title: "Java Integration (JDBC)" },
                    { number: "1.3.18", title: "Open Source Support" },
                    { number: "1.3.19", title: "Industry Infrastructure" },
                ],
            },
        ],
    },
    {
        number: "2",
        title: "A Quick Tour of SQL",
        sections: [
            { number: "2.1", title: "A Simple Database" },
            { number: "2.2", title: "Retrieving Data" },
            { number: "2.3", title: "Summarizing Data" },
            { number: "2.4", title: "Adding Data to the Database" },
            { number: "2.5", title: "Deleting Data" },
            { number: "2.6", title: "Updating the Database" },
            { number: "2.7", title: "Protecting Data" },
            { number: "2.8", title: "Creating a Database" },
            { number: "2.9", title: "Summary" },
        ],
    },
    {
        number: "3",
        title: "SQL in Perspective",
        sections: [
            { number: "3.1", title: "SQL and the Evolution of Database Management" },
            {
                number: "3.2",
                title: "A Brief History of SQL",
                subsections: [
                    { number: "3.2.1", title: "The Early Years" },
                    { number: "3.2.2", title: "Early Relational Products" },
                    { number: "3.2.3", title: "IBM Products" },
                    { number: "3.2.4", title: "Commercial Acceptance" },
                ],
            },
            {
                number: "3.3",
                title: "SQL Standards",
                subsections: [
                    { number: "3.3.1", title: "The ANSI/ISO Standards" },
                    { number: "3.3.2", title: "Other Early SQL Standards" },
                    { number: "3.3.3", title: "ODBC and the SQL Access Group" },
                    { number: "3.3.4", title: "JDBC and Application Servers" },
                    { number: "3.3.5", title: "SQL and Portability" },
                ],
            },
            {
                number: "3.4",
                title: "SQL and Networking",
                subsections: [
                    { number: "3.4.1", title: "Centralized Architecture" },
                    { number: "3.4.2", title: "File Server Architecture" },
                    { number: "3.4.3", title: "Client/Server Architecture" },
                    { number: "3.4.4", title: "Multitier Architecture" },
                ],
            },
            {
                number: "3.5",
                title: "The Proliferation of SQL",
                subsections: [
                    { number: "3.5.1", title: "SQL on Mainframes" },
                    { number: "3.5.2", title: "SQL on Minicomputers" },
                    { number: "3.5.3", title: "SQL on UNIX-Based Systems" },
                    { number: "3.5.4", title: "SQL on Personal Computers" },
                    { number: "3.5.5", title: "SQL and Transaction Processing" },
                    { number: "3.5.6", title: "SQL and Workgroup Databases" },
                    {
                        number: "3.5.7",
                        title: "SQL, Data Warehousing, and Business Intelligence",
                    },
                    { number: "3.5.8", title: "SQL and Internet Applications" },
                ],
            },
            { number: "3.6", title: "Summary" },
        ],
    },
    {
        number: "4",
        title: "Relational Databases",
        sections: [
            {
                number: "4.1",
                title: "Early Data Models",
                subsections: [
                    { number: "4.1.1", title: "File Management Systems" },
                    { number: "4.1.2", title: "Hierarchical Databases" },
                    { number: "4.1.3", title: "Network Databases" },
                ],
            },
            {
                number: "4.2",
                title: "The Relational Data Model",
                subsections: [
                    { number: "4.2.1", title: "The Sample Database" },
                    { number: "4.2.2", title: "Tables" },
                    { number: "4.2.3", title: "Primary Keys" },
                    { number: "4.2.4", title: "Relationships" },
                    { number: "4.2.5", title: "Foreign Keys" },
                ],
            },
            {
                number: "4.3",
                title: "Codd’s 12 Rules for Relational Databases*",
            },
            { number: "4.4", title: "Summary" },
        ],
    },
    {
        number: "5",
        title: "SQL Basics",
        sections: [
            { number: "5.1", title: "Statements" },
            {
                number: "5.2",
                title: "Names",
                subsections: [
                    { number: "5.2.1", title: "Table Names" },
                    { number: "5.2.2", title: "Column Names" },
                ],
            },
            { number: "5.3", title: "Data Types" },
            {
                number: "5.4",
                title: "Constants",
                subsections: [
                    { number: "5.4.1", title: "Numeric Constants" },
                    { number: "5.4.2", title: "String Constants" },
                    { number: "5.4.3", title: "Date and Time Constants" },
                    { number: "5.4.4", title: "Symbolic Constants" },
                ],
            },
            { number: "5.5", title: "Expressions" },
            { number: "5.6", title: "Built-In Functions" },
            { number: "5.7", title: "Missing Data (NULL Values)" },
            { number: "5.8", title: "Summary" },
        ],
    },
    {
        number: "6",
        title: "Simple Queries",
        sections: [
            {
                number: "6.1",
                title: "The SELECT Statement",
                subsections: [
                    { number: "6.1.1", title: "The SELECT Clause" },
                    { number: "6.1.2", title: "The FROM Clause" },
                ],
            },
            { number: "6.2", title: "Query Results" },
            {
                number: "6.3",
                title: "Simple Queries",
                subsections: [
                    { number: "6.3.1", title: "Calculated Columns" },
                ],
            },
            { number: "6.4", title: "Selecting All Columns (SELECT *)" },
            { number: "6.5", title: "Duplicate Rows (DISTINCT)" },
            { number: "6.6", title: "Row Selection (WHERE Clause)" },
            { number: "6.7", title: "Search Conditions" },
            {
                number: "6.8",
                title: "The Comparison Test (=, <>, <, <=, >, >=)",
                subsections: [
                    { number: "6.8.1", title: "The Range Test (BETWEEN)" },
                    { number: "6.8.2", title: "The Set Membership Test (IN)" },
                    { number: "6.8.3", title: "The Pattern Matching Test (LIKE)" },
                    { number: "6.8.4", title: "The Null Value Test (IS NULL)" },
                    {
                        number: "6.8.5",
                        title: "Compound Search Conditions (AND, OR, and NOT)",
                    },
                ],
            },
            { number: "6.9", title: "Sorting Query Results (ORDER BY Clause)" },
            {
                number: "6.10",
                title: "Rules for Single-Table Query Processing",
                subsections: [
                    { number: "6.10.1", title: "Combining Query Results (UNION)*" },
                    { number: "6.10.2", title: "Unions and Duplicate Rows*" },
                    { number: "6.10.3", title: "Unions and Sorting*" },
                    { number: "6.10.4", title: "Multiple UNIONs*" },
                ],
            },
            { number: "6.11", title: "Summary" },
        ],
    },
    {
        number: "7",
        title: "Multitable Queries (Joins)",
        sections: [
            { number: "7.1", title: "A Two-Table Query Example" },
            {
                number: "7.2",
                title: "Simple Joins (Equi-Joins)",
                subsections: [
                    { number: "7.2.1", title: "Parent/Child Queries" },
                    { number: "7.2.2", title: "An Alternative Way to Specify Joins" },
                    { number: "7.2.3", title: "Joins with Row Selection Criteria" },
                    { number: "7.2.4", title: "Multiple Matching Columns" },
                    { number: "7.2.5", title: "Natural Joins" },
                    { number: "7.2.6", title: "Queries with Three or More Tables" },
                    { number: "7.2.7", title: "Other Equi-Joins" },
                ],
            },
            { number: "7.3", title: "Non-Equi-Joins" },
            {
                number: "7.4",
                title: "SQL Considerations for Multitable Queries",
                subsections: [
                    { number: "7.4.1", title: "Qualified Column Names" },
                    { number: "7.4.2", title: "All-Column Selections" },
                    { number: "7.4.3", title: "Self-Joins" },
                    { number: "7.4.4", title: "Table Aliases" },
                ],
            },
            { number: "7.5", title: "Multitable Query Performance" },
            {
                number: "7.6",
                title: "The Structure of a Join",
                subsections: [
                    { number: "7.6.1", title: "Table Multiplication" },
                    { number: "7.6.2", title: "Rules for Multitable Query Processing" },
                ],
            },
            {
                number: "7.7",
                title: "Outer Joins",
                subsections: [
                    { number: "7.7.1", title: "Left and Right Outer Joins" },
                    { number: "7.7.2", title: "Older Outer Join Notation*" },
                ],
            },
            {
                number: "7.8",
                title: "Joins and the SQL Standard",
                subsections: [
                    { number: "7.8.1", title: "Inner Joins in Standard SQL" },
                    { number: "7.8.2", title: "Outer Joins in Standard SQL*" },
                    { number: "7.8.3", title: "Cross Joins in Standard SQL*" },
                    { number: "7.8.4", title: "Multitable Joins in Standard SQL" },
                ],
            },
            { number: "7.9", title: "Summary" },
        ],
    },
    {
        number: "8",
        title: "Summary Queries",
        sections: [
            {
                number: "8.1",
                title: "Column Functions",
                subsections: [
                    { number: "8.1.1", title: "Computing a Column Total (SUM)" },
                    { number: "8.1.2", title: "Computing a Column Average (AVG)" },
                    { number: "8.1.3", title: "Finding Extreme Values (MIN and MAX)" },
                    { number: "8.1.4", title: "Counting Data Values (COUNT)" },
                    { number: "8.1.5", title: "Column Functions in the Select List" },
                    { number: "8.1.6", title: "NULL Values and Column Functions" },
                    { number: "8.1.7", title: "Duplicate Row Elimination (DISTINCT)" },
                ],
            },
            {
                number: "8.2",
                title: "Grouped Queries (GROUP BY Clause)",
                subsections: [
                    { number: "8.2.1", title: "Multiple Grouping Columns" },
                    { number: "8.2.2", title: "Restrictions on Grouped Queries" },
                    { number: "8.2.3", title: "NULL Values in Grouping Columns" },
                ],
            },
            {
                number: "8.3",
                title: "Group Search Conditions (HAVING Clause)",
                subsections: [
                    {
                        number: "8.3.1",
                        title: "Restrictions on Group Search Conditions",
                    },
                    {
                        number: "8.3.2",
                        title: "NULL Values and Group Search Conditions",
                    },
                    { number: "8.3.3", title: "HAVING Without GROUP BY" },
                ],
            },
            { number: "8.4", title: "Summary" },
        ],
    },
    {
        number: "9",
        title: "Subqueries and Query Expressions",
        sections: [
            {
                number: "9.1",
                title: "Using Subqueries",
                subsections: [
                    { number: "9.1.1", title: "What Is a Subquery?" },
                    { number: "9.1.2", title: "Subqueries in the WHERE Clause" },
                    { number: "9.1.3", title: "Outer References" },
                ],
            },
            {
                number: "9.2",
                title: "Subquery Search Conditions",
                subsections: [
                    {
                        number: "9.2.1",
                        title: "The Subquery Comparison Test (=, <>, <, <=, >, >=)",
                    },
                    { number: "9.2.2", title: "The Set Membership Test (IN)" },
                    { number: "9.2.3", title: "The Existence Test (EXISTS)" },
                    { number: "9.2.4", title: "Quantified Tests (ANY and ALL)*" },
                ],
            },
            { number: "9.3", title: "Subqueries and Joins" },
            { number: "9.4", title: "Nested Subqueries" },
            { number: "9.5", title: "Correlated Subqueries*" },
            { number: "9.6", title: "Subqueries in the HAVING Clause*" },
            { number: "9.7", title: "Subquery Summary" },
            {
                number: "9.8",
                title: "Advanced Queries*",
                subsections: [
                    { number: "9.8.1", title: "Scalar-Valued Expressions" },
                    { number: "9.8.2", title: "Row-Valued Expressions" },
                    { number: "9.8.3", title: "Table-Valued Expressions" },
                    { number: "9.8.4", title: "Query Expressions" },
                ],
            },
            { number: "9.9", title: "SQL Queries: A Final Summary" },
        ],
    },
    {
        number: "10",
        title: "Database Updates",
        sections: [
            {
                number: "10.1",
                title: "Adding Data to the Database",
                subsections: [
                    { number: "10.1.1", title: "The Single-Row INSERT Statement" },
                    { number: "10.1.2", title: "The Multirow INSERT Statement" },
                    { number: "10.1.3", title: "Bulk Load Utilities" },
                ],
            },
            {
                number: "10.2",
                title: "Deleting Data from the Database",
                subsections: [
                    { number: "10.2.1", title: "The DELETE Statement" },
                    { number: "10.2.2", title: "Deleting All Rows" },
                    { number: "10.2.3", title: "DELETE with Subquery*" },
                ],
            },
            {
                number: "10.3",
                title: "Modifying Data in the Database",
                subsections: [
                    { number: "10.3.1", title: "The UPDATE Statement" },
                    { number: "10.3.2", title: "Updating All Rows" },
                    { number: "10.3.3", title: "UPDATE with Subquery*" },
                ],
            },
            { number: "10.4", title: "Summary" },
        ],
    },
    {
        number: "11",
        title: "Data Integrity",
        sections: [
            { number: "11.1", title: "What Is Data Integrity?" },
            { number: "11.2", title: "Required Data" },
            {
                number: "11.3",
                title: "Simple Validity Checking",
                subsections: [
                    { number: "11.3.1", title: "Column Check Constraints" },
                    { number: "11.3.2", title: "Domains" },
                ],
            },
            {
                number: "11.4",
                title: "Entity Integrity",
                subsections: [
                    { number: "11.4.1", title: "Other Uniqueness Constraints" },
                    { number: "11.4.2", title: "Uniqueness and NULL Values" },
                ],
            },
            {
                number: "11.5",
                title: "Referential Integrity",
                subsections: [
                    { number: "11.5.1", title: "Referential Integrity Problems" },
                    { number: "11.5.2", title: "Delete and Update Rules*" },
                    { number: "11.5.3", title: "Cascaded Deletes and Updates*" },
                    { number: "11.5.4", title: "Referential Cycles*" },
                    { number: "11.5.5", title: "Foreign Keys and NULL Values*" },
                ],
            },
            {
                number: "11.6",
                title: "Advanced Constraint Capabilities",
                subsections: [
                    { number: "11.6.1", title: "Assertions" },
                    { number: "11.6.2", title: "SQL Constraint Types" },
                    { number: "11.6.3", title: "Deferred Constraint Checking" },
                ],
            },
            {
                number: "11.7",
                title: "Business Rules",
                subsections: [
                    { number: "11.7.1", title: "What Is a Trigger?" },
                    { number: "11.7.2", title: "Triggers and Referential Integrity" },
                    { number: "11.7.3", title: "Trigger Advantages and Disadvantages" },
                    { number: "11.7.4", title: "Triggers and the SQL Standard" },
                ],
            },
            { number: "11.8", title: "Summary" },
        ],
    },
    {
        number: "12",
        title: "Transaction Processing",
        sections: [
            { number: "12.1", title: "What Is a Transaction?" },
            {
                number: "12.2",
                title: "The ANSI/ISO SQL Transaction Model",
                subsections: [
                    {
                        number: "12.2.1",
                        title: "The START TRANSACTION and SET TRANSACTION Statements",
                    },
                    {
                        number: "12.2.2",
                        title: "The SAVEPOINT and RELEASE SAVEPOINT Statements",
                    },
                    {
                        number: "12.2.3",
                        title: "The COMMIT and ROLLBACK Statements",
                    },
                ],
            },
            { number: "12.3", title: "Transactions: Behind the Scenes*" },
            {
                number: "12.4",
                title: "Transactions and Multiuser Processing",
                subsections: [
                    { number: "12.4.1", title: "The Lost Update Problem" },
                    { number: "12.4.2", title: "The Uncommitted Data Problem" },
                    { number: "12.4.3", title: "The Inconsistent Data Problem" },
                    { number: "12.4.4", title: "The Phantom Insert Problem" },
                    { number: "12.4.5", title: "Concurrent Transactions" },
                ],
            },
            {
                number: "12.5",
                title: "Locking*",
                subsections: [
                    { number: "12.5.1", title: "Locking Levels" },
                    { number: "12.5.2", title: "Shared and Exclusive Locks" },
                    { number: "12.5.3", title: "Deadlocks*" },
                    { number: "12.5.4", title: "Advanced Locking Techniques*" },
                ],
            },
            {
                number: "12.6",
                title: "Versioning*",
                subsections: [
                    { number: "12.6.1", title: "Versioning in Operation*" },
                    { number: "12.6.2", title: "Versioning Advantages and Disadvantages*" },
                ],
            },
            { number: "12.7", title: "Summary" },
        ],
    },
    {
        number: "13",
        title: "Creating a Database",
        sections: [
            { number: "13.1", title: "The Data Definition Language" },
            { number: "13.2", title: "Creating a Database" },
            {
                number: "13.3",
                title: "Table Definitions",
                subsections: [
                    { number: "13.3.1", title: "Creating a Table (CREATE TABLE)" },
                    { number: "13.3.2", title: "Removing a Table (DROP TABLE)" },
                    {
                        number: "13.3.3",
                        title: "Changing a Table Definition (ALTER TABLE)",
                    },
                ],
            },
            {
                number: "13.4",
                title: "Constraint Definitions",
                subsections: [
                    { number: "13.4.1", title: "Assertions" },
                    { number: "13.4.2", title: "Domains" },
                ],
            },
            {
                number: "13.5",
                title: "Aliases and Synonyms (CREATE/DROP ALIAS)",
            },
            { number: "13.6", title: "Indexes (CREATE/DROP INDEX)" },
            { number: "13.7", title: "Managing Other Database Objects" },
            {
                number: "13.8",
                title: "Database Structure",
                subsections: [
                    { number: "13.8.1", title: "Single-Database Architecture" },
                    { number: "13.8.2", title: "Multidatabase Architecture" },
                    { number: "13.8.3", title: "Multilocation Architecture" },
                    { number: "13.8.4", title: "Databases on Multiple Servers" },
                ],
            },
            {
                number: "13.9",
                title: "Database Structure and the ANSI/ISO Standard",
                subsections: [
                    { number: "13.9.1", title: "Catalogs" },
                    { number: "13.9.2", title: "Schemas" },
                ],
            },
            { number: "13.10", title: "Summary" },
        ],
    },
    {
        number: "14",
        title: "Views",
        sections: [
            {
                number: "14.1",
                title: "What Is a View?",
                subsections: [
                    { number: "14.1.1", title: "How the DBMS Handles Views" },
                    { number: "14.1.2", title: "Advantages of Views" },
                    { number: "14.1.3", title: "Disadvantages of Views" },
                ],
            },
            {
                number: "14.2",
                title: "Creating a View (CREATE VIEW)",
                subsections: [
                    { number: "14.2.1", title: "Horizontal Views" },
                    { number: "14.2.2", title: "Vertical Views" },
                    { number: "14.2.3", title: "Row/Column Subset Views" },
                    { number: "14.2.4", title: "Grouped Views" },
                    { number: "14.2.5", title: "Joined Views" },
                ],
            },
            {
                number: "14.3",
                title: "Updating a View",
                subsections: [
                    { number: "14.3.1", title: "View Updates and the ANSI/ISO Standard" },
                    {
                        number: "14.3.2",
                        title: "View Updates in Commercial SQL Products",
                    },
                    {
                        number: "14.3.3",
                        title: "Checking View Updates (CHECK OPTION)",
                    },
                ],
            },
            { number: "14.4", title: "Dropping a View (DROP VIEW)" },
            { number: "14.5", title: "Materialized Views*" },
            { number: "14.6", title: "Summary" },
        ],
    },
    {
        number: "15",
        title: "SQL Security",
        sections: [
            {
                number: "15.1",
                title: "SQL Security Concepts",
                subsections: [
                    { number: "15.1.1", title: "User-Ids" },
                    { number: "15.1.2", title: "Security Objects" },
                    { number: "15.1.3", title: "Privileges" },
                ],
            },
            { number: "15.2", title: "Views and SQL Security" },
            {
                number: "15.3",
                title: "Granting Privileges (GRANT)",
                subsections: [
                    { number: "15.3.1", title: "Column Privileges" },
                    { number: "15.3.2", title: "Passing Privileges (GRANT OPTION)" },
                ],
            },
            {
                number: "15.4",
                title: "Revoking Privileges (REVOKE)",
                subsections: [
                    { number: "15.4.1", title: "REVOKE and the GRANT OPTION" },
                    {
                        number: "15.4.2",
                        title: "REVOKE and the ANSI/ISO Standard",
                    },
                ],
            },
            { number: "15.5", title: "Role-Based Security" },
            { number: "15.6", title: "Summary" },
        ],
    },
    {
        number: "16",
        title: "The System Catalog",
        sections: [
            {
                number: "16.1",
                title: "What Is the System Catalog?",
                subsections: [
                    { number: "16.1.1", title: "The Catalog and Query Tools" },
                    { number: "16.1.2", title: "The Catalog and the ANSI/ISO Standard" },
                    { number: "16.1.3", title: "Catalog Contents" },
                ],
            },
            { number: "16.2", title: "Table Information" },
            { number: "16.3", title: "Column Information" },
            { number: "16.4", title: "View Information" },
            { number: "16.5", title: "Remarks" },
            { number: "16.6", title: "Relationship Information" },
            { number: "16.7", title: "User Information" },
            { number: "16.8", title: "Privileges Information" },
            { number: "16.9", title: "The SQL Information Schema" },
            { number: "16.10", title: "Other Catalog Information" },
            { number: "16.11", title: "Summary" },
        ],
    },
    {
        number: "17",
        title: "Embedded SQL",
        sections: [
            {
                number: "17.1",
                title: "Programmatic SQL Techniques",
                subsections: [
                    { number: "17.1.1", title: "DBMS Statement Processing" },
                    { number: "17.1.2", title: "Embedded SQL Concepts" },
                    { number: "17.1.3", title: "Developing an Embedded SQL Program" },
                    { number: "17.1.4", title: "Running an Embedded SQL Program" },
                ],
            },
            {
                number: "17.2",
                title: "Simple Embedded SQL Statements",
                subsections: [
                    { number: "17.2.1", title: "Declaring Tables" },
                    { number: "17.2.2", title: "Error Handling" },
                    { number: "17.2.3", title: "Using Host Variables" },
                ],
            },
            {
                number: "17.3",
                title: "Data Retrieval in Embedded SQL",
                subsections: [
                    { number: "17.3.1", title: "Single-Row Queries" },
                    { number: "17.3.2", title: "Multirow Queries" },
                ],
            },
            { number: "17.4", title: "Cursor-Based Deletes and Updates" },
            { number: "17.5", title: "Cursors and Transaction Processing" },
            { number: "17.6", title: "Summary" },
        ],
    },
    {
        number: "18",
        title: "Dynamic SQL*",
        sections: [
            { number: "18.1", title: "Limitations of Static SQL" },
            { number: "18.2", title: "Dynamic SQL Concepts" },
            {
                number: "18.3",
                title: "Dynamic Statement Execution (EXECUTE IMMEDIATE)",
            },
            {
                number: "18.4",
                title: "Two-Step Dynamic Execution",
                subsections: [
                    { number: "18.4.1", title: "The PREPARE Statement" },
                    { number: "18.4.2", title: "The EXECUTE Statement" },
                ],
            },
            {
                number: "18.5",
                title: "Dynamic Queries",
                subsections: [
                    { number: "18.5.1", title: "The DESCRIBE Statement" },
                    { number: "18.5.2", title: "The DECLARE CURSOR Statement" },
                    { number: "18.5.3", title: "The Dynamic OPEN Statement" },
                    { number: "18.5.4", title: "The Dynamic FETCH Statement" },
                    { number: "18.5.5", title: "The Dynamic CLOSE Statement" },
                ],
            },
            {
                number: "18.6",
                title: "Dynamic SQL Dialects",
                subsections: [
                    { number: "18.6.1", title: "Dynamic SQL in Oracle*" },
                ],
            },
            {
                number: "18.7",
                title: "Dynamic SQL and the SQL Standard",
                subsections: [
                    { number: "18.7.1", title: "Basic Dynamic SQL Statements" },
                    { number: "18.7.2", title: "The Standard SQLDA" },
                    {
                        number: "18.7.3",
                        title: "The SQL Standard and Dynamic SQL Queries",
                    },
                ],
            },
            { number: "18.8", title: "Summary" },
        ],
    },
    {
        number: "19",
        title: "SQL APIs",
        sections: [
            { number: "19.1", title: "API Concepts" },
            {
                number: "19.2",
                title: "The dblib API (SQL Server)",
                subsections: [
                    { number: "19.2.1", title: "Basic SQL Server Techniques" },
                    { number: "19.2.2", title: "SQL Server Queries" },
                    { number: "19.2.3", title: "Positioned Updates" },
                    { number: "19.2.4", title: "Dynamic Queries" },
                ],
            },
            {
                number: "19.3",
                title: "ODBC and the SQL/CLI Standard",
                subsections: [
                    { number: "19.3.1", title: "The Call-Level Interface Standardization" },
                    { number: "19.3.2", title: "CLI Structures" },
                    { number: "19.3.3", title: "CLI Statement Processing" },
                    { number: "19.3.4", title: "CLI Errors and Diagnostic Information" },
                    { number: "19.3.5", title: "CLI Attributes" },
                    { number: "19.3.6", title: "CLI Information Calls" },
                ],
            },
            {
                number: "19.4",
                title: "The ODBC API",
                subsections: [
                    { number: "19.4.1", title: "The Structure of ODBC" },
                    { number: "19.4.2", title: "ODBC and DBMS Independence" },
                    { number: "19.4.3", title: "ODBC Catalog Functions" },
                    { number: "19.4.4", title: "Extended ODBC Capabilities" },
                ],
            },
            {
                number: "19.5",
                title: "The Oracle Call Interface (OCI)",
                subsections: [
                    { number: "19.5.1", title: "OCI Handles" },
                    { number: "19.5.2", title: "Oracle Server Connection" },
                    { number: "19.5.3", title: "Statement Execution" },
                    { number: "19.5.4", title: "Query Results Processing" },
                    { number: "19.5.5", title: "Descriptor Handling" },
                    { number: "19.5.6", title: "Transaction Management" },
                ],
            },
            {
                number: "19.6",
                title: "Java Database Connectivity (JDBC)",
                subsections: [
                    { number: "19.6.1", title: "JDBC History and Versions" },
                    {
                        number: "19.6.2",
                        title: "JDBC Implementations and Driver Types",
                    },
                    { number: "19.6.3", title: "The JDBC API" },
                ],
            },
            { number: "19.7", title: "Summary" },
        ],
    },
    {
        number: "20",
        title: "Database Processing and Stored Procedural SQL",
        sections: [
            { number: "20.1", title: "Procedural SQL Concepts" },
            { number: "20.2", title: "A Basic Example" },
            {
                number: "20.3",
                title: "Using Stored Procedures",
                subsections: [
                    { number: "20.3.1", title: "Creating a Stored Procedure" },
                    { number: "20.3.2", title: "Calling a Stored Procedure" },
                    { number: "20.3.3", title: "Stored Procedure Variables" },
                    { number: "20.3.4", title: "Statement Blocks" },
                    { number: "20.3.5", title: "Functions" },
                    { number: "20.3.6", title: "Returning Values via Parameters" },
                    { number: "20.3.7", title: "Conditional Execution" },
                    { number: "20.3.8", title: "Repeated Execution" },
                    { number: "20.3.9", title: "Other Flow-of-Control Constructs" },
                    { number: "20.3.10", title: "Cursor-Based Repetition" },
                    { number: "20.3.11", title: "Handling Error Conditions" },
                ],
            },
            { number: "20.4", title: "Advantages of Stored Procedures" },
            { number: "20.5", title: "Stored Procedure Performance" },
            { number: "20.6", title: "System-Defined Stored Procedures" },
            { number: "20.7", title: "External Stored Procedures" },
            {
                number: "20.8",
                title: "Triggers",
                subsections: [
                    { number: "20.8.1", title: "Advantages and Disadvantages of Triggers" },
                    { number: "20.8.2", title: "Triggers in Transact-SQL" },
                    { number: "20.8.3", title: "Triggers in Informix SPL" },
                    { number: "20.8.4", title: "Triggers in Oracle PL/SQL" },
                    { number: "20.8.5", title: "Other Trigger Considerations" },
                ],
            },
            {
                number: "20.9",
                title: "Stored Procedures, Functions, Triggers, and the SQL Standard",
                subsections: [
                    {
                        number: "20.9.1",
                        title: "The SQL/PSM Stored Procedures Standard",
                    },
                    {
                        number: "20.9.2",
                        title: "The SQL/PSM Triggers Standard",
                    },
                ],
            },
            { number: "20.10", title: "Summary" },
        ],
    },
    {
        number: "21",
        title: "SQL and Data Warehousing",
        sections: [
            {
                number: "21.1",
                title: "Data Warehousing Concepts",
                subsections: [
                    { number: "21.1.1", title: "Components of a Data Warehouse" },
                    { number: "21.1.2", title: "The Evolution of Data Warehousing" },
                ],
            },
            {
                number: "21.2",
                title: "Database Architecture for Warehousing",
                subsections: [
                    { number: "21.2.1", title: "Fact Cubes" },
                    { number: "21.2.2", title: "Star Schemas" },
                    { number: "21.2.3", title: "Multilevel Dimensions" },
                    { number: "21.2.4", title: "SQL Extensions for Data Warehousing" },
                ],
            },
            {
                number: "21.3",
                title: "Warehouse Performance",
                subsections: [
                    { number: "21.3.1", title: "Load Performance" },
                    { number: "21.3.2", title: "Query Performance" },
                ],
            },
            { number: "21.4", title: "Summary" },
        ],
    },
    {
        number: "22",
        title: "SQL and Application Servers",
        sections: [
            { number: "22.1", title: "SQL and Web Sites: Early Implementations" },
            {
                number: "22.2",
                title: "Application Servers and Three-Tier Web Site Architectures",
            },
            {
                number: "22.3",
                title: "Database Access from Application Servers",
                subsections: [
                    { number: "22.3.1", title: "EJB Types" },
                    { number: "22.3.2", title: "Session Bean Database Access" },
                    { number: "22.3.3", title: "Entity Bean Database Access" },
                    { number: "22.3.4", title: "EJB 2.0 Enhancements" },
                    { number: "22.3.5", title: "EJB 3.0 Enhancements" },
                    { number: "22.3.6", title: "Open Source Application Development" },
                ],
            },
            { number: "22.4", title: "Application Server Caching" },
            { number: "22.5", title: "Summary" },
        ],
    },
    {
        number: "23",
        title: "SQL Networking and Distributed Databases",
        sections: [
            {
                number: "23.1",
                title: "The Challenge of Distributed Data Management",
            },
            {
                number: "23.2",
                title: "Distributing Data: Practical Approaches",
                subsections: [
                    { number: "23.2.1", title: "Remote Database Access" },
                    { number: "23.2.2", title: "Remote Data Transparency" },
                    { number: "23.2.3", title: "Table Extracts" },
                    { number: "23.2.4", title: "Table Replication" },
                    { number: "23.2.5", title: "Updateable Replicas" },
                    { number: "23.2.6", title: "Replication Trade-Offs" },
                    { number: "23.2.7", title: "Typical Replication Architectures" },
                ],
            },
            {
                number: "23.3",
                title: "Distributed Database Access",
                subsections: [
                    { number: "23.3.1", title: "Remote Requests" },
                    { number: "23.3.2", title: "Remote Transactions" },
                    { number: "23.3.3", title: "Distributed Transactions" },
                    { number: "23.3.4", title: "Distributed Requests" },
                ],
            },
            { number: "23.4", title: "The Two-Phase Commit Protocol*" },
            {
                number: "23.5",
                title: "Network Applications and Database Architecture",
                subsections: [
                    {
                        number: "23.5.1",
                        title: "Client/Server Applications and Database Architecture",
                    },
                    {
                        number: "23.5.2",
                        title: "Client/Server Applications with Stored Procedures",
                    },
                    {
                        number: "23.5.3",
                        title: "Enterprise Applications and Data Caching",
                    },
                    {
                        number: "23.5.4",
                        title: "High-Volume Internet Data Management",
                    },
                ],
            },
            { number: "23.6", title: "Summary" },
        ],
    },
    {
        number: "24",
        title: "SQL and Objects",
        sections: [
            {
                number: "24.1",
                title: "Object-Oriented Databases",
                subsections: [
                    {
                        number: "24.1.1",
                        title: "Object-Oriented Database Characteristics",
                    },
                    {
                        number: "24.1.2",
                        title: "Pros and Cons of Object-Oriented Databases",
                    },
                    {
                        number: "24.1.3",
                        title: "Objects and the Database Market",
                    },
                ],
            },
            {
                number: "24.2",
                title: "Object-Relational Databases",
                subsections: [
                    { number: "24.2.1", title: "Large Object Support" },
                    { number: "24.2.2", title: "LOBs in the Relational Model" },
                    { number: "24.2.3", title: "Specialized LOB Processing" },
                ],
            },
            {
                number: "24.3",
                title: "Abstract (Structured) Data Types",
                subsections: [
                    { number: "24.3.1", title: "Defining Abstract Data Types" },
                    { number: "24.3.2", title: "Manipulating Abstract Data Types" },
                ],
            },
            {
                number: "24.4",
                title: "Inheritance",
                subsections: [
                    {
                        number: "24.4.1",
                        title: "Table Inheritance: Implementing Object Classes",
                    },
                ],
            },
            {
                number: "24.5",
                title: "Sets, Arrays, and Collections",
                subsections: [
                    { number: "24.5.1", title: "Defining Collections" },
                    { number: "24.5.2", title: "Querying Collection Data" },
                    { number: "24.5.3", title: "Manipulating Collection Data" },
                    { number: "24.5.4", title: "Collections and Stored Procedures" },
                ],
            },
            { number: "24.6", title: "User-Defined Data Types" },
            { number: "24.7", title: "Methods and Stored Procedures" },
            { number: "24.8", title: "Object Support in the SQL Standard" },
            { number: "24.9", title: "Summary" },
        ],
    },
    {
        number: "25",
        title: "SQL and XML",
        sections: [
            { number: "25.1", title: "What Is XML?" },
            { number: "25.2", title: "XML Basics" },
            {
                number: "25.3",
                title: "XML for Data",
                subsections: [
                    { number: "25.3.1", title: "XML and SQL" },
                    { number: "25.3.2", title: "Elements vs. Attributes" },
                ],
            },
            {
                number: "25.4",
                title: "Using XML with Databases",
                subsections: [
                    { number: "25.4.1", title: "XML Output" },
                    { number: "25.4.2", title: "XML Input" },
                    { number: "25.4.3", title: "XML Data Exchange" },
                    { number: "25.4.4", title: "XML Storage and Integration" },
                ],
            },
            {
                number: "25.5",
                title: "XML and Metadata",
                subsections: [
                    { number: "25.5.1", title: "Document Type Definitions (DTDs)" },
                    { number: "25.5.2", title: "XML Schema" },
                ],
            },
            {
                number: "25.6",
                title: "XML and Queries",
                subsections: [
                    { number: "25.6.1", title: "XQuery Concepts" },
                    { number: "25.6.2", title: "Query Processing in XQuery" },
                ],
            },
            { number: "25.7", title: "XML Databases" },
            { number: "25.8", title: "Summary" },
        ],
    },
    {
        number: "26",
        title: "Specialty Databases",
        sections: [
            {
                number: "26.1",
                title: "Very Low Latency and In-Memory Databases",
                subsections: [
                    {
                        number: "26.1.1",
                        title: "Anatomy of an In-Memory Database",
                    },
                ],
            },
            {
                number: "26.2",
                title: "In-Memory Database Implementations",
                subsections: [
                    {
                        number: "26.2.1",
                        title: "Caching with In-Memory Databases",
                    },
                ],
            },
            {
                number: "26.3",
                title: "Complex Event-Processing and Stream Databases",
                subsections: [
                    {
                        number: "26.3.1",
                        title: "Continuous Queries in Stream Databases",
                    },
                    {
                        number: "26.3.2",
                        title: "Stream Database Implementations",
                    },
                    {
                        number: "26.3.3",
                        title: "Stream Database Components",
                    },
                ],
            },
            {
                number: "26.4",
                title: "Embedded Databases",
                subsections: [
                    {
                        number: "26.4.1",
                        title: "Embedded Database Characteristics",
                    },
                    {
                        number: "26.4.2",
                        title: "Embedded Database Implementations",
                    },
                ],
            },
            {
                number: "26.5",
                title: "Mobile Databases",
                subsections: [
                    { number: "26.5.1", title: "Mobile Database Roles" },
                    { number: "26.5.2", title: "Mobile Database Implementations" },
                ],
            },
            { number: "26.6", title: "Summary" },
        ],
    },
    {
        number: "27",
        title: "The Future of SQL",
        sections: [
            {
                number: "27.1",
                title: "Database Market Trends",
                subsections: [
                    { number: "27.1.1", title: "Enterprise Database Market Maturity" },
                    { number: "27.1.2", title: "Market Diversity and Segmentation" },
                    { number: "27.1.3", title: "Packaged Enterprise Applications" },
                    { number: "27.1.4", title: "Software-as-a-Service (SaaS)" },
                    { number: "27.1.5", title: "Hardware Performance Gains" },
                    { number: "27.1.6", title: "Database Server Appliances" },
                    { number: "27.1.7", title: "SQL Standardization" },
                ],
            },
            {
                number: "27.2",
                title: "SQL in the Next Decade",
                subsections: [
                    { number: "27.2.1", title: "Distributed Databases" },
                    {
                        number: "27.2.2",
                        title: "Massive Data Warehousing for Business Optimization",
                    },
                    { number: "27.2.3", title: "Ultrahigh-Performance Databases" },
                    {
                        number: "27.2.4",
                        title: "Internet and Network Services Integration",
                    },
                    { number: "27.2.5", title: "Embedded Databases" },
                    { number: "27.2.6", title: "Object Integration" },
                    {
                        number: "27.2.7",
                        title: "Cloud-Based and Horizontally Scalable Databases",
                    },
                ],
            },
            { number: "27.3", title: "Summary" },
        ],
    },
];
