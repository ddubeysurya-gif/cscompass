"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.phpChapters = void 0;
exports.phpChapters = [
    {
        number: "1",
        title: "PHP Crash Course",
        sections: [
            { number: "1.1", title: "Before You Begin: Accessing PHP" },
            { number: "1.2", title: "Creating a Sample Application: Bob’s Auto Parts" },
            { number: "1.3", title: "Embedding PHP in HTML" },
            { number: "1.4", title: "Adding Dynamic Content" },
            { number: "1.5", title: "Accessing Form Variables" },
            { number: "1.6", title: "Understanding Identifiers" },
            { number: "1.7", title: "Examining Variable Types" },
            { number: "1.8", title: "Declaring and Using Constants" },
            { number: "1.9", title: "Understanding Variable Scope" },
            {
                number: "1.10",
                title: "Using Operators",
                subsections: [
                    { number: "1.10.1", title: "Arithmetic Operators" },
                    { number: "1.10.2", title: "String Operators" },
                    { number: "1.10.3", title: "Assignment Operators" },
                    { number: "1.10.4", title: "Comparison Operators" },
                    { number: "1.10.5", title: "Logical Operators" },
                    { number: "1.10.6", title: "Bitwise Operators" },
                    { number: "1.10.7", title: "Other Operators" },
                ],
            },
            {
                number: "1.11",
                title: "Using Variable Handling Functions",
                subsections: [
                    {
                        number: "1.11.1",
                        title: "Testing and Setting Variable Types",
                    },
                    { number: "1.11.2", title: "Testing Variable Status" },
                    { number: "1.11.3", title: "Reinterpreting Variables" },
                ],
            },
            {
                number: "1.12",
                title: "Making Decisions with Conditionals",
                subsections: [
                    { number: "1.12.1", title: "if Statements" },
                    { number: "1.12.2", title: "Code Blocks" },
                    { number: "1.12.3", title: "else Statements" },
                    { number: "1.12.4", title: "elseif Statements" },
                    { number: "1.12.5", title: "switch Statements" },
                    {
                        number: "1.12.6",
                        title: "Comparing the Different Conditionals",
                    },
                ],
            },
            {
                number: "1.13",
                title: "Repeating Actions Through Iteration",
                subsections: [
                    { number: "1.13.1", title: "while Loops" },
                    { number: "1.13.2", title: "for and foreach Loops" },
                    { number: "1.13.3", title: "do...while Loops" },
                ],
            },
            {
                number: "1.14",
                title: "Breaking Out of a Control Structure or Script",
            },
            {
                number: "1.15",
                title: "Employing Alternative Control Structure Syntax",
            },
            { number: "1.16", title: "Using declare" },
        ],
    },
    {
        number: "2",
        title: "Storing and Retrieving Data",
        sections: [
            { number: "2.1", title: "Saving Data for Later" },
            { number: "2.2", title: "Storing and Retrieving Bob’s Orders" },
            {
                number: "2.3",
                title: "Processing Files",
                subsections: [
                    { number: "2.3.1", title: "Opening a File" },
                    { number: "2.3.2", title: "Choosing File Modes" },
                    { number: "2.3.3", title: "Using fopen() to Open a File" },
                    {
                        number: "2.3.4",
                        title: "Opening Files Through FTP or HTTP",
                    },
                    {
                        number: "2.3.5",
                        title: "Addressing Problems Opening Files",
                    },
                ],
            },
            {
                number: "2.4",
                title: "Writing to a File",
                subsections: [
                    { number: "2.4.1", title: "Parameters for fwrite()" },
                    { number: "2.4.2", title: "File Formats" },
                ],
            },
            { number: "2.5", title: "Closing a File" },
            {
                number: "2.6",
                title: "Reading from a File",
                subsections: [
                    {
                        number: "2.6.1",
                        title: "Opening a File for Reading: fopen()",
                    },
                    { number: "2.6.2", title: "Knowing When to Stop: feof()" },
                    {
                        number: "2.6.3",
                        title: "Reading a Line at a Time: fgets(), fgetss(), and fgetcsv()",
                    },
                    {
                        number: "2.6.4",
                        title: "Reading the Whole File: readfile(), fpassthru(), file(), and file_get_contents()",
                    },
                    { number: "2.6.5", title: "Reading a Character: fgetc()" },
                    {
                        number: "2.6.6",
                        title: "Reading an Arbitrary Length: fread()",
                    },
                ],
            },
            {
                number: "2.7",
                title: "Using Other File Functions",
                subsections: [
                    {
                        number: "2.7.1",
                        title: "Checking Whether a File Is There: file_exists()",
                    },
                    {
                        number: "2.7.2",
                        title: "Determining How Big a File Is: filesize()",
                    },
                    { number: "2.7.3", title: "Deleting a File: unlink()" },
                    {
                        number: "2.7.4",
                        title: "Navigating Inside a File: rewind(), fseek(), and ftell()",
                    },
                ],
            },
            { number: "2.8", title: "Locking Files" },
            {
                number: "2.9",
                title: "A Better Way: Databases",
                subsections: [
                    { number: "2.9.1", title: "Problems with Using Flat Files" },
                    {
                        number: "2.9.2",
                        title: "How RDBMSs Solve These Problems",
                    },
                ],
            },
        ],
    },
    {
        number: "3",
        title: "Using Arrays",
        sections: [
            { number: "3.1", title: "What Is an Array?" },
            {
                number: "3.2",
                title: "Numerically Indexed Arrays",
                subsections: [
                    {
                        number: "3.2.1",
                        title: "Initializing Numerically Indexed Arrays",
                    },
                    { number: "3.2.2", title: "Accessing Array Contents" },
                    { number: "3.2.3", title: "Using Loops to Access the Array" },
                ],
            },
            {
                number: "3.3",
                title: "Arrays with Different Indices",
                subsections: [
                    { number: "3.3.1", title: "Initializing an Array" },
                    { number: "3.3.2", title: "Accessing the Array Elements" },
                    { number: "3.3.3", title: "Using Loops" },
                ],
            },
            { number: "3.4", title: "Array Operators" },
            { number: "3.5", title: "Multidimensional Arrays" },
            {
                number: "3.6",
                title: "Sorting Arrays",
                subsections: [
                    { number: "3.6.1", title: "Using sort()" },
                    {
                        number: "3.6.2",
                        title: "Using asort() and ksort() to Sort Arrays",
                    },
                    { number: "3.6.3", title: "Sorting in Reverse" },
                    {
                        number: "3.6.4",
                        title: "Sorting Multidimensional Arrays",
                    },
                    {
                        number: "3.6.5",
                        title: "Using the array_multisort() Function",
                    },
                    { number: "3.6.6", title: "User-Defined Sorts" },
                    { number: "3.6.7", title: "Reverse User Sorts" },
                ],
            },
            {
                number: "3.7",
                title: "Reordering Arrays",
                subsections: [
                    { number: "3.7.1", title: "Using shuffle()" },
                    { number: "3.7.2", title: "Reversing an Array" },
                ],
            },
            { number: "3.8", title: "Loading Arrays from Files" },
            {
                number: "3.9",
                title: "Performing Other Array Manipulations",
                subsections: [
                    {
                        number: "3.9.1",
                        title: "Navigating Within an Array",
                    },
                    {
                        number: "3.9.2",
                        title: "Applying Any Function to Each Element in an Array: array_walk()",
                    },
                    {
                        number: "3.9.3",
                        title: "Counting Elements in an Array: count(), sizeof(), and array_count_values()",
                    },
                    {
                        number: "3.9.4",
                        title: "Converting Arrays to Scalar Variables: extract()",
                    },
                ],
            },
        ],
    },
    {
        number: "4",
        title: "String Manipulation and Regular Expressions",
        sections: [
            {
                number: "4.1",
                title: "Creating a Sample Application: Smart Form Mail",
            },
            {
                number: "4.2",
                title: "Formatting Strings",
                subsections: [
                    {
                        number: "4.2.1",
                        title: "Trimming Strings: chop(), ltrim(), and trim()",
                    },
                    { number: "4.2.2", title: "Formatting Strings for Output" },
                ],
            },
            {
                number: "4.3",
                title: "Joining and Splitting Strings with String Functions",
                subsections: [
                    {
                        number: "4.3.1",
                        title: "Using explode(), implode(), and join()",
                    },
                    { number: "4.3.2", title: "Using strtok()" },
                    { number: "4.3.3", title: "Using substr()" },
                ],
            },
            {
                number: "4.4",
                title: "Comparing Strings",
                subsections: [
                    {
                        number: "4.4.1",
                        title: "Performing String Ordering: strcmp(), strcasecmp(), and strnatcmp()",
                    },
                    {
                        number: "4.4.2",
                        title: "Testing String Length with strlen()",
                    },
                ],
            },
            {
                number: "4.5",
                title: "Matching and Replacing Substrings with String Functions",
                subsections: [
                    {
                        number: "4.5.1",
                        title: "Finding Strings in Strings",
                    },
                    {
                        number: "4.5.2",
                        title: "Finding the Position of a Substring",
                    },
                    {
                        number: "4.5.3",
                        title: "Replacing Substrings",
                    },
                ],
            },
            {
                number: "4.6",
                title: "Introducing Regular Expressions",
                subsections: [
                    { number: "4.6.1", title: "The Basics" },
                    { number: "4.6.2", title: "Delimiters" },
                    { number: "4.6.3", title: "Character Classes and Types" },
                    { number: "4.6.4", title: "Repetition" },
                    { number: "4.6.5", title: "Subexpressions" },
                    { number: "4.6.6", title: "Counted Subexpressions" },
                    {
                        number: "4.6.7",
                        title: "Anchoring to the Beginning or End of a String",
                    },
                    { number: "4.6.8", title: "Branching" },
                    {
                        number: "4.6.9",
                        title: "Matching Literal Special Characters",
                    },
                    { number: "4.6.10", title: "Reviewing Meta Characters" },
                    { number: "4.6.11", title: "Escape Sequences" },
                    { number: "4.6.12", title: "Backreferences" },
                    { number: "4.6.13", title: "Assertions" },
                    {
                        number: "4.6.14",
                        title: "Putting It All Together for the Smart Form",
                    },
                ],
            },
            {
                number: "4.7",
                title: "Finding Substrings with Regular Expressions",
            },
            {
                number: "4.8",
                title: "Replacing Substrings with Regular Expressions",
            },
            {
                number: "4.9",
                title: "Splitting Strings with Regular Expressions",
            },
        ],
    },
    {
        number: "5",
        title: "Reusing Code and Writing Functions",
        sections: [
            {
                number: "5.1",
                title: "The Advantages of Reusing Code",
                subsections: [
                    { number: "5.1.1", title: "Cost" },
                    { number: "5.1.2", title: "Reliability" },
                    { number: "5.1.3", title: "Consistency" },
                ],
            },
            {
                number: "5.2",
                title: "Using require() and include()",
                subsections: [
                    { number: "5.2.1", title: "Using require() to Include Code" },
                    {
                        number: "5.2.2",
                        title: "Using require() for Website Templates",
                    },
                    {
                        number: "5.2.3",
                        title: "Using auto_prepend_file and auto_append_file",
                    },
                ],
            },
            {
                number: "5.3",
                title: "Using Functions in PHP",
                subsections: [
                    { number: "5.3.1", title: "Calling Functions" },
                    {
                        number: "5.3.2",
                        title: "Calling an Undefined Function",
                    },
                    {
                        number: "5.3.3",
                        title: "Understanding Case and Function Names",
                    },
                ],
            },
            { number: "5.4", title: "Defining Your Own Functions" },
            { number: "5.5", title: "Examining Basic Function Structure" },
            { number: "5.6", title: "Using Parameters" },
            { number: "5.7", title: "Understanding Scope" },
            {
                number: "5.8",
                title: "Passing by Reference Versus Passing by Value",
            },
            { number: "5.9", title: "Using the return Keyword" },
            { number: "5.10", title: "Implementing Recursion" },
            {
                number: "5.11",
                title: "Implementing Anonymous Functions (or Closures)",
            },
        ],
    },
    {
        number: "6",
        title: "Object-Oriented PHP",
        sections: [
            {
                number: "6.1",
                title: "Understanding Object-Oriented Concepts",
                subsections: [
                    { number: "6.1.1", title: "Classes and Objects" },
                    { number: "6.1.2", title: "Polymorphism" },
                    { number: "6.1.3", title: "Inheritance" },
                ],
            },
            {
                number: "6.2",
                title: "Creating Classes, Attributes, and Operations in PHP",
                subsections: [
                    { number: "6.2.1", title: "Structure of a Class" },
                    { number: "6.2.2", title: "Constructors" },
                    { number: "6.2.3", title: "Destructors" },
                ],
            },
            { number: "6.3", title: "Instantiating Classes" },
            { number: "6.4", title: "Using Class Attributes" },
            { number: "6.5", title: "Calling Class Operations" },
            {
                number: "6.6",
                title: "Controlling Access with private and public",
            },
            { number: "6.7", title: "Writing Accessor Functions" },
            {
                number: "6.8",
                title: "Implementing Inheritance in PHP",
                subsections: [
                    {
                        number: "6.8.1",
                        title: "Controlling Visibility Through Inheritance with private and protected",
                    },
                    { number: "6.8.2", title: "Overriding" },
                    {
                        number: "6.8.3",
                        title: "Preventing Inheritance and Overriding with final",
                    },
                    { number: "6.8.4", title: "Understanding Multiple Inheritance" },
                    { number: "6.8.5", title: "Implementing Interfaces" },
                ],
            },
            { number: "6.9", title: "Using Traits" },
            { number: "6.10", title: "Designing Classes" },
            { number: "6.11", title: "Writing the Code for Your Class" },
            {
                number: "6.12",
                title: "Understanding Advanced Object-Oriented Functionality in PHP",
                subsections: [
                    { number: "6.12.1", title: "Using Per-Class Constants" },
                    { number: "6.12.2", title: "Implementing Static Methods" },
                    {
                        number: "6.12.3",
                        title: "Checking Class Type and Type Hinting",
                    },
                    { number: "6.12.4", title: "Late Static Bindings" },
                    { number: "6.12.5", title: "Cloning Objects" },
                    { number: "6.12.6", title: "Using Abstract Classes" },
                    { number: "6.12.7", title: "Overloading Methods with __call()" },
                    { number: "6.12.8", title: "Using __autoload()" },
                    {
                        number: "6.12.9",
                        title: "Implementing Iterators and Iteration",
                    },
                    { number: "6.12.10", title: "Generators" },
                    { number: "6.12.11", title: "Converting Your Classes to Strings" },
                    { number: "6.12.12", title: "Using the Reflection API" },
                    { number: "6.12.13", title: "Namespaces" },
                    { number: "6.12.14", title: "Using Subnamespaces" },
                    {
                        number: "6.12.15",
                        title: "Understanding the Global Namespace",
                    },
                    {
                        number: "6.12.16",
                        title: "Importing and Aliasing Namespaces",
                    },
                ],
            },
        ],
    },
    {
        number: "7",
        title: "Error and Exception Handling",
        sections: [
            { number: "7.1", title: "Exception Handling Concepts" },
            { number: "7.2", title: "The Exception Class" },
            { number: "7.3", title: "User-Defined Exceptions" },
            { number: "7.4", title: "Exceptions in Bob’s Auto Parts" },
            {
                number: "7.5",
                title: "Exceptions and PHP’s Other Error Handling Mechanisms",
            },
        ],
    },
    {
        number: "8",
        title: "Designing Your Web Database",
        sections: [
            {
                number: "8.1",
                title: "Relational Database Concepts",
                subsections: [
                    { number: "8.1.1", title: "Tables" },
                    { number: "8.1.2", title: "Columns" },
                    { number: "8.1.3", title: "Rows" },
                    { number: "8.1.4", title: "Values" },
                    { number: "8.1.5", title: "Keys" },
                    { number: "8.1.6", title: "Schemas" },
                    { number: "8.1.7", title: "Relationships" },
                ],
            },
            {
                number: "8.2",
                title: "Designing Your Web Database",
                subsections: [
                    {
                        number: "8.2.1",
                        title: "Think About the Real-World Objects You Are Modeling",
                    },
                    {
                        number: "8.2.2",
                        title: "Avoid Storing Redundant Data",
                    },
                    { number: "8.2.3", title: "Use Atomic Column Values" },
                    { number: "8.2.4", title: "Choose Sensible Keys" },
                    {
                        number: "8.2.5",
                        title: "Think About What You Want to Ask the Database",
                    },
                    {
                        number: "8.2.6",
                        title: "Avoid Designs with Many Empty Attributes",
                    },
                    { number: "8.2.7", title: "Summary of Table Types" },
                ],
            },
            { number: "8.3", title: "Web Database Architecture" },
        ],
    },
    {
        number: "9",
        title: "Creating Your Web Database",
        sections: [
            { number: "9.1", title: "Using the MySQL Monitor" },
            { number: "9.2", title: "Logging In to MySQL" },
            { number: "9.3", title: "Creating Databases and Users" },
            { number: "9.4", title: "Setting Up Users and Privileges" },
            {
                number: "9.5",
                title: "Introducing MySQL’s Privilege System",
                subsections: [
                    { number: "9.5.1", title: "Principle of Least Privilege" },
                    {
                        number: "9.5.2",
                        title: "User Setup: The CREATE USER and GRANT Commands",
                    },
                    { number: "9.5.3", title: "Types and Levels of Privileges" },
                    { number: "9.5.4", title: "The REVOKE Command" },
                    {
                        number: "9.5.5",
                        title: "Examples Using GRANT and REVOKE",
                    },
                ],
            },
            { number: "9.6", title: "Setting Up a User for the Web" },
            { number: "9.7", title: "Using the Right Database" },
            {
                number: "9.8",
                title: "Creating Database Tables",
                subsections: [
                    {
                        number: "9.8.1",
                        title: "Understanding What the Other Keywords Mean",
                    },
                    {
                        number: "9.8.2",
                        title: "Understanding the Column Types",
                    },
                    {
                        number: "9.8.3",
                        title: "Looking at the Database with SHOW and DESCRIBE",
                    },
                    { number: "9.8.4", title: "Creating Indexes" },
                ],
            },
            { number: "9.9", title: "Understanding MySQL Identifiers" },
            {
                number: "9.10",
                title: "Choosing Column Data Types",
                subsections: [
                    { number: "9.10.1", title: "Numeric Types" },
                    { number: "9.10.2", title: "Date and Time Types" },
                    { number: "9.10.3", title: "String Types" },
                ],
            },
        ],
    },
    {
        number: "10",
        title: "Working with Your MySQL Database",
        sections: [
            { number: "10.1", title: "What Is SQL?" },
            { number: "10.2", title: "Inserting Data into the Database" },
            { number: "10.3", title: "Retrieving Data from the Database" },
            { number: "10.4", title: "Retrieving Data with Specific Criteria" },
            { number: "10.5", title: "Retrieving Data from Multiple Tables" },
            { number: "10.6", title: "Retrieving Data in a Particular Order" },
            { number: "10.7", title: "Grouping and Aggregating Data" },
            { number: "10.8", title: "Choosing Which Rows to Return" },
            { number: "10.9", title: "Using Subqueries" },
            { number: "10.10", title: "Updating Records in the Database" },
            { number: "10.11", title: "Altering Tables After Creation" },
            { number: "10.12", title: "Deleting Records from the Database" },
            { number: "10.13", title: "Dropping Tables" },
            { number: "10.14", title: "Dropping a Whole Database" },
        ],
    },
    {
        number: "11",
        title: "Accessing Your MySQL Database from the Web with PHP",
        sections: [
            { number: "11.1", title: "How Web Database Architectures Work" },
            { number: "11.2", title: "Querying a Database from the Web" },
            {
                number: "11.3",
                title: "Checking and Filtering Input Data",
            },
            { number: "11.4", title: "Setting Up a Connection" },
            { number: "11.5", title: "Choosing a Database to Use" },
            { number: "11.6", title: "Querying the Database" },
            { number: "11.7", title: "Using Prepared Statements" },
            { number: "11.8", title: "Retrieving the Query Results" },
            { number: "11.9", title: "Disconnecting from the Database" },
            { number: "11.10", title: "Putting New Information in the Database" },
            {
                number: "11.11",
                title: "Using Other PHP-Database Interfaces",
                subsections: [
                    { number: "11.11.1", title: "Using a Generic Database Interface: PDO" },
                ],
            },
        ],
    },
    {
        number: "12",
        title: "Advanced MySQL Administration",
        sections: [
            { number: "12.1", title: "Understanding the Privilege System in Detail" },
            {
                number: "12.2",
                title: "Making Your MySQL Database Secure",
                subsections: [
                    {
                        number: "12.2.1",
                        title: "MySQL from the Operating System’s Point of View",
                    },
                    { number: "12.2.2", title: "Passwords" },
                    { number: "12.2.3", title: "User Privileges" },
                    { number: "12.2.4", title: "Web Issues" },
                ],
            },
            {
                number: "12.3",
                title: "Getting More Information About Databases",
                subsections: [
                    { number: "12.3.1", title: "Getting Information with SHOW" },
                    {
                        number: "12.3.2",
                        title: "Getting Information About Columns with DESCRIBE",
                    },
                    {
                        number: "12.3.3",
                        title: "Understanding How Queries Work with EXPLAIN",
                    },
                ],
            },
            {
                number: "12.4",
                title: "Optimizing Your Database",
                subsections: [
                    { number: "12.4.1", title: "Design Optimization" },
                    { number: "12.4.2", title: "Permissions" },
                    { number: "12.4.3", title: "Table Optimization" },
                    { number: "12.4.4", title: "Using Indexes" },
                    { number: "12.4.5", title: "Using Default Values" },
                    { number: "12.4.6", title: "Other Tips" },
                ],
            },
            { number: "12.5", title: "Backing Up Your MySQL Database" },
            { number: "12.6", title: "Restoring Your MySQL Database" },
            {
                number: "12.7",
                title: "Implementing Replication",
                subsections: [
                    { number: "12.7.1", title: "Setting Up the Master" },
                    {
                        number: "12.7.2",
                        title: "Performing the Initial Data Transfer",
                    },
                    {
                        number: "12.7.3",
                        title: "Setting Up the Slave or Slaves",
                    },
                ],
            },
        ],
    },
    {
        number: "13",
        title: "Advanced MySQL Programming",
        sections: [
            { number: "13.1", title: "The LOAD DATA INFILE Statement" },
            { number: "13.2", title: "Storage Engines" },
            {
                number: "13.3",
                title: "Transactions",
                subsections: [
                    { number: "13.3.1", title: "Understanding Transaction Definitions" },
                    { number: "13.3.2", title: "Using Transactions with InnoDB" },
                ],
            },
            { number: "13.4", title: "Foreign Keys" },
            {
                number: "13.5",
                title: "Stored Procedures",
                subsections: [
                    { number: "13.5.1", title: "Basic Example" },
                    { number: "13.5.2", title: "Local Variables" },
                    { number: "13.5.3", title: "Cursors and Control Structures" },
                ],
            },
            { number: "13.6", title: "Triggers" },
        ],
    },
    {
        number: "14",
        title: "Web Application Security Risks",
        sections: [
            {
                number: "14.1",
                title: "Identifying the Threats We Face",
                subsections: [
                    { number: "14.1.1", title: "Access to Sensitive Data" },
                    { number: "14.1.2", title: "Modification of Data" },
                    { number: "14.1.3", title: "Loss or Destruction of Data" },
                    { number: "14.1.4", title: "Denial of Service" },
                    { number: "14.1.5", title: "Malicious Code Injection" },
                    { number: "14.1.6", title: "Compromised Server" },
                    { number: "14.1.7", title: "Repudiation" },
                ],
            },
            {
                number: "14.2",
                title: "Understanding Who We’re Dealing With",
                subsections: [
                    { number: "14.2.1", title: "Attackers and Crackers" },
                    {
                        number: "14.2.2",
                        title: "Unwitting Users of Infected Machines",
                    },
                    { number: "14.2.3", title: "Disgruntled Employees" },
                    { number: "14.2.4", title: "Hardware Thieves" },
                    { number: "14.2.5", title: "Ourselves" },
                ],
            },
        ],
    },
    {
        number: "15",
        title: "Building a Secure Web Application",
        sections: [
            {
                number: "15.1",
                title: "Strategies for Dealing with Security",
                subsections: [
                    { number: "15.1.1", title: "Start with the Right Mindset" },
                    { number: "15.1.2", title: "Balancing Security and Usability" },
                    { number: "15.1.3", title: "Monitoring Security" },
                    { number: "15.1.4", title: "Our Basic Approach" },
                ],
            },
            {
                number: "15.2",
                title: "Securing Your Code",
                subsections: [
                    { number: "15.2.1", title: "Filtering User Input" },
                    { number: "15.2.2", title: "Escaping Output" },
                    { number: "15.2.3", title: "Code Organization" },
                    { number: "15.2.4", title: "What Goes in Your Code" },
                    { number: "15.2.5", title: "File System Considerations" },
                    { number: "15.2.6", title: "Code Stability and Bugs" },
                    { number: "15.2.7", title: "Executing Commands" },
                ],
            },
            {
                number: "15.3",
                title: "Securing Your Web Server and PHP",
                subsections: [
                    { number: "15.3.1", title: "Keep Software Up-to-Date" },
                    { number: "15.3.2", title: "Browse the php.ini File" },
                    { number: "15.3.3", title: "Web Server Configuration" },
                    {
                        number: "15.3.4",
                        title: "Shared Hosting of Web Applications",
                    },
                ],
            },
            {
                number: "15.4",
                title: "Database Server Security",
                subsections: [
                    {
                        number: "15.4.1",
                        title: "Users and the Permissions System",
                    },
                    { number: "15.4.2", title: "Sending Data to the Server" },
                    { number: "15.4.3", title: "Connecting to the Server" },
                    { number: "15.4.4", title: "Running the Server" },
                ],
            },
            {
                number: "15.5",
                title: "Protecting the Network",
                subsections: [
                    { number: "15.5.1", title: "Firewalls" },
                    { number: "15.5.2", title: "Use a DMZ" },
                    {
                        number: "15.5.3",
                        title: "Prepare for DoS and DDoS Attacks",
                    },
                ],
            },
            {
                number: "15.6",
                title: "Computer and Operating System Security",
                subsections: [
                    {
                        number: "15.6.1",
                        title: "Keep the Operating System Up to Date",
                    },
                    { number: "15.6.2", title: "Run Only What Is Necessary" },
                    {
                        number: "15.6.3",
                        title: "Physically Secure the Server",
                    },
                ],
            },
            { number: "15.7", title: "Disaster Planning" },
        ],
    },
    {
        number: "16",
        title: "Implementing Authentication Methods with PHP",
        sections: [
            { number: "16.1", title: "Identifying Visitors" },
            {
                number: "16.2",
                title: "Implementing Access Control",
                subsections: [
                    { number: "16.2.1", title: "Storing Passwords" },
                    { number: "16.2.2", title: "Securing Passwords" },
                    { number: "16.2.3", title: "Protecting Multiple Pages" },
                ],
            },
            { number: "16.3", title: "Using Basic Authentication" },
            { number: "16.4", title: "Using Basic Authentication in PHP" },
            {
                number: "16.5",
                title: "Using Basic Authentication with Apache’s .htaccess Files",
            },
            {
                number: "16.6",
                title: "Creating Your Own Custom Authentication",
            },
        ],
    },
    {
        number: "17",
        title: "Interacting with the File System and the Server",
        sections: [
            {
                number: "17.1",
                title: "Uploading Files",
                subsections: [
                    { number: "17.1.1", title: "HTML for File Upload" },
                    { number: "17.1.2", title: "Writing the PHP to Deal with the File" },
                    { number: "17.1.3", title: "Session Upload Progress" },
                    { number: "17.1.4", title: "Avoiding Common Upload Problems" },
                ],
            },
            {
                number: "17.2",
                title: "Using Directory Functions",
                subsections: [
                    { number: "17.2.1", title: "Reading from Directories" },
                    {
                        number: "17.2.2",
                        title: "Getting Information About the Current Directory",
                    },
                    {
                        number: "17.2.3",
                        title: "Creating and Deleting Directories",
                    },
                ],
            },
            {
                number: "17.3",
                title: "Interacting with the File System",
                subsections: [
                    { number: "17.3.1", title: "Getting File Information" },
                    { number: "17.3.2", title: "Changing File Properties" },
                    {
                        number: "17.3.3",
                        title: "Creating, Deleting, and Moving Files",
                    },
                ],
            },
            { number: "17.4", title: "Using Program Execution Functions" },
            {
                number: "17.5",
                title: "Interacting with the Environment: getenv() and putenv()",
            },
        ],
    },
    {
        number: "18",
        title: "Using Network and Protocol Functions",
        sections: [
            { number: "18.1", title: "Examining Available Protocols" },
            { number: "18.2", title: "Sending and Reading Email" },
            { number: "18.3", title: "Using Data from Other Websites" },
            { number: "18.4", title: "Using Network Lookup Functions" },
            {
                number: "18.5",
                title: "Backing Up or Mirroring a File",
                subsections: [
                    {
                        number: "18.5.1",
                        title: "Using FTP to Back Up or Mirror a File",
                    },
                    { number: "18.5.2", title: "Uploading Files" },
                    { number: "18.5.3", title: "Avoiding Timeouts" },
                    { number: "18.5.4", title: "Using Other FTP Functions" },
                ],
            },
        ],
    },
    {
        number: "19",
        title: "Managing the Date and Time",
        sections: [
            {
                number: "19.1",
                title: "Getting the Date and Time from PHP",
                subsections: [
                    { number: "19.1.1", title: "Understanding Timezones" },
                    { number: "19.1.2", title: "Using the date() Function" },
                    { number: "19.1.3", title: "Dealing with Unix Timestamps" },
                    { number: "19.1.4", title: "Using the getdate() Function" },
                    {
                        number: "19.1.5",
                        title: "Validating Dates with checkdate()",
                    },
                    { number: "19.1.6", title: "Formatting Timestamps" },
                ],
            },
            {
                number: "19.2",
                title: "Converting Between PHP and MySQL Date Formats",
            },
            { number: "19.3", title: "Calculating Dates in PHP" },
            { number: "19.4", title: "Calculating Dates in MySQL" },
            { number: "19.5", title: "Using Microseconds" },
            { number: "19.6", title: "Using the Calendar Functions" },
        ],
    },
    {
        number: "20",
        title: "Internationalization and Localization",
        sections: [
            { number: "20.1", title: "Localization Is More than Translation" },
            {
                number: "20.2",
                title: "Understanding Character Sets",
                subsections: [
                    {
                        number: "20.2.1",
                        title: "Security Implications of Character Sets",
                    },
                    {
                        number: "20.2.2",
                        title: "Using Multibyte String Functions in PHP",
                    },
                ],
            },
            {
                number: "20.3",
                title: "Creating a Basic Localizable Page Structure",
            },
            {
                number: "20.4",
                title: "Using gettext() in an Internationalized Application",
                subsections: [
                    {
                        number: "20.4.1",
                        title: "Configuring Your System to Use gettext()",
                    },
                    { number: "20.4.2", title: "Creating Translation Files" },
                    {
                        number: "20.4.3",
                        title: "Implementing Localized Content in PHP Using gettext()",
                    },
                ],
            },
        ],
    },
    {
        number: "21",
        title: "Generating Images",
        sections: [
            { number: "21.1", title: "Setting Up Image Support in PHP" },
            {
                number: "21.2",
                title: "Understanding Image Formats",
                subsections: [
                    { number: "21.2.1", title: "JPEG" },
                    { number: "21.2.2", title: "PNG" },
                    { number: "21.2.3", title: "GIF" },
                ],
            },
            {
                number: "21.3",
                title: "Creating Images",
                subsections: [
                    { number: "21.3.1", title: "Creating a Canvas Image" },
                    {
                        number: "21.3.2",
                        title: "Drawing or Printing Text on the Image",
                    },
                    {
                        number: "21.3.3",
                        title: "Outputting the Final Graphic",
                    },
                    { number: "21.3.4", title: "Cleaning Up" },
                ],
            },
            {
                number: "21.4",
                title: "Using Automatically Generated Images in Other Pages",
            },
            {
                number: "21.5",
                title: "Using Text and Fonts to Create Images",
                subsections: [
                    { number: "21.5.1", title: "Setting Up the Base Canvas" },
                    { number: "21.5.2", title: "Fitting the Text onto the Button" },
                    { number: "21.5.3", title: "Positioning the Text" },
                    { number: "21.5.4", title: "Writing the Text onto the Button" },
                    { number: "21.5.5", title: "Finishing Up" },
                ],
            },
            { number: "21.6", title: "Drawing Figures and Graphing Data" },
            { number: "21.7", title: "Using Other Image Functions" },
        ],
    },
    {
        number: "22",
        title: "Using Session Control in PHP",
        sections: [
            { number: "22.1", title: "What Is Session Control?" },
            {
                number: "22.2",
                title: "Understanding Basic Session Functionality",
                subsections: [
                    { number: "22.2.1", title: "What Is a Cookie?" },
                    { number: "22.2.2", title: "Setting Cookies from PHP" },
                    { number: "22.2.3", title: "Using Cookies with Sessions" },
                    { number: "22.2.4", title: "Storing the Session ID" },
                ],
            },
            {
                number: "22.3",
                title: "Implementing Simple Sessions",
                subsections: [
                    { number: "22.3.1", title: "Starting a Session" },
                    {
                        number: "22.3.2",
                        title: "Registering Session Variables",
                    },
                    { number: "22.3.3", title: "Using Session Variables" },
                    {
                        number: "22.3.4",
                        title: "Unsetting Variables and Destroying the Session",
                    },
                ],
            },
            { number: "22.4", title: "Creating a Simple Session Example" },
            { number: "22.5", title: "Configuring Session Control" },
            {
                number: "22.6",
                title: "Implementing Authentication with Session Control",
            },
        ],
    },
    {
        number: "23",
        title: "Integrating JavaScript and PHP",
        sections: [
            { number: "23.1", title: "Understanding AJAX" },
            { number: "23.2", title: "A Brief Introduction to jQuery" },
            { number: "23.3", title: "Using jQuery in Web Applications" },
            {
                number: "23.4",
                title: "Using jQuery and AJAX with PHP",
                subsections: [
                    {
                        number: "23.4.1",
                        title: "The AJAX-Enabled Chat Script/Server",
                    },
                    { number: "23.4.2", title: "The jQuery AJAX Methods" },
                    {
                        number: "23.4.3",
                        title: "The Chat Client/jQuery Application",
                    },
                ],
            },
        ],
    },
    {
        number: "24",
        title: "Other Useful Features",
        sections: [
            { number: "24.1", title: "Evaluating Strings: eval()" },
            { number: "24.2", title: "Terminating Execution: die() and exit()" },
            { number: "24.3", title: "Serializing Variables and Objects" },
            {
                number: "24.4",
                title: "Getting Information About the PHP Environment",
                subsections: [
                    { number: "24.4.1", title: "Finding Out What Extensions Are Loaded" },
                    { number: "24.4.2", title: "Identifying the Script Owner" },
                    {
                        number: "24.4.3",
                        title: "Finding Out When the Script Was Modified",
                    },
                ],
            },
            {
                number: "24.5",
                title: "Temporarily Altering the Runtime Environment",
            },
            { number: "24.6", title: "Highlighting Source Code" },
            { number: "24.7", title: "Using PHP on the Command Line" },
        ],
    },
    {
        number: "25",
        title: "Using PHP and MySQL for Large Projects",
        sections: [
            {
                number: "25.1",
                title: "Applying Software Engineering to Web Development",
            },
            {
                number: "25.2",
                title: "Planning and Running a Web Application Project",
            },
            { number: "25.3", title: "Reusing Code" },
            {
                number: "25.4",
                title: "Writing Maintainable Code",
                subsections: [
                    { number: "25.4.1", title: "Coding Standards" },
                    { number: "25.4.2", title: "Breaking Up Code" },
                    {
                        number: "25.4.3",
                        title: "Using a Standard Directory Structure",
                    },
                    {
                        number: "25.4.4",
                        title: "Documenting and Sharing In-House Functions",
                    },
                ],
            },
            { number: "25.5", title: "Implementing Version Control" },
            { number: "25.6", title: "Choosing a Development Environment" },
            { number: "25.7", title: "Documenting Your Projects" },
            { number: "25.8", title: "Prototyping" },
            { number: "25.9", title: "Separating Logic and Content" },
            {
                number: "25.10",
                title: "Optimizing Code",
                subsections: [
                    { number: "25.10.1", title: "Using Simple Optimizations" },
                ],
            },
            { number: "25.11", title: "Testing" },
        ],
    },
    {
        number: "26",
        title: "Debugging and Logging",
        sections: [
            {
                number: "26.1",
                title: "Programming Errors",
                subsections: [
                    { number: "26.1.1", title: "Syntax Errors" },
                    { number: "26.1.2", title: "Runtime Errors" },
                    { number: "26.1.3", title: "Logic Errors" },
                ],
            },
            { number: "26.2", title: "Variable Debugging Aid" },
            { number: "26.3", title: "Error Reporting Levels" },
            { number: "26.4", title: "Altering the Error Reporting Settings" },
            { number: "26.5", title: "Triggering Your Own Errors" },
            { number: "26.6", title: "Logging Errors Gracefully" },
            { number: "26.7", title: "Logging Errors to a Log File" },
        ],
    },
    {
        number: "27",
        title: "Building User Authentication and Personalization",
        sections: [
            {
                number: "27.1",
                title: "Solution Components",
                subsections: [
                    {
                        number: "27.1.1",
                        title: "User Identification and Personalization",
                    },
                    { number: "27.1.2", title: "Storing Bookmarks" },
                    { number: "27.1.3", title: "Recommending Bookmarks" },
                ],
            },
            { number: "27.2", title: "Solution Overview" },
            { number: "27.3", title: "Implementing the Database" },
            { number: "27.4", title: "Implementing the Basic Site" },
            {
                number: "27.5",
                title: "Implementing User Authentication",
                subsections: [
                    { number: "27.5.1", title: "Registering Users" },
                    { number: "27.5.2", title: "Logging In" },
                ],
            },
        ],
    },
    {
        number: "28",
        title: "Building a Web-Based Email Service with Laravel Part I",
        sections: [],
    },
    {
        number: "29",
        title: "Building a Web-Based Email Service with Laravel Part II",
        sections: [],
    },
    {
        number: "30",
        title: "Social Media Integration Sharing and Authentication",
        sections: [],
    },
    {
        number: "31",
        title: "Building a Shopping Cart",
        sections: [],
    },
];
