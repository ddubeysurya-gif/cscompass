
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

type ChapterSource = readonly [
  number: string,
  title: string,
  entries: readonly string[],
];

const orientationEntries = [
  "Introduction to Java Programming and Its Applications",
  "Evolution of Java and Its Platform Architecture",
  "Java Development Environment and Tools",
  "Java Program Development Lifecycle",
  "Subject Syllabus, Learning Outcomes and Chapter Structure",
];

const chapterSource: ChapterSource[] = [
  [
    "1",
    "Introduction to Java and Its Features",
    [
      "Evolution, history and design goals of Java",
      "Features: simplicity, object orientation, portability and robustness",
      "Java applications and programming domains",
      "Java platform editions and ecosystem",
      "Comparison of Java with C++ and other languages",
      "Java API documentation and standard libraries",
      "Last-Minute Revision — Introduction to Java and Its Features",
    ],
  ],
  [
    "2",
    "Java Architecture, JVM, JRE and JDK",
    [
      "Java platform architecture and components",
      "Source code, bytecode and platform independence",
      "JVM architecture and execution",
      "Class loading, bytecode verification and execution",
      "Runtime memory areas and garbage collection overview",
      "JDK, runtime environment and development tools",
      "Java versions, releases and compatibility",
      "Last-Minute Revision — Java Architecture, JVM, JRE and JDK",
    ],
  ],
  [
    "3",
    "Java Program Structure, Compilation and Execution",
    [
      "Java source-file structure and class declaration",
      "main() method and program entry point",
      "Packages, import statements and classpath basics",
      "Compilation with javac and execution with java",
      "Command-line and IDE-based development",
      "API documentation, compiler and runtime errors",
      "Basic debugging and program tracing",
      "Last-Minute Revision — Java Program Structure, Compilation and Execution",
    ],
  ],
  [
    "4",
    "Naming Conventions, Data Types, Variables and Operators",
    [
      "Identifiers, naming conventions, keywords and literals",
      "Primitive data types and reference types",
      "Variables, constants, declaration, initialisation and scope",
      "Type conversion, promotion and casting",
      "Arithmetic, unary, relational and logical operators",
      "Bitwise, assignment, conditional and instanceof operators",
      "Operator precedence and expression evaluation",
      "Last-Minute Revision — Naming Conventions, Data Types, Variables and Operators",
    ],
  ],
  [
    "5",
    "Decision-Making and Control Statements",
    [
      "if, if-else and nested conditional statements",
      "switch statement and selection forms",
      "while, do-while and for loops",
      "Enhanced for loop",
      "Nested loops and control-flow tracing",
      "break, continue and return statements",
      "Selection and iteration problem solving",
      "Last-Minute Revision — Decision-Making and Control Statements",
    ],
  ],
  [
    "6",
    "Input, Output and Formatting",
    [
      "Standard input/output using System.in and System.out",
      "Keyboard input with Scanner",
      "Reading character, string and numeric input",
      "Formatted output using printf()",
      "String.format() and format specifiers",
      "Input validation and common input-handling issues",
      "Last-Minute Revision — Input, Output and Formatting",
    ],
  ],
  [
    "7",
    "Arrays and Multidimensional Arrays",
    [
      "Array declaration, creation, initialisation and indexing",
      "One-dimensional arrays and traversal",
      "Multidimensional arrays and matrix representation",
      "Jagged arrays and array-of-arrays structure",
      "Array length and bounds",
      "Arrays as method arguments and return values",
      "Command-line arguments",
      "Searching, sorting and array-based problem solving",
      "Last-Minute Revision — Arrays and Multidimensional Arrays",
    ],
  ],
  [
    "8",
    "Strings, StringBuffer and StringBuilder",
    [
      "String creation and String class fundamentals",
      "String immutability and string pool overview",
      "String comparison and common String methods",
      "String concatenation, extraction and searching",
      "StringBuffer creation and mutable string operations",
      "StringBuilder and its methods",
      "Choosing between String, StringBuffer and StringBuilder",
      "Last-Minute Revision — Strings, StringBuffer and StringBuilder",
    ],
  ],
  [
    "9",
    "Methods, Parameters and Return Values",
    [
      "Method declaration, signature, body and invocation",
      "Parameters, arguments and return types",
      "Passing primitive values and object references to methods",
      "Passing arrays and objects to methods",
      "Static methods and instance methods",
      "Method overloading and resolution",
      "Factory methods and method design",
      "Variable-length arguments",
      "Last-Minute Revision — Methods, Parameters and Return Values",
    ],
  ],
  [
    "10",
    "Recursion, Static Methods and Variable Arguments",
    [
      "Recursion concepts and method call stack",
      "Base case and recursive case",
      "Tracing recursive execution",
      "Recursive problem solving and examples",
      "Static variables, methods and initialisation blocks",
      "this keyword and current-object reference",
      "Scope and lifetime of local and instance variables",
      "Last-Minute Revision — Recursion, Static Methods and Variable Arguments",
    ],
  ],
  [
    "11",
    "Object-Oriented Programming Principles",
    [
      "Limitations of procedure-oriented programming",
      "OOP concepts and terminology",
      "Classes and objects",
      "Encapsulation and data hiding",
      "Abstraction and modularity",
      "Inheritance and polymorphism",
      "Advantages and applications of OOP",
      "Last-Minute Revision — Object-Oriented Programming Principles",
    ],
  ],
  [
    "12",
    "Classes, Objects, Constructors and Access Specifiers",
    [
      "Class declaration and object creation",
      "Instance variables and object state",
      "Methods and object behaviour",
      "Access control: public, private and protected",
      "Constructors and constructor overloading",
      "Initialising instance variables",
      "this reference and constructor use",
      "Object lifecycle and garbage collection overview",
      "Last-Minute Revision — Classes, Objects, Constructors and Access Specifiers",
    ],
  ],
  [
    "13",
    "Object Relationships, References and Inner Classes",
    [
      "Object references and reference assignment",
      "Objects as fields and relationships between objects",
      "Association, aggregation and composition concepts",
      "Inner and nested classes",
      "Anonymous inner classes",
      "Object collaboration and reference-based design",
      "Object class fundamentals and common methods",
      "Last-Minute Revision — Object Relationships, References and Inner Classes",
    ],
  ],
  [
    "14",
    "Inheritance and the super Keyword",
    [
      "Inheritance fundamentals and reuse",
      "Extending classes and derived-class structure",
      "Forms of inheritance supported by Java",
      "super keyword and superclass constructors",
      "Constructor chaining and execution order",
      "Protected access and inheritance visibility",
      "Method inheritance and overriding introduction",
      "final classes and methods",
      "Last-Minute Revision — Inheritance and the super Keyword",
    ],
  ],
  [
    "15",
    "Polymorphism, Method Overriding and Dynamic Binding",
    [
      "Polymorphism and its purpose",
      "Compile-time and runtime polymorphism",
      "Method overloading and method overriding",
      "Dynamic method dispatch",
      "Polymorphism with references and variables",
      "Static, private and final methods in relation to overriding",
      "Upcasting and runtime behaviour",
      "Last-Minute Revision — Polymorphism, Method Overriding and Dynamic Binding",
    ],
  ],
  [
    "16",
    "Type Casting, Abstract Classes and Interfaces",
    [
      "Primitive type casting and conversion",
      "Reference type casting: upcasting and downcasting",
      "Generalisation and specialisation",
      "Abstract methods and abstract classes",
      "Interface declaration and implementation",
      "Multiple inheritance of type through interfaces",
      "Callbacks using interfaces",
      "Abstract classes versus interfaces",
      "Modern interface features verified through current Java documentation",
      "Last-Minute Revision — Type Casting, Abstract Classes and Interfaces",
    ],
  ],
  [
    "17",
    "Packages, Access Control and JAR Files",
    [
      "Purpose and structure of Java packages",
      "Built-in and user-defined packages",
      "Package declarations and import statements",
      "Access control across classes and packages",
      "Subpackages and package organisation",
      "JAR files and packaging Java applications",
      "Generating and using API documentation",
      "Last-Minute Revision — Packages, Access Control and JAR Files",
    ],
  ],
  [
    "18",
    "Exception Handling and User-Defined Exceptions",
    [
      "Errors, exceptions and exceptional conditions",
      "Exception hierarchy and exception categories",
      "try, catch and finally blocks",
      "Multiple catch handlers and catch ordering",
      "throw and throws clauses",
      "Checked and unchecked exceptions",
      "User-defined exception classes",
      "Rethrowing and exception propagation",
      "Resource handling and try-with-resources",
      "Last-Minute Revision — Exception Handling and User-Defined Exceptions",
    ],
  ],
  [
    "19",
    "Wrapper Classes, Enumerations and Annotations",
    [
      "Wrapper classes and primitive wrapping",
      "Number and Character wrapper classes",
      "Boxing and unboxing",
      "Utility methods and parsing conversions",
      "Enumerations and enum methods",
      "Annotations and built-in annotations",
      "Creating custom annotations",
      "Reflection and annotation processing overview",
      "Last-Minute Revision — Wrapper Classes, Enumerations and Annotations",
    ],
  ],
  [
    "20",
    "Generic Classes, Methods and Interfaces",
    [
      "Need for generics and type safety",
      "Generic classes and type parameters",
      "Generic methods and generic interfaces",
      "Multiple type parameters",
      "Bounded type parameters",
      "Wildcards and generic type relationships",
      "Type inference and type erasure overview",
      "Generic programming examples",
      "Last-Minute Revision — Generic Classes, Methods and Interfaces",
    ],
  ],
  [
    "21",
    "Java Collections Framework",
    [
      "Collections framework architecture and interfaces",
      "Collection, List, Set, Queue and Map interfaces",
      "List implementations: ArrayList, LinkedList and Vector",
      "Set implementations: HashSet and LinkedHashSet",
      "Queue and Deque concepts and implementations",
      "Map implementations: HashMap and Hashtable",
      "Collection operations and traversal",
      "Choosing appropriate collection types",
      "Last-Minute Revision — Java Collections Framework",
    ],
  ],
  [
    "22",
    "Iterators, Comparators and Collection Algorithms",
    [
      "Iterator and ListIterator interfaces",
      "Enumeration and legacy traversal",
      "Enhanced for loop and collection traversal",
      "Sorting collections and arrays",
      "Comparable and Comparator",
      "Arrays and Collections utility classes",
      "Predicates and functional-style collection operations",
      "Legacy utility classes and modern alternatives",
      "Last-Minute Revision — Iterators, Comparators and Collection Algorithms",
    ],
  ],
  [
    "23",
    "Java I/O, Streams, Files and Serialization",
    [
      "Java I/O stream concepts and class hierarchy",
      "Byte streams: InputStream and OutputStream",
      "Character streams: Reader and Writer",
      "Buffered input and output",
      "File and Path APIs",
      "Reading, writing, copying and processing files",
      "Object serialization and deserialization",
      "Compression and archive stream overview",
      "Modern file operations and resource management",
      "Last-Minute Revision — Java I/O, Streams, Files and Serialization",
    ],
  ],
  [
    "24",
    "Networking and Socket Programming",
    [
      "Network programming fundamentals and TCP/IP overview",
      "IP addresses, ports, URLs and URL connections",
      "TCP sockets and server sockets",
      "Client-server communication",
      "UDP and datagram communication",
      "Reading from and writing to network connections",
      "Network exception handling and resource cleanup",
      "Basic network application design",
      "Last-Minute Revision — Networking and Socket Programming",
    ],
  ],
  [
    "25",
    "Multithreading, Synchronisation and Concurrency",
    [
      "Processes, threads and multitasking",
      "Thread lifecycle and states",
      "Creating threads using Thread and Runnable",
      "Thread scheduling, priorities and daemon threads",
      "Shared data and race conditions",
      "Synchronisation and thread safety",
      "Inter-thread communication and deadlocks",
      "Executor services and thread pools",
      "Modern concurrency utilities and best practices",
      "Last-Minute Revision — Multithreading, Synchronisation and Concurrency",
    ],
  ],
  [
    "26",
    "GUI Programming, JDBC and Modern Java Programming",
    [
      "AWT components, containers and event delegation model",
      "Swing architecture, components and event handling",
      "Layout managers and GUI application structure",
      "Applet technology as historical Java material; lifecycle and limitations",
      "JDBC architecture, drivers and database connectivity",
      "Connections, Statement, PreparedStatement and ResultSet",
      "Transactions, metadata and database resource management",
      "Lambda expressions and functional interfaces",
      "Method references, default methods and predicates",
      "Java Streams API: creation, intermediate and terminal operations",
      "Modern Java language and library features by release",
      "Date and time API: java.time and distinction from legacy Joda-Time",
      "Testing, debugging, packaging and practical Java application projects",
      "Last-Minute Revision — GUI Programming, JDBC and Modern Java Programming",
    ],
  ],
];

export const javaProgrammingChapters: KnowledgeChapter[] = [
  {
    number: "0",
    title: "An Outline of Our Study",
    sections: orientationEntries.map((title, index) => ({
      number: `0.${index + 1}`,
      title,
    })),
  },
  ...chapterSource.map(([number, title, entries]) => {
    let topicNumber = 0;

    return {
      number,
      title,
      sections: entries.map((entry) => {
        const isRevision = entry.startsWith("Last-Minute Revision —");

        if (isRevision) {
          return {
            number: `${number}.LMR`,
            title: entry,
          };
        }

        topicNumber += 1;

        return {
          number: `${number}.${topicNumber}`,
          title: entry,
        };
      }),
    };
  }),
];
