// Generated from the approved-for-implementation OOP workbook supplied on 10 Dec 2026.
// Source of truth: OOP_Detailed_Master_Index_Combined_Reference_Draft_v1_CORRECTED.xlsx
// Preserves workbook chapter order, section IDs, and exact section titles.
// Source-register metadata remains in the workbook; this file supplies website navigation data.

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

export const objectOrientedProgrammingChapters: KnowledgeChapter[] = [
  {
    number: "00",
    title: "An Outline of Our Study",
    sections: [
      {
        number: "SE00-G01",
        title: "How to use this subject index and study sequence",
      },
    ],
  },
  {
    number: "01",
    title: "Object-Oriented Programming Paradigm",
    sections: [
      {
        number: "SE01-T01",
        title: "Object-Oriented Paradigm",
      },
      {
        number: "SE01-T02",
        title: "Why New Programming Paradigms?",
      },
      {
        number: "SE01-T03",
        title: "Evolution of Programming Paradigms",
      },
      {
        number: "SE01-T04",
        title: "Structured Versus Object-Oriented Development",
      },
      {
        number: "SE01-T05",
        title: "Elements of Object-Oriented Programming",
      },
      {
        number: "SE01-T06",
        title: "Objects",
      },
      {
        number: "SE01-T07",
        title: "Encapsulation and Data Abstraction",
      },
      {
        number: "SE01-T08",
        title: "Inheritance",
      },
      {
        number: "SE01-T09",
        title: "Delegation - Object Composition",
      },
      {
        number: "SE01-T10",
        title: "Polymorphism",
      },
      {
        number: "SE01-T11",
        title: "Message Communication",
      },
      {
        number: "SE01-T12",
        title: "Popular OOP Languages",
      },
      {
        number: "SE01-T13",
        title: "Merits and Demerits of OO Methodology",
      },
      {
        number: "SE01-T14",
        title: "OO Learning Curve",
      },
      {
        number: "SE01-T15",
        title: "Software Reuse",
      },
      {
        number: "SE01-T16",
        title: "Objects Hold the Key",
      },
      {
        number: "SE01-T17",
        title: "Principles of Object-Oriented Programming",
      },
      {
        number: "SE01-T18",
        title: "Software Crisis",
      },
      {
        number: "SE01-T19",
        title: "Software Evolution",
      },
      {
        number: "SE01-T20",
        title: "A Look at Procedure-Oriented Programming",
      },
      {
        number: "SE01-T21",
        title: "Object-Oriented Programming Paradigm",
      },
      {
        number: "SE01-T22",
        title: "Basic Concepts of Object-Oriented Programming",
      },
      {
        number: "SE01-T23",
        title: "Benefits of OOP",
      },
      {
        number: "SE01-T24",
        title: "Object-Oriented Languages",
      },
      {
        number: "SE01-T25",
        title: "Applications of OOP",
      },
      {
        number: "SE01-REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    number: "02",
    title: "Programming Foundations for OOP",
    sections: [
      {
        number: "SE02-T01",
        title: "Moving from C to C++",
      },
      {
        number: "SE02-T02",
        title: "C++ foundations (chapter title not visible in supplied TOC pages)",
      },
      {
        number: "SE02-T03",
        title: "C++ foundations (chapter title not visible in supplied TOC pages)",
      },
      {
        number: "SE02-T04",
        title: "Control structures / chapter title not fully visible",
      },
      {
        number: "SE02-T05",
        title: "Structures and Unions",
      },
      {
        number: "SE02-T06",
        title: "Introduction",
      },
      {
        number: "SE02-T07",
        title: "Hello World",
      },
      {
        number: "SE02-T08",
        title: "Streams Based I/O",
      },
      {
        number: "SE02-T09",
        title: "Single Line Comment",
      },
      {
        number: "SE02-T10",
        title: "Literals—Constant Qualifiers",
      },
      {
        number: "SE02-T11",
        title: "Scope Resolution Operator ::",
      },
      {
        number: "SE02-T12",
        title: "Variable Definition at the Point of Use",
      },
      {
        number: "SE02-T13",
        title: "Variable Aliases—Reference Variables",
      },
      {
        number: "SE02-T14",
        title: "Parameters Passing by Reference",
      },
      {
        number: "SE02-T15",
        title: "Inline Functions",
      },
      {
        number: "SE02-T16",
        title: "Function Overloading",
      },
      {
        number: "SE02-T17",
        title: "Keyword typedef",
      },
      {
        number: "SE02-T18",
        title: "Functions as a Part of a Struct",
      },
      {
        number: "SE02-T19",
        title: "Type Conversion",
      },
      {
        number: "SE02-T20",
        title: "Function Templates",
      },
      {
        number: "SE02-T21",
        title: "Runtime Memory Management",
      },
      {
        number: "SE02-T22",
        title: "Introduction",
      },
      {
        number: "SE02-T23",
        title: "Structure Declaration",
      },
      {
        number: "SE02-T24",
        title: "Structure Definition",
      },
      {
        number: "SE02-T25",
        title: "Accessing Structure Members",
      },
      {
        number: "SE02-T26",
        title: "Structure Initialization",
      },
      {
        number: "SE02-T27",
        title: "Nesting of Structures",
      },
      {
        number: "SE02-T28",
        title: "Array of Structures",
      },
      {
        number: "SE02-T29",
        title: "Structures and Functions",
      },
      {
        number: "SE02-T30",
        title: "Data Type Enhancement Using typedef",
      },
      {
        number: "SE02-T31",
        title: "Structures and Encapsulation",
      },
      {
        number: "SE02-T32",
        title: "Unions",
      },
      {
        number: "SE02-T33",
        title: "Differences between Structures and Unions",
      },
      {
        number: "SE02-T34",
        title: "Bit-fields in Structures",
      },
      {
        number: "SE02-T35",
        title: "Beginning with C++",
      },
      {
        number: "SE02-T36",
        title: "What is C++?",
      },
      {
        number: "SE02-T37",
        title: "Applications of C++",
      },
      {
        number: "SE02-T38",
        title: "A Simple C++ Program",
      },
      {
        number: "SE02-T39",
        title: "More C++ Statements",
      },
      {
        number: "SE02-T40",
        title: "An Example with Class",
      },
      {
        number: "SE02-T41",
        title: "Structure of C++ Program",
      },
      {
        number: "SE02-T42",
        title: "Creating the Source File",
      },
      {
        number: "SE02-T43",
        title: "Compiling and Linking",
      },
      {
        number: "SE02-T44",
        title: "Tokens, Expressions and Control Structures",
      },
      {
        number: "SE02-T45",
        title: "Introduction",
      },
      {
        number: "SE02-T46",
        title: "Tokens",
      },
      {
        number: "SE02-T47",
        title: "Keywords",
      },
      {
        number: "SE02-T48",
        title: "Identifiers and Constants",
      },
      {
        number: "SE02-T49",
        title: "Basic Data Types",
      },
      {
        number: "SE02-T50",
        title: "User-Defined Data Types",
      },
      {
        number: "SE02-T51",
        title: "Storage Classes",
      },
      {
        number: "SE02-T52",
        title: "Derived Data Types",
      },
      {
        number: "SE02-T53",
        title: "Symbolic Constants",
      },
      {
        number: "SE02-T54",
        title: "Type Compatibility",
      },
      {
        number: "SE02-T55",
        title: "Declaration of Variables",
      },
      {
        number: "SE02-T56",
        title: "Dynamic Initialization of Variables",
      },
      {
        number: "SE02-T57",
        title: "Reference Variables",
      },
      {
        number: "SE02-T58",
        title: "Operators in C++",
      },
      {
        number: "SE02-T59",
        title: "Scope Resolution Operator",
      },
      {
        number: "SE02-T60",
        title: "Member Dereferencing Operators",
      },
      {
        number: "SE02-T61",
        title: "Memory Management Operators",
      },
      {
        number: "SE02-T62",
        title: "Manipulators",
      },
      {
        number: "SE02-T63",
        title: "Type Cast Operator",
      },
      {
        number: "SE02-T64",
        title: "Expressions and Their Types",
      },
      {
        number: "SE02-T65",
        title: "Special Assignment Expressions",
      },
      {
        number: "SE02-T66",
        title: "Implicit Conversions",
      },
      {
        number: "SE02-T67",
        title: "Operator Overloading",
      },
      {
        number: "SE02-T68",
        title: "Operator Precedence",
      },
      {
        number: "SE02-T69",
        title: "Control Structures",
      },
      {
        number: "SE02-T70",
        title: "Breaking the Surface: dive in: a quick dip",
      },
      {
        number: "SE02-T71",
        title: "Know Your Variables: primitives and references",
      },
      {
        number: "SE02-T72",
        title: "Extra-Strength Methods: writing a program",
      },
      {
        number: "SE02-T73",
        title: "Numbers Matter: numbers and statics",
      },
      {
        number: "SE02-T74",
        title: "The top ten-ish topics that didn’t make it into the rest of the book",
      },
      {
        number: "SE02-REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    number: "03",
    title: "Functions and Modular Programming",
    sections: [
      {
        number: "SE03-T01",
        title: "Moving from C to C++",
      },
      {
        number: "SE03-T02",
        title: "Modular Programming with Functions",
      },
      {
        number: "SE03-T03",
        title: "Introduction",
      },
      {
        number: "SE03-T04",
        title: "Hello World",
      },
      {
        number: "SE03-T05",
        title: "Streams Based I/O",
      },
      {
        number: "SE03-T06",
        title: "Single Line Comment",
      },
      {
        number: "SE03-T07",
        title: "Literals—Constant Qualifiers",
      },
      {
        number: "SE03-T08",
        title: "Scope Resolution Operator ::",
      },
      {
        number: "SE03-T09",
        title: "Variable Definition at the Point of Use",
      },
      {
        number: "SE03-T10",
        title: "Variable Aliases—Reference Variables",
      },
      {
        number: "SE03-T11",
        title: "Parameters Passing by Reference",
      },
      {
        number: "SE03-T12",
        title: "Inline Functions",
      },
      {
        number: "SE03-T13",
        title: "Function Overloading",
      },
      {
        number: "SE03-T14",
        title: "Keyword typedef",
      },
      {
        number: "SE03-T15",
        title: "Functions as a Part of a Struct",
      },
      {
        number: "SE03-T16",
        title: "Type Conversion",
      },
      {
        number: "SE03-T17",
        title: "Function Templates",
      },
      {
        number: "SE03-T18",
        title: "Runtime Memory Management",
      },
      {
        number: "SE03-T19",
        title: "Introduction",
      },
      {
        number: "SE03-T20",
        title: "Function Components",
      },
      {
        number: "SE03-T21",
        title: "Passing Data to Functions",
      },
      {
        number: "SE03-T22",
        title: "Function Return Data Type",
      },
      {
        number: "SE03-T23",
        title: "Library Functions",
      },
      {
        number: "SE03-T24",
        title: "Parameter Passing",
      },
      {
        number: "SE03-T25",
        title: "Return by Reference",
      },
      {
        number: "SE03-T26",
        title: "Default Arguments",
      },
      {
        number: "SE03-T27",
        title: "Inline Functions",
      },
      {
        number: "SE03-T28",
        title: "Function Overloading",
      },
      {
        number: "SE03-T29",
        title: "Function Templates",
      },
      {
        number: "SE03-T30",
        title: "Arrays and Functions",
      },
      {
        number: "SE03-T31",
        title: "C++ Stack",
      },
      {
        number: "SE03-T32",
        title: "Scope and Extent of Variables",
      },
      {
        number: "SE03-T33",
        title: "Storage Classes",
      },
      {
        number: "SE03-T34",
        title: "Functions with Variable Number of Arguments",
      },
      {
        number: "SE03-T35",
        title: "Recursive Functions",
      },
      {
        number: "SE03-T36",
        title: "Complete Syntax of main()",
      },
      {
        number: "SE03-T37",
        title: "Functions in C++",
      },
      {
        number: "SE03-T38",
        title: "Introduction",
      },
      {
        number: "SE03-T39",
        title: "The Main Function",
      },
      {
        number: "SE03-T40",
        title: "Function Prototyping",
      },
      {
        number: "SE03-T41",
        title: "Call by Reference",
      },
      {
        number: "SE03-T42",
        title: "Return by Reference",
      },
      {
        number: "SE03-T43",
        title: "Inline Functions",
      },
      {
        number: "SE03-T44",
        title: "Default Arguments",
      },
      {
        number: "SE03-T45",
        title: "const Arguments",
      },
      {
        number: "SE03-T46",
        title: "Recursion",
      },
      {
        number: "SE03-T47",
        title: "Function Overloading",
      },
      {
        number: "SE03-T48",
        title: "Friend and Virtual Functions",
      },
      {
        number: "SE03-T49",
        title: "Math Library Functions",
      },
      {
        number: "SE03-T50",
        title: "Breaking the Surface: dive in: a quick dip",
      },
      {
        number: "SE03-T51",
        title: "Extra-Strength Methods: writing a program",
      },
      {
        number: "SE03-REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    number: "04",
    title: "Classes and Objects",
    sections: [
      {
        number: "SE04-T01",
        title: "C++ foundations (chapter title not visible in supplied TOC pages)",
      },
      {
        number: "SE04-T02",
        title: "Structures and Unions",
      },
      {
        number: "SE04-T03",
        title: "Classes and Objects",
      },
      {
        number: "SE04-T04",
        title: "Introduction",
      },
      {
        number: "SE04-T05",
        title: "Structure Declaration",
      },
      {
        number: "SE04-T06",
        title: "Structure Definition",
      },
      {
        number: "SE04-T07",
        title: "Accessing Structure Members",
      },
      {
        number: "SE04-T08",
        title: "Structure Initialization",
      },
      {
        number: "SE04-T09",
        title: "Nesting of Structures",
      },
      {
        number: "SE04-T10",
        title: "Array of Structures",
      },
      {
        number: "SE04-T11",
        title: "Structures and Functions",
      },
      {
        number: "SE04-T12",
        title: "Data Type Enhancement Using typedef",
      },
      {
        number: "SE04-T13",
        title: "Structures and Encapsulation",
      },
      {
        number: "SE04-T14",
        title: "Unions",
      },
      {
        number: "SE04-T15",
        title: "Differences between Structures and Unions",
      },
      {
        number: "SE04-T16",
        title: "Bit-fields in Structures",
      },
      {
        number: "SE04-T17",
        title: "Introduction",
      },
      {
        number: "SE04-T18",
        title: "Class Specification",
      },
      {
        number: "SE04-T19",
        title: "Class Objects",
      },
      {
        number: "SE04-T20",
        title: "Accessing Class Members",
      },
      {
        number: "SE04-T21",
        title: "Defining Member Functions",
      },
      {
        number: "SE04-T22",
        title: "Outside Member Functions as Inline",
      },
      {
        number: "SE04-T23",
        title: "Accessing Member Functions within the Class",
      },
      {
        number: "SE04-T24",
        title: "Data Hiding",
      },
      {
        number: "SE04-T25",
        title: "Access Boundary of Objects Revisited",
      },
      {
        number: "SE04-T26",
        title: "Empty Classes",
      },
      {
        number: "SE04-T27",
        title: "Pointers within a Class",
      },
      {
        number: "SE04-T28",
        title: "Passing Objects as Arguments",
      },
      {
        number: "SE04-T29",
        title: "Returning Objects from Functions",
      },
      {
        number: "SE04-T30",
        title: "Friend Functions and Friend Classes",
      },
      {
        number: "SE04-T31",
        title: "Constant Parameters and Member Functions",
      },
      {
        number: "SE04-T32",
        title: "Structures and Classes",
      },
      {
        number: "SE04-T33",
        title: "Static Data and Member Functions",
      },
      {
        number: "SE04-T34",
        title: "Class, Objects and Memory Resource",
      },
      {
        number: "SE04-T35",
        title: "Class Design Steps",
      },
      {
        number: "SE04-T36",
        title: "Classes and Objects",
      },
      {
        number: "SE04-T37",
        title: "Introduction",
      },
      {
        number: "SE04-T38",
        title: "C Structures Revisited",
      },
      {
        number: "SE04-T39",
        title: "Specifying a Class",
      },
      {
        number: "SE04-T40",
        title: "Defining Member Functions",
      },
      {
        number: "SE04-T41",
        title: "A C++ Program with Class",
      },
      {
        number: "SE04-T42",
        title: "Making an Outside Function Inline",
      },
      {
        number: "SE04-T43",
        title: "Nesting of Member Functions",
      },
      {
        number: "SE04-T44",
        title: "Private Member Functions",
      },
      {
        number: "SE04-T45",
        title: "Arrays within a Class",
      },
      {
        number: "SE04-T46",
        title: "Memory Allocation for Objects",
      },
      {
        number: "SE04-T47",
        title: "Static Data Members",
      },
      {
        number: "SE04-T48",
        title: "Static Member Functions",
      },
      {
        number: "SE04-T49",
        title: "Arrays of Objects",
      },
      {
        number: "SE04-T50",
        title: "Objects as Function Arguments",
      },
      {
        number: "SE04-T51",
        title: "Friendly Functions",
      },
      {
        number: "SE04-T52",
        title: "Returning Objects",
      },
      {
        number: "SE04-T53",
        title: "const Member Functions",
      },
      {
        number: "SE04-T54",
        title: "Pointers to Members",
      },
      {
        number: "SE04-T55",
        title: "Local Classes",
      },
      {
        number: "SE04-T56",
        title: "A Trip to Objectville: classes and objects",
      },
      {
        number: "SE04-T57",
        title: "How Objects Behave: methods use instance variables",
      },
      {
        number: "SE04-T58",
        title: "Numbers Matter: numbers and statics",
      },
      {
        number: "SE04-T59",
        title: "The top ten-ish topics that didn’t make it into the rest of the book",
      },
      {
        number: "SE04-REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    number: "05",
    title: "Object Initialization and Lifecycle Management",
    sections: [
      {
        number: "SE05-T01",
        title: "Object Initialization and Cleanup",
      },
      {
        number: "SE05-T02",
        title: "Class Revisited",
      },
      {
        number: "SE05-T03",
        title: "Constructors",
      },
      {
        number: "SE05-T04",
        title: "Parameterized Constructors",
      },
      {
        number: "SE05-T05",
        title: "Destructor",
      },
      {
        number: "SE05-T06",
        title: "Constructor Overloading",
      },
      {
        number: "SE05-T07",
        title: "Order of Construction and Destruction",
      },
      {
        number: "SE05-T08",
        title: "Constructors with Default Arguments",
      },
      {
        number: "SE05-T09",
        title: "Nameless Objects",
      },
      {
        number: "SE05-T10",
        title: "Dynamic Initialization through Constructors",
      },
      {
        number: "SE05-T11",
        title: "Constructors with Dynamic Operations",
      },
      {
        number: "SE05-T12",
        title: "Copy Constructor",
      },
      {
        number: "SE05-T13",
        title: "Constructors for Two-dimensional Arrays",
      },
      {
        number: "SE05-T14",
        title: "Constant Objects and Constructor",
      },
      {
        number: "SE05-T15",
        title: "Static Data Members with Constructors and Destructors",
      },
      {
        number: "SE05-T16",
        title: "Nested Classes",
      },
      {
        number: "SE05-T17",
        title: "Constructors and Destructors",
      },
      {
        number: "SE05-T18",
        title: "Introduction",
      },
      {
        number: "SE05-T19",
        title: "Constructors",
      },
      {
        number: "SE05-T20",
        title: "Parameterized Constructors",
      },
      {
        number: "SE05-T21",
        title: "Multiple Constructors in a Class",
      },
      {
        number: "SE05-T22",
        title: "Constructors with Default Arguments",
      },
      {
        number: "SE05-T23",
        title: "Dynamic Initialization of Objects",
      },
      {
        number: "SE05-T24",
        title: "Copy Constructor",
      },
      {
        number: "SE05-T25",
        title: "Dynamic Constructors",
      },
      {
        number: "SE05-T26",
        title: "Constructing Two-Dimensional Arrays",
      },
      {
        number: "SE05-T27",
        title: "const Objects",
      },
      {
        number: "SE05-T28",
        title: "Destructors",
      },
      {
        number: "SE05-T29",
        title: "Life and Death of an Object: constructors and garbage collection",
      },
      {
        number: "SE05-T30",
        title: "Saving Objects (and Text): serialization and file I/O",
      },
      {
        number: "SE05-REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    number: "06",
    title: "Object Relationships and Memory Management",
    sections: [
      {
        number: "SE06-T01",
        title: "Pointers and Runtime Binding",
      },
      {
        number: "SE06-T02",
        title: "Dynamic Objects",
      },
      {
        number: "SE06-T03",
        title: "Introduction",
      },
      {
        number: "SE06-T04",
        title: "Pointers and their Binding",
      },
      {
        number: "SE06-T05",
        title: "Address Operator &",
      },
      {
        number: "SE06-T06",
        title: "Pointer Variables",
      },
      {
        number: "SE06-T07",
        title: "Void Pointers",
      },
      {
        number: "SE06-T08",
        title: "Pointer Arithmetic",
      },
      {
        number: "SE06-T09",
        title: "Runtime Memory Management",
      },
      {
        number: "SE06-T10",
        title: "Pointers to Pointers",
      },
      {
        number: "SE06-T11",
        title: "Array of Pointers",
      },
      {
        number: "SE06-T12",
        title: "Dynamic Multi-dimensional Arrays",
      },
      {
        number: "SE06-T13",
        title: "Pointer Constants",
      },
      {
        number: "SE06-T14",
        title: "Pointers and String Functions",
      },
      {
        number: "SE06-T15",
        title: "Environment Specific Issues",
      },
      {
        number: "SE06-T16",
        title: "Pointers to Functions",
      },
      {
        number: "SE06-T17",
        title: "Pointers to Constant Objects",
      },
      {
        number: "SE06-T18",
        title: "Constant Pointers",
      },
      {
        number: "SE06-T19",
        title: "Pointer to Structures",
      },
      {
        number: "SE06-T20",
        title: "Wild Pointers",
      },
      {
        number: "SE06-T21",
        title: "Pointer Typecasts",
      },
      {
        number: "SE06-T22",
        title: "Introduction",
      },
      {
        number: "SE06-T23",
        title: "Pointers to Objects",
      },
      {
        number: "SE06-T24",
        title: "Live Objects",
      },
      {
        number: "SE06-T25",
        title: "Array of Objects",
      },
      {
        number: "SE06-T26",
        title: "Array of Pointers to Objects",
      },
      {
        number: "SE06-T27",
        title: "Pointers to Object Members",
      },
      {
        number: "SE06-T28",
        title: "Function set_new_handler()",
      },
      {
        number: "SE06-T29",
        title: "this Pointer",
      },
      {
        number: "SE06-T30",
        title: "Self-referential Classes",
      },
      {
        number: "SE06-T31",
        title: "Guidelines for Passing Object Parameters",
      },
      {
        number: "SE06-T32",
        title: "Classes and Objects",
      },
      {
        number: "SE06-T33",
        title: "Introduction",
      },
      {
        number: "SE06-T34",
        title: "C Structures Revisited",
      },
      {
        number: "SE06-T35",
        title: "Specifying a Class",
      },
      {
        number: "SE06-T36",
        title: "Defining Member Functions",
      },
      {
        number: "SE06-T37",
        title: "A C++ Program with Class",
      },
      {
        number: "SE06-T38",
        title: "Making an Outside Function Inline",
      },
      {
        number: "SE06-T39",
        title: "Nesting of Member Functions",
      },
      {
        number: "SE06-T40",
        title: "Private Member Functions",
      },
      {
        number: "SE06-T41",
        title: "Arrays within a Class",
      },
      {
        number: "SE06-T42",
        title: "Memory Allocation for Objects",
      },
      {
        number: "SE06-T43",
        title: "Static Data Members",
      },
      {
        number: "SE06-T44",
        title: "Static Member Functions",
      },
      {
        number: "SE06-T45",
        title: "Arrays of Objects",
      },
      {
        number: "SE06-T46",
        title: "Objects as Function Arguments",
      },
      {
        number: "SE06-T47",
        title: "Friendly Functions",
      },
      {
        number: "SE06-T48",
        title: "Returning Objects",
      },
      {
        number: "SE06-T49",
        title: "const Member Functions",
      },
      {
        number: "SE06-T50",
        title: "Pointers to Members",
      },
      {
        number: "SE06-T51",
        title: "Local Classes",
      },
      {
        number: "SE06-T52",
        title: "Pointers, Virtual Functions and Polymorphism",
      },
      {
        number: "SE06-T53",
        title: "Introduction",
      },
      {
        number: "SE06-T54",
        title: "Pointers",
      },
      {
        number: "SE06-T55",
        title: "Pointers to Objects",
      },
      {
        number: "SE06-T56",
        title: "this Pointer",
      },
      {
        number: "SE06-T57",
        title: "Pointers to Derived Classes",
      },
      {
        number: "SE06-T58",
        title: "Virtual Functions",
      },
      {
        number: "SE06-T59",
        title: "Pure Virtual Functions",
      },
      {
        number: "SE06-T60",
        title: "Virtual Constructors and Destructors",
      },
      {
        number: "SE06-T61",
        title: "Know Your Variables: primitives and references",
      },
      {
        number: "SE06-T62",
        title: "How Objects Behave: methods use instance variables",
      },
      {
        number: "SE06-T63",
        title: "Life and Death of an Object: constructors and garbage collection",
      },
      {
        number: "SE06-REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    number: "07",
    title: "Inheritance and Class Reuse",
    sections: [
      {
        number: "SE07-T01",
        title: "C++ foundations (chapter title not visible in supplied TOC pages)",
      },
      {
        number: "SE07-T02",
        title: "Inheritance",
      },
      {
        number: "SE07-T03",
        title: "Introduction",
      },
      {
        number: "SE07-T04",
        title: "Class Revisited",
      },
      {
        number: "SE07-T05",
        title: "Derived Class Declaration",
      },
      {
        number: "SE07-T06",
        title: "Forms of Inheritance",
      },
      {
        number: "SE07-T07",
        title: "Inheritance and Member Accessibility",
      },
      {
        number: "SE07-T08",
        title: "Constructors in Derived Classes",
      },
      {
        number: "SE07-T09",
        title: "Destructors in Derived Classes",
      },
      {
        number: "SE07-T10",
        title: "Constructors Involved and Data Members Initialization",
      },
      {
        number: "SE07-T11",
        title: "Overloaded Member Functions",
      },
      {
        number: "SE07-T12",
        title: "Abstract Classes",
      },
      {
        number: "SE07-T13",
        title: "Multilevel Inheritance",
      },
      {
        number: "SE07-T14",
        title: "Multiple Inheritance",
      },
      {
        number: "SE07-T15",
        title: "Hierarchical Inheritance",
      },
      {
        number: "SE07-T16",
        title: "Multiple Inheritance and Virtual Base Classes",
      },
      {
        number: "SE07-T17",
        title: "Hybrid Inheritance",
      },
      {
        number: "SE07-T18",
        title: "Object Composition—Delegation",
      },
      {
        number: "SE07-T19",
        title: "When to Use Inheritance?",
      },
      {
        number: "SE07-T20",
        title: "Benefits of Inheritance",
      },
      {
        number: "SE07-T21",
        title: "Cost of Inheritance",
      },
      {
        number: "SE07-T22",
        title: "Inheritance: Extending Classes",
      },
      {
        number: "SE07-T23",
        title: "Introduction",
      },
      {
        number: "SE07-T24",
        title: "Defining Derived Classes",
      },
      {
        number: "SE07-T25",
        title: "Single Inheritance",
      },
      {
        number: "SE07-T26",
        title: "Making a Private Member Inheritable",
      },
      {
        number: "SE07-T27",
        title: "Multilevel Inheritance",
      },
      {
        number: "SE07-T28",
        title: "Multiple Inheritance",
      },
      {
        number: "SE07-T29",
        title: "Hierarchical Inheritance",
      },
      {
        number: "SE07-T30",
        title: "Hybrid Inheritance",
      },
      {
        number: "SE07-T31",
        title: "Virtual Base Classes",
      },
      {
        number: "SE07-T32",
        title: "Abstract Classes",
      },
      {
        number: "SE07-T33",
        title: "Constructors in Derived Classes",
      },
      {
        number: "SE07-T34",
        title: "Member Classes: Nesting of Classes",
      },
      {
        number: "SE07-T35",
        title: "Better Living in Objectville: inheritance and polymorphism",
      },
      {
        number: "SE07-REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    number: "08",
    title: "Polymorphism and Dynamic Binding",
    sections: [
      {
        number: "SE08-T01",
        title: "C++ foundations (chapter title not visible in supplied TOC pages)",
      },
      {
        number: "SE08-T02",
        title: "Pointers and Runtime Binding",
      },
      {
        number: "SE08-T03",
        title: "Virtual Functions",
      },
      {
        number: "SE08-T04",
        title: "Introduction",
      },
      {
        number: "SE08-T05",
        title: "Pointers and their Binding",
      },
      {
        number: "SE08-T06",
        title: "Address Operator &",
      },
      {
        number: "SE08-T07",
        title: "Pointer Variables",
      },
      {
        number: "SE08-T08",
        title: "Void Pointers",
      },
      {
        number: "SE08-T09",
        title: "Pointer Arithmetic",
      },
      {
        number: "SE08-T10",
        title: "Runtime Memory Management",
      },
      {
        number: "SE08-T11",
        title: "Pointers to Pointers",
      },
      {
        number: "SE08-T12",
        title: "Array of Pointers",
      },
      {
        number: "SE08-T13",
        title: "Dynamic Multi-dimensional Arrays",
      },
      {
        number: "SE08-T14",
        title: "Pointer Constants",
      },
      {
        number: "SE08-T15",
        title: "Pointers and String Functions",
      },
      {
        number: "SE08-T16",
        title: "Environment Specific Issues",
      },
      {
        number: "SE08-T17",
        title: "Pointers to Functions",
      },
      {
        number: "SE08-T18",
        title: "Pointers to Constant Objects",
      },
      {
        number: "SE08-T19",
        title: "Constant Pointers",
      },
      {
        number: "SE08-T20",
        title: "Pointer to Structures",
      },
      {
        number: "SE08-T21",
        title: "Wild Pointers",
      },
      {
        number: "SE08-T22",
        title: "Pointer Typecasts",
      },
      {
        number: "SE08-T23",
        title: "Introduction",
      },
      {
        number: "SE08-T24",
        title: "Need for Virtual Functions",
      },
      {
        number: "SE08-T25",
        title: "Pointer to Derived Class Objects",
      },
      {
        number: "SE08-T26",
        title: "Definition of Virtual Functions",
      },
      {
        number: "SE08-T27",
        title: "Pointers, Virtual Functions and Polymorphism",
      },
      {
        number: "SE08-T28",
        title: "Introduction",
      },
      {
        number: "SE08-T29",
        title: "Pointers",
      },
      {
        number: "SE08-T30",
        title: "Pointers to Objects",
      },
      {
        number: "SE08-T31",
        title: "this Pointer",
      },
      {
        number: "SE08-T32",
        title: "Pointers to Derived Classes",
      },
      {
        number: "SE08-T33",
        title: "Virtual Functions",
      },
      {
        number: "SE08-T34",
        title: "Pure Virtual Functions",
      },
      {
        number: "SE08-T35",
        title: "Virtual Constructors and Destructors",
      },
      {
        number: "SE08-T36",
        title: "Better Living in Objectville: inheritance and polymorphism",
      },
      {
        number: "SE08-T37",
        title: "Serious Polymorphism: interfaces and abstract classes",
      },
      {
        number: "SE08-REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    number: "09",
    title: "Interfaces, Abstract Classes and Flexible Design",
    sections: [
      {
        number: "SE09-T01",
        title: "Inheritance",
      },
      {
        number: "SE09-T02",
        title: "Virtual Functions",
      },
      {
        number: "SE09-T03",
        title: "Introduction",
      },
      {
        number: "SE09-T04",
        title: "Class Revisited",
      },
      {
        number: "SE09-T05",
        title: "Derived Class Declaration",
      },
      {
        number: "SE09-T06",
        title: "Forms of Inheritance",
      },
      {
        number: "SE09-T07",
        title: "Inheritance and Member Accessibility",
      },
      {
        number: "SE09-T08",
        title: "Constructors in Derived Classes",
      },
      {
        number: "SE09-T09",
        title: "Destructors in Derived Classes",
      },
      {
        number: "SE09-T10",
        title: "Constructors Involved and Data Members Initialization",
      },
      {
        number: "SE09-T11",
        title: "Overloaded Member Functions",
      },
      {
        number: "SE09-T12",
        title: "Abstract Classes",
      },
      {
        number: "SE09-T13",
        title: "Multilevel Inheritance",
      },
      {
        number: "SE09-T14",
        title: "Multiple Inheritance",
      },
      {
        number: "SE09-T15",
        title: "Hierarchical Inheritance",
      },
      {
        number: "SE09-T16",
        title: "Multiple Inheritance and Virtual Base Classes",
      },
      {
        number: "SE09-T17",
        title: "Hybrid Inheritance",
      },
      {
        number: "SE09-T18",
        title: "Object Composition—Delegation",
      },
      {
        number: "SE09-T19",
        title: "When to Use Inheritance?",
      },
      {
        number: "SE09-T20",
        title: "Benefits of Inheritance",
      },
      {
        number: "SE09-T21",
        title: "Cost of Inheritance",
      },
      {
        number: "SE09-T22",
        title: "Introduction",
      },
      {
        number: "SE09-T23",
        title: "Need for Virtual Functions",
      },
      {
        number: "SE09-T24",
        title: "Pointer to Derived Class Objects",
      },
      {
        number: "SE09-T25",
        title: "Definition of Virtual Functions",
      },
      {
        number: "SE09-T26",
        title: "Inheritance: Extending Classes",
      },
      {
        number: "SE09-T27",
        title: "Introduction",
      },
      {
        number: "SE09-T28",
        title: "Defining Derived Classes",
      },
      {
        number: "SE09-T29",
        title: "Single Inheritance",
      },
      {
        number: "SE09-T30",
        title: "Making a Private Member Inheritable",
      },
      {
        number: "SE09-T31",
        title: "Multilevel Inheritance",
      },
      {
        number: "SE09-T32",
        title: "Multiple Inheritance",
      },
      {
        number: "SE09-T33",
        title: "Hierarchical Inheritance",
      },
      {
        number: "SE09-T34",
        title: "Hybrid Inheritance",
      },
      {
        number: "SE09-T35",
        title: "Virtual Base Classes",
      },
      {
        number: "SE09-T36",
        title: "Abstract Classes",
      },
      {
        number: "SE09-T37",
        title: "Constructors in Derived Classes",
      },
      {
        number: "SE09-T38",
        title: "Member Classes: Nesting of Classes",
      },
      {
        number: "SE09-T39",
        title: "Pointers, Virtual Functions and Polymorphism",
      },
      {
        number: "SE09-T40",
        title: "Introduction",
      },
      {
        number: "SE09-T41",
        title: "Pointers",
      },
      {
        number: "SE09-T42",
        title: "Pointers to Objects",
      },
      {
        number: "SE09-T43",
        title: "this Pointer",
      },
      {
        number: "SE09-T44",
        title: "Pointers to Derived Classes",
      },
      {
        number: "SE09-T45",
        title: "Virtual Functions",
      },
      {
        number: "SE09-T46",
        title: "Pure Virtual Functions",
      },
      {
        number: "SE09-T47",
        title: "Virtual Constructors and Destructors",
      },
      {
        number: "SE09-T48",
        title: "Serious Polymorphism: interfaces and abstract classes",
      },
      {
        number: "SE09-T49",
        title: "The top ten-ish topics that didn’t make it into the rest of the book",
      },
      {
        number: "SE09-REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    number: "10",
    title: "Operator Overloading and Type Conversion",
    sections: [
      {
        number: "SE10-T01",
        title: "C++ foundations (chapter title not visible in supplied TOC pages)",
      },
      {
        number: "SE10-T02",
        title: "Operator Overloading",
      },
      {
        number: "SE10-T03",
        title: "Introduction",
      },
      {
        number: "SE10-T04",
        title: "Overloadable Operators",
      },
      {
        number: "SE10-T05",
        title: "Unary Operator Overloading",
      },
      {
        number: "SE10-T06",
        title: "Operator Keyword",
      },
      {
        number: "SE10-T07",
        title: "Operator Return Values",
      },
      {
        number: "SE10-T08",
        title: "Nameless Temporary Objects",
      },
      {
        number: "SE10-T09",
        title: "Limitations of Increment/Decrement Operators",
      },
      {
        number: "SE10-T10",
        title: "Binary Operator Overloading",
      },
      {
        number: "SE10-T11",
        title: "Arithmetic Operators",
      },
      {
        number: "SE10-T12",
        title: "Concatenation of Strings",
      },
      {
        number: "SE10-T13",
        title: "Comparison Operators",
      },
      {
        number: "SE10-T14",
        title: "Arithmetic Assignment Operators",
      },
      {
        number: "SE10-T15",
        title: "Overloading of new and delete Operators",
      },
      {
        number: "SE10-T16",
        title: "Data Conversion",
      },
      {
        number: "SE10-T17",
        title: "Conversion Between Basic Data Types",
      },
      {
        number: "SE10-T18",
        title: "Conversion Between Objects and Basic Types",
      },
      {
        number: "SE10-T19",
        title: "Conversion Between Objects of Different Classes",
      },
      {
        number: "SE10-T20",
        title: "Subscript Operator Overloading",
      },
      {
        number: "SE10-T21",
        title: "Overloading with Friend Functions",
      },
      {
        number: "SE10-T22",
        title: "Assignment Operator Overloading",
      },
      {
        number: "SE10-T23",
        title: "Trapping Memory Leaks",
      },
      {
        number: "SE10-T24",
        title: "Theories of Operator Overloading and Conversions",
      },
      {
        number: "SE10-T25",
        title: "Tokens, Expressions and Control Structures",
      },
      {
        number: "SE10-T26",
        title: "Introduction",
      },
      {
        number: "SE10-T27",
        title: "Tokens",
      },
      {
        number: "SE10-T28",
        title: "Keywords",
      },
      {
        number: "SE10-T29",
        title: "Identifiers and Constants",
      },
      {
        number: "SE10-T30",
        title: "Basic Data Types",
      },
      {
        number: "SE10-T31",
        title: "User-Defined Data Types",
      },
      {
        number: "SE10-T32",
        title: "Storage Classes",
      },
      {
        number: "SE10-T33",
        title: "Derived Data Types",
      },
      {
        number: "SE10-T34",
        title: "Symbolic Constants",
      },
      {
        number: "SE10-T35",
        title: "Type Compatibility",
      },
      {
        number: "SE10-T36",
        title: "Declaration of Variables",
      },
      {
        number: "SE10-T37",
        title: "Dynamic Initialization of Variables",
      },
      {
        number: "SE10-T38",
        title: "Reference Variables",
      },
      {
        number: "SE10-T39",
        title: "Operators in C++",
      },
      {
        number: "SE10-T40",
        title: "Scope Resolution Operator",
      },
      {
        number: "SE10-T41",
        title: "Member Dereferencing Operators",
      },
      {
        number: "SE10-T42",
        title: "Memory Management Operators",
      },
      {
        number: "SE10-T43",
        title: "Manipulators",
      },
      {
        number: "SE10-T44",
        title: "Type Cast Operator",
      },
      {
        number: "SE10-T45",
        title: "Expressions and Their Types",
      },
      {
        number: "SE10-T46",
        title: "Special Assignment Expressions",
      },
      {
        number: "SE10-T47",
        title: "Implicit Conversions",
      },
      {
        number: "SE10-T48",
        title: "Operator Overloading",
      },
      {
        number: "SE10-T49",
        title: "Operator Precedence",
      },
      {
        number: "SE10-T50",
        title: "Control Structures",
      },
      {
        number: "SE10-T51",
        title: "Operator Overloading and Type Conversions",
      },
      {
        number: "SE10-T52",
        title: "Introduction",
      },
      {
        number: "SE10-T53",
        title: "Defining Operator Overloading",
      },
      {
        number: "SE10-T54",
        title: "Overloading Unary Operators",
      },
      {
        number: "SE10-T55",
        title: "Overloading Binary Operators",
      },
      {
        number: "SE10-T56",
        title: "Overloading Binary Operators Using Friends",
      },
      {
        number: "SE10-T57",
        title: "Manipulation of Strings Using Operators",
      },
      {
        number: "SE10-T58",
        title: "Some Other Operator Overloading Examples",
      },
      {
        number: "SE10-T59",
        title: "Rules for Overloading Operators",
      },
      {
        number: "SE10-T60",
        title: "Type Conversions",
      },
      {
        number: "SE10-REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    number: "11",
    title: "Templates, Generics and Reusable Components",
    sections: [
      {
        number: "SE11-T01",
        title: "C++ foundations (chapter title not visible in supplied TOC pages)",
      },
      {
        number: "SE11-T02",
        title: "Generic Programming (chapter title not visible in supplied TOC pages)",
      },
      {
        number: "SE11-T03",
        title: "Templates",
      },
      {
        number: "SE11-T04",
        title: "Introduction",
      },
      {
        number: "SE11-T05",
        title: "Class Templates",
      },
      {
        number: "SE11-T06",
        title: "Class Templates with Multiple Parameters",
      },
      {
        number: "SE11-T07",
        title: "Function Templates",
      },
      {
        number: "SE11-T08",
        title: "Function Templates with Multiple Parameters",
      },
      {
        number: "SE11-T09",
        title: "Overloading of Template Functions",
      },
      {
        number: "SE11-T10",
        title: "Member Function Templates",
      },
      {
        number: "SE11-T11",
        title: "Nontype Template Arguments",
      },
      {
        number: "SE11-T12",
        title: "Introduction to the Standard Template Library",
      },
      {
        number: "SE11-T13",
        title: "Introduction",
      },
      {
        number: "SE11-T14",
        title: "Components of STL",
      },
      {
        number: "SE11-T15",
        title: "Containers",
      },
      {
        number: "SE11-T16",
        title: "Algorithms",
      },
      {
        number: "SE11-T17",
        title: "Iterators",
      },
      {
        number: "SE11-T18",
        title: "Application of Container Classes",
      },
      {
        number: "SE11-T19",
        title: "Function Objects",
      },
      {
        number: "SE11-T20",
        title: "Using the Java Library: get to know the Java API",
      },
      {
        number: "SE11-T21",
        title: "Data Structures: collections and generics",
      },
      {
        number: "SE11-T22",
        title: "What, Not How: lambdas and streams",
      },
      {
        number: "SE11-T23",
        title: "The top ten-ish topics that didn’t make it into the rest of the book",
      },
      {
        number: "SE11-REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    number: "12",
    title: "Arrays, Strings and Collection Frameworks",
    sections: [
      {
        number: "SE12-T01",
        title: "Arrays and Strings",
      },
      {
        number: "SE12-T02",
        title: "Introduction",
      },
      {
        number: "SE12-T03",
        title: "Operations on Arrays",
      },
      {
        number: "SE12-T04",
        title: "Array Illustrations",
      },
      {
        number: "SE12-T05",
        title: "Multi-dimensional Arrays",
      },
      {
        number: "SE12-T06",
        title: "Strings",
      },
      {
        number: "SE12-T07",
        title: "Strings Manipulations",
      },
      {
        number: "SE12-T08",
        title: "Arrays of Strings",
      },
      {
        number: "SE12-T09",
        title: "Evaluation of Order / Undefined Behaviors",
      },
      {
        number: "SE12-T10",
        title: "Introduction to the Standard Template Library",
      },
      {
        number: "SE12-T11",
        title: "Introduction",
      },
      {
        number: "SE12-T12",
        title: "Components of STL",
      },
      {
        number: "SE12-T13",
        title: "Containers",
      },
      {
        number: "SE12-T14",
        title: "Algorithms",
      },
      {
        number: "SE12-T15",
        title: "Iterators",
      },
      {
        number: "SE12-T16",
        title: "Application of Container Classes",
      },
      {
        number: "SE12-T17",
        title: "Function Objects",
      },
      {
        number: "SE12-T18",
        title: "Manipulating Strings",
      },
      {
        number: "SE12-T19",
        title: "Introduction",
      },
      {
        number: "SE12-T20",
        title: "Creating (string) Objects",
      },
      {
        number: "SE12-T21",
        title: "Manipulating String Objects",
      },
      {
        number: "SE12-T22",
        title: "Relational Operations",
      },
      {
        number: "SE12-T23",
        title: "String Characteristics",
      },
      {
        number: "SE12-T24",
        title: "Accessing Characters in Strings",
      },
      {
        number: "SE12-T25",
        title: "Comparing and Swapping",
      },
      {
        number: "SE12-T26",
        title: "Using the Java Library: get to know the Java API",
      },
      {
        number: "SE12-T27",
        title: "Data Structures: collections and generics",
      },
      {
        number: "SE12-T28",
        title: "What, Not How: lambdas and streams",
      },
      {
        number: "SE12-REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    number: "13",
    title: "Exception Handling and Fault-Tolerant Programming",
    sections: [
      {
        number: "SE13-T01",
        title: "C++ foundations (chapter title not visible in supplied TOC pages)",
      },
      {
        number: "SE13-T02",
        title: "Exception Handling",
      },
      {
        number: "SE13-T03",
        title: "Introduction",
      },
      {
        number: "SE13-T04",
        title: "Error Handling",
      },
      {
        number: "SE13-T05",
        title: "Exception Handling Model",
      },
      {
        number: "SE13-T06",
        title: "Exception Handling Constructs",
      },
      {
        number: "SE13-T07",
        title: "Handler Through the Same Exception",
      },
      {
        number: "SE13-T08",
        title: "List of Exceptions",
      },
      {
        number: "SE13-T09",
        title: "Catch All Exceptions",
      },
      {
        number: "SE13-T10",
        title: "Exceptions in Constructors and Destructors",
      },
      {
        number: "SE13-T11",
        title: "Handling Uncaught Exceptions",
      },
      {
        number: "SE13-T12",
        title: "Exceptions in Operator Overloaded Functions",
      },
      {
        number: "SE13-T13",
        title: "Exceptions in Inheritance Hierarchy",
      },
      {
        number: "SE13-T14",
        title: "Exceptions in Class Templates",
      },
      {
        number: "SE13-T15",
        title: "Fault Tolerant Design Techniques",
      },
      {
        number: "SE13-T16",
        title: "Case-Study on Software Fault Tolerance",
      },
      {
        number: "SE13-T17",
        title: "Memory Allocation Failure Exception",
      },
      {
        number: "SE13-T18",
        title: "Ten Rules for Handling Exceptions Successfully",
      },
      {
        number: "SE13-T19",
        title: "Exception Handling",
      },
      {
        number: "SE13-T20",
        title: "Introduction",
      },
      {
        number: "SE13-T21",
        title: "Basics of Exception Handling",
      },
      {
        number: "SE13-T22",
        title: "Exception Handling Mechanism",
      },
      {
        number: "SE13-T23",
        title: "Throwing Mechanism",
      },
      {
        number: "SE13-T24",
        title: "Catching Mechanism",
      },
      {
        number: "SE13-T25",
        title: "Rethrowing an Exception",
      },
      {
        number: "SE13-T26",
        title: "Specifying Exceptions",
      },
      {
        number: "SE13-T27",
        title: "Exceptions in Constructors and Destructors",
      },
      {
        number: "SE13-T28",
        title: "Exceptions in Operator Overloaded Functions",
      },
      {
        number: "SE13-T29",
        title: "Risky Behavior: exception handling",
      },
      {
        number: "SE13-REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    number: "14",
    title: "Input, Output, Files and Object Persistence",
    sections: [
      {
        number: "SE14-T01",
        title: "Moving from C to C++",
      },
      {
        number: "SE14-T02",
        title: "C++ foundations (chapter title not visible in supplied TOC pages)",
      },
      {
        number: "SE14-T03",
        title: "Streams Computation with Console (preface description)",
      },
      {
        number: "SE14-T04",
        title: "Streams Computation with Files",
      },
      {
        number: "SE14-T05",
        title: "Introduction",
      },
      {
        number: "SE14-T06",
        title: "Hello World",
      },
      {
        number: "SE14-T07",
        title: "Streams Based I/O",
      },
      {
        number: "SE14-T08",
        title: "Single Line Comment",
      },
      {
        number: "SE14-T09",
        title: "Literals—Constant Qualifiers",
      },
      {
        number: "SE14-T10",
        title: "Scope Resolution Operator ::",
      },
      {
        number: "SE14-T11",
        title: "Variable Definition at the Point of Use",
      },
      {
        number: "SE14-T12",
        title: "Variable Aliases—Reference Variables",
      },
      {
        number: "SE14-T13",
        title: "Parameters Passing by Reference",
      },
      {
        number: "SE14-T14",
        title: "Inline Functions",
      },
      {
        number: "SE14-T15",
        title: "Function Overloading",
      },
      {
        number: "SE14-T16",
        title: "Keyword typedef",
      },
      {
        number: "SE14-T17",
        title: "Functions as a Part of a Struct",
      },
      {
        number: "SE14-T18",
        title: "Type Conversion",
      },
      {
        number: "SE14-T19",
        title: "Function Templates",
      },
      {
        number: "SE14-T20",
        title: "Runtime Memory Management",
      },
      {
        number: "SE14-T21",
        title: "Filter Utilities",
      },
      {
        number: "SE14-T22",
        title: "Beginning with C++",
      },
      {
        number: "SE14-T23",
        title: "What is C++?",
      },
      {
        number: "SE14-T24",
        title: "Applications of C++",
      },
      {
        number: "SE14-T25",
        title: "A Simple C++ Program",
      },
      {
        number: "SE14-T26",
        title: "More C++ Statements",
      },
      {
        number: "SE14-T27",
        title: "An Example with Class",
      },
      {
        number: "SE14-T28",
        title: "Structure of C++ Program",
      },
      {
        number: "SE14-T29",
        title: "Creating the Source File",
      },
      {
        number: "SE14-T30",
        title: "Compiling and Linking",
      },
      {
        number: "SE14-T31",
        title: "Managing Console I/O Operations",
      },
      {
        number: "SE14-T32",
        title: "Introduction",
      },
      {
        number: "SE14-T33",
        title: "C++ Streams",
      },
      {
        number: "SE14-T34",
        title: "C++ Stream Classes",
      },
      {
        number: "SE14-T35",
        title: "Unformatted I/O Operations",
      },
      {
        number: "SE14-T36",
        title: "Formatted Console I/O Operations",
      },
      {
        number: "SE14-T37",
        title: "Managing Output with Manipulators",
      },
      {
        number: "SE14-T38",
        title: "Working with Files",
      },
      {
        number: "SE14-T39",
        title: "Introduction",
      },
      {
        number: "SE14-T40",
        title: "Classes for File Stream Operations",
      },
      {
        number: "SE14-T41",
        title: "Opening and Closing a File",
      },
      {
        number: "SE14-T42",
        title: "Detecting end-of-file",
      },
      {
        number: "SE14-T43",
        title: "More about Open(): File Modes",
      },
      {
        number: "SE14-T44",
        title: "File Pointers and their Manipulations",
      },
      {
        number: "SE14-T45",
        title: "Sequential Input and Output Operations",
      },
      {
        number: "SE14-T46",
        title: "Updating a File: Random Access",
      },
      {
        number: "SE14-T47",
        title: "Error Handling During File Operations",
      },
      {
        number: "SE14-T48",
        title: "Command-line Arguments",
      },
      {
        number: "SE14-T49",
        title: "Saving Objects (and Text): serialization and file I/O",
      },
      {
        number: "SE14-T50",
        title: "Final Code Kitchen",
      },
      {
        number: "SE14-REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    number: "15",
    title: "Object-Oriented Analysis and System Development",
    sections: [
      {
        number: "SE15-T01",
        title: "OO Analysis, Design and Development",
      },
      {
        number: "SE15-T02",
        title: "Software Life Cycle: Water-Fall Model",
      },
      {
        number: "SE15-T03",
        title: "Cost of Error Correction",
      },
      {
        number: "SE15-T04",
        title: "Change Management",
      },
      {
        number: "SE15-T05",
        title: "Reusable Components",
      },
      {
        number: "SE15-T06",
        title: "Software Life Cycle: Fountain-Flow Model",
      },
      {
        number: "SE15-T07",
        title: "Object-Oriented Notations",
      },
      {
        number: "SE15-T08",
        title: "Object-Oriented Methodologies",
      },
      {
        number: "SE15-T09",
        title: "Coad and Yourdon: Object-Oriented Analysis",
      },
      {
        number: "SE15-T10",
        title: "Booch's Object-Oriented Design",
      },
      {
        number: "SE15-T11",
        title: "Class Design",
      },
      {
        number: "SE15-T12",
        title: "How to Build Reliable Code?",
      },
      {
        number: "SE15-T13",
        title: "OOSoftware Performance Tuning",
      },
      {
        number: "SE15-T14",
        title: "Software Project Management",
      },
      {
        number: "SE15-T15",
        title: "Plan for OOA/Battle",
      },
      {
        number: "SE15-T16",
        title: "A Final Word",
      },
      {
        number: "SE15-T17",
        title: "Object-Oriented Systems Development",
      },
      {
        number: "SE15-T18",
        title: "Introduction",
      },
      {
        number: "SE15-T19",
        title: "Procedure-Oriented Paradigms",
      },
      {
        number: "SE15-T20",
        title: "Procedure-Oriented Development Tools",
      },
      {
        number: "SE15-T21",
        title: "Object-Oriented Paradigm",
      },
      {
        number: "SE15-T22",
        title: "Object-Oriented Notations and Graphs",
      },
      {
        number: "SE15-T23",
        title: "Steps in Object-Oriented Analysis",
      },
      {
        number: "SE15-T24",
        title: "Steps in Object-Oriented Design",
      },
      {
        number: "SE15-T25",
        title: "Implementation",
      },
      {
        number: "SE15-T26",
        title: "Prototyping Paradigm",
      },
      {
        number: "SE15-T27",
        title: "Wrapping Up",
      },
      {
        number: "SE15-REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    number: "16",
    title: "UML, Object-Oriented Notations and Design",
    sections: [
      {
        number: "SE16-T01",
        title: "OO Analysis, Design and Development",
      },
      {
        number: "SE16-T02",
        title: "Software Life Cycle: Water-Fall Model",
      },
      {
        number: "SE16-T03",
        title: "Cost of Error Correction",
      },
      {
        number: "SE16-T04",
        title: "Change Management",
      },
      {
        number: "SE16-T05",
        title: "Reusable Components",
      },
      {
        number: "SE16-T06",
        title: "Software Life Cycle: Fountain-Flow Model",
      },
      {
        number: "SE16-T07",
        title: "Object-Oriented Notations",
      },
      {
        number: "SE16-T08",
        title: "Object-Oriented Methodologies",
      },
      {
        number: "SE16-T09",
        title: "Coad and Yourdon: Object-Oriented Analysis",
      },
      {
        number: "SE16-T10",
        title: "Booch's Object-Oriented Design",
      },
      {
        number: "SE16-T11",
        title: "Class Design",
      },
      {
        number: "SE16-T12",
        title: "How to Build Reliable Code?",
      },
      {
        number: "SE16-T13",
        title: "OOSoftware Performance Tuning",
      },
      {
        number: "SE16-T14",
        title: "Software Project Management",
      },
      {
        number: "SE16-T15",
        title: "Plan for OOA/Battle",
      },
      {
        number: "SE16-T16",
        title: "A Final Word",
      },
      {
        number: "SE16-T17",
        title: "Object-Oriented Systems Development",
      },
      {
        number: "SE16-T18",
        title: "Introduction",
      },
      {
        number: "SE16-T19",
        title: "Procedure-Oriented Paradigms",
      },
      {
        number: "SE16-T20",
        title: "Procedure-Oriented Development Tools",
      },
      {
        number: "SE16-T21",
        title: "Object-Oriented Paradigm",
      },
      {
        number: "SE16-T22",
        title: "Object-Oriented Notations and Graphs",
      },
      {
        number: "SE16-T23",
        title: "Steps in Object-Oriented Analysis",
      },
      {
        number: "SE16-T24",
        title: "Steps in Object-Oriented Design",
      },
      {
        number: "SE16-T25",
        title: "Implementation",
      },
      {
        number: "SE16-T26",
        title: "Prototyping Paradigm",
      },
      {
        number: "SE16-T27",
        title: "Wrapping Up",
      },
      {
        number: "SE16-REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    number: "17",
    title: "Graphical User Interfaces and Event-Driven Programming",
    sections: [
      {
        number: "SE17-T01",
        title: "A Very Graphic Story: intro to GUI, event handling, and inner classes",
      },
      {
        number: "SE17-T02",
        title: "Work on Your Swing: using swing",
      },
      {
        number: "SE17-T03",
        title: "Final Code Kitchen",
      },
      {
        number: "SE17-REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    number: "18",
    title: "Networking, Threads and Concurrent Programming",
    sections: [
      {
        number: "SE18-T01",
        title: "Make a Connection: networking and threads",
      },
      {
        number: "SE18-T02",
        title: "Dealing with Concurrency Issues: race conditions and immutable data",
      },
      {
        number: "SE18-T03",
        title: "Final Code Kitchen",
      },
      {
        number: "SE18-T04",
        title: "The top ten-ish topics that didn’t make it into the rest of the book",
      },
      {
        number: "SE18-REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    number: "19",
    title: "Software Reuse, Reliability and Performance",
    sections: [
      {
        number: "SE19-T01",
        title: "OO Analysis, Design and Development",
      },
      {
        number: "SE19-T02",
        title: "Software Life Cycle: Water-Fall Model",
      },
      {
        number: "SE19-T03",
        title: "Cost of Error Correction",
      },
      {
        number: "SE19-T04",
        title: "Change Management",
      },
      {
        number: "SE19-T05",
        title: "Reusable Components",
      },
      {
        number: "SE19-T06",
        title: "Software Life Cycle: Fountain-Flow Model",
      },
      {
        number: "SE19-T07",
        title: "Object-Oriented Notations",
      },
      {
        number: "SE19-T08",
        title: "Object-Oriented Methodologies",
      },
      {
        number: "SE19-T09",
        title: "Coad and Yourdon: Object-Oriented Analysis",
      },
      {
        number: "SE19-T10",
        title: "Booch's Object-Oriented Design",
      },
      {
        number: "SE19-T11",
        title: "Class Design",
      },
      {
        number: "SE19-T12",
        title: "How to Build Reliable Code?",
      },
      {
        number: "SE19-T13",
        title: "OOSoftware Performance Tuning",
      },
      {
        number: "SE19-T14",
        title: "Software Project Management",
      },
      {
        number: "SE19-T15",
        title: "Plan for OOA/Battle",
      },
      {
        number: "SE19-T16",
        title: "A Final Word",
      },
      {
        number: "SE19-T17",
        title: "Object-Oriented Systems Development",
      },
      {
        number: "SE19-T18",
        title: "Introduction",
      },
      {
        number: "SE19-T19",
        title: "Procedure-Oriented Paradigms",
      },
      {
        number: "SE19-T20",
        title: "Procedure-Oriented Development Tools",
      },
      {
        number: "SE19-T21",
        title: "Object-Oriented Paradigm",
      },
      {
        number: "SE19-T22",
        title: "Object-Oriented Notations and Graphs",
      },
      {
        number: "SE19-T23",
        title: "Steps in Object-Oriented Analysis",
      },
      {
        number: "SE19-T24",
        title: "Steps in Object-Oriented Design",
      },
      {
        number: "SE19-T25",
        title: "Implementation",
      },
      {
        number: "SE19-T26",
        title: "Prototyping Paradigm",
      },
      {
        number: "SE19-T27",
        title: "Wrapping Up",
      },
      {
        number: "SE19-T28",
        title: "Dealing with Concurrency Issues: race conditions and immutable data",
      },
      {
        number: "SE19-REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    number: "20",
    title: "Advanced Language Features and Emerging OOP Practice",
    sections: [
      {
        number: "SE20-T01",
        title: "New Features of ANSI C++ Standard",
      },
      {
        number: "SE20-T02",
        title: "Introduction",
      },
      {
        number: "SE20-T03",
        title: "New Data Types",
      },
      {
        number: "SE20-T04",
        title: "New Operators",
      },
      {
        number: "SE20-T05",
        title: "Class Implementation",
      },
      {
        number: "SE20-T06",
        title: "Namespace Scope",
      },
      {
        number: "SE20-T07",
        title: "Operator Keywords",
      },
      {
        number: "SE20-T08",
        title: "New Keywords",
      },
      {
        number: "SE20-T09",
        title: "New Headers",
      },
      {
        number: "SE20-T10",
        title: "What, Not How: lambdas and streams",
      },
      {
        number: "SE20-T11",
        title: "A Very Graphic Story: intro to GUI, event handling, and inner classes",
      },
      {
        number: "SE20-T12",
        title: "The top ten-ish topics that didn’t make it into the rest of the book",
      },
      {
        number: "SE20-T13",
        title: "#11 JShell (Java REPL)",
      },
      {
        number: "SE20-T14",
        title: "#10 Packages",
      },
      {
        number: "SE20-T15",
        title: "#9 Immutability in Strings and Wrappers",
      },
      {
        number: "SE20-T16",
        title: "#8 Access levels and access modifiers (who sees what)",
      },
      {
        number: "SE20-T17",
        title: "#7 Varargs",
      },
      {
        number: "SE20-T18",
        title: "#6 Annotations",
      },
      {
        number: "SE20-T19",
        title: "#5 Lambdas and Maps",
      },
      {
        number: "SE20-T20",
        title: "#4 Parallel Streams",
      },
      {
        number: "SE20-T21",
        title: "#3 Enumerations",
      },
      {
        number: "SE20-T22",
        title: "#2 Local Variable Type Inference (var)",
      },
      {
        number: "SE20-T23",
        title: "#1 Records",
      },
      {
        number: "SE20-REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
];
