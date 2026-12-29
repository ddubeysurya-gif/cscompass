
export type KnowledgeSection = {
  number: string;
  title: string;
};

export type KnowledgeChapter = {
  number: string;
  title: string;
  sections: KnowledgeSection[];
};

type ChapterSource = readonly [
  number: string,
  title: string,
  topics: readonly string[],
];

const orientationEntries = [
  "Purpose and scope of the JavaScript subject",
  "JavaScript learning outcomes and prerequisite knowledge",
  "Relationship between JavaScript, HTML and CSS",
  "Language, browser and server-side execution environments",
  "Study sequence, practice strategy and reference sources",
];

const chapterSource: ChapterSource[] = [
  [
    "1",
    "Introduction to JavaScript and Its Runtime Environments",
    [
      "Meaning, purpose and characteristics of JavaScript",
      "JavaScript engines and execution environments",
      "Browser-side and server-side JavaScript",
      "Embedding and running JavaScript programs",
      "JavaScript language evolution and ECMAScript editions",
    ],
  ],
  [
    "2",
    "Lexical Structure, Syntax and Program Structure",
    [
      "Source text, character encoding and Unicode",
      "Tokens, whitespace, line terminators and comments",
      "Literals, identifiers, keywords and reserved words",
      "Statements, blocks and automatic semicolon insertion",
      "Program organization, strict mode and coding conventions",
    ],
  ],
  [
    "3",
    "Types, Values, Variables and Type Conversion",
    [
      "Primitive values and object values",
      "Numbers, BigInt, strings, booleans and symbols",
      "null, undefined and special numeric values",
      "Variable declaration, initialization and assignment",
      "Mutability, references, type testing and conversion",
    ],
  ],
  [
    "4",
    "Expressions, Operators and Control Flow",
    [
      "Primary expressions and expression evaluation",
      "Arithmetic, comparison, equality and logical operators",
      "Assignment, conditional, bitwise and other operators",
      "Conditional statements and switch",
      "Iteration, loops, jumps and exception-related control flow",
    ],
  ],
  [
    "5",
    "Functions, Scope, Closures and Recursion",
    [
      "Function declarations, expressions and arrow functions",
      "Parameters, arguments, default and rest parameters",
      "Invocation, return values and the this value",
      "Lexical scope, nested scope and closures",
      "Recursion, call stack and functions as values",
    ],
  ],
  [
    "6",
    "Objects, Properties and Object Methods",
    [
      "Object creation and object literal notation",
      "Properties, property access and property descriptors",
      "Adding, updating, deleting and testing properties",
      "Methods, getters, setters and object serialization",
      "Object iteration, copying, extension and immutability patterns",
    ],
  ],
  [
    "7",
    "Arrays, Strings and Array Methods",
    [
      "Array creation, indexing, length and sparse arrays",
      "Adding, removing, updating and iterating array elements",
      "Multidimensional arrays and array-like objects",
      "String values, string methods and text processing",
      "Array methods for searching, sorting, slicing and transformation",
    ],
  ],
  [
    "8",
    "Higher-Order Functions and Functional Programming",
    [
      "Abstraction and functions as arguments or return values",
      "Callbacks and higher-order function design",
      "Array traversal with map, filter and reduce",
      "Function composition, binding and partial application",
      "Pure functions, side effects and functional programming patterns",
    ],
  ],
  [
    "9",
    "Prototypes, Classes, Inheritance and Object-Oriented Programming",
    [
      "Prototype objects and prototype chains",
      "Constructors and object creation patterns",
      "JavaScript class syntax, fields and methods",
      "Inheritance, subclassing and polymorphism",
      "Encapsulation, getters, setters and instanceof",
    ],
  ],
  [
    "10",
    "Iterators, Generators and Iterable Objects",
    [
      "Iterable and iterator protocols",
      "Built-in iterables and iteration constructs",
      "Creating custom iterable objects",
      "Generator functions and yield",
      "Generator control, delegation and asynchronous iteration",
    ],
  ],
  [
    "11",
    "Collections, Built-in Objects and Standard Library",
    [
      "Set and Map collections and weak collections",
      "Typed arrays, ArrayBuffer and binary data",
      "Date, time and internationalization APIs",
      "JSON serialization and parsing",
      "Errors, console, URL, timers and other standard APIs",
    ],
  ],
  [
    "12",
    "Regular Expressions and Text Processing",
    [
      "Regular expression syntax, flags and construction",
      "Character classes, groups, quantifiers and assertions",
      "Matching, searching, replacing and splitting text",
      "Captures, backreferences and match results",
      "Unicode-aware patterns and practical text processing",
    ],
  ],
  [
    "13",
    "Errors, Exception Handling, Debugging and Testing",
    [
      "Types and causes of programming errors",
      "Error objects, throwing and catching exceptions",
      "try, catch, finally and error propagation",
      "Debugging tools, breakpoints and diagnostic techniques",
      "Assertions, unit testing and test-driven practices",
    ],
  ],
  [
    "14",
    "JavaScript Modules and Code Organization",
    [
      "Why modules are needed and module boundaries",
      "ES modules: export, import and module scope",
      "Default, named and re-exported bindings",
      "Dynamic import and module loading",
      "CommonJS and Node.js module interoperability",
    ],
  ],
  [
    "15",
    "Asynchronous JavaScript, Promises and Event Loop",
    [
      "Concurrency model, call stack and event loop",
      "Callbacks and asynchronous control flow",
      "Promises, chaining, rejection and composition",
      "async and await with error handling",
      "Timers, asynchronous iteration and task scheduling",
    ],
  ],
  [
    "16",
    "Metaprogramming, Symbols, Proxy and Reflect",
    [
      "Property attributes and property descriptors",
      "Object extensibility, sealing and freezing",
      "Symbols and well-known symbols",
      "Proxy traps and reflective operations",
      "Template tags and metaprogramming use cases",
    ],
  ],
  [
    "17",
    "Browser Environment, DOM and Document Manipulation",
    [
      "Browser object model and web programming basics",
      "Document structure and DOM tree model",
      "Selecting, traversing, creating and modifying elements",
      "Attributes, classes, styles, layout and geometry",
      "Web Components, SVG and browser graphics interfaces",
    ],
  ],
  [
    "18",
    "Events, Event Handling and Forms",
    [
      "Event handlers and event listener registration",
      "Event objects, propagation and delegation",
      "Keyboard, pointer, mouse, focus and form events",
      "Default actions, cancellation and event timing",
      "Form controls, validation and handling user input",
    ],
  ],
  [
    "19",
    "Browser APIs, Storage, Networking and Fetch",
    [
      "Window, location, navigation and history APIs",
      "Fetch, HTTP requests, responses and asynchronous networking",
      "Same-origin policy, CORS and web security foundations",
      "Web storage, cookies and client-side persistence",
      "Workers, messaging, timers and browser platform APIs",
    ],
  ],
  [
    "20",
    "Graphics, Canvas, SVG and Web Components",
    [
      "Canvas element and drawing context",
      "Paths, shapes, fills, strokes, text and images",
      "Transformations, animation and rendering",
      "SVG graphics and comparison with Canvas",
      "Audio APIs and component-based browser interfaces",
    ],
  ],
  [
    "21",
    "Node.js, Modules, Files, Streams and HTTP",
    [
      "Node.js runtime, process model and command-line execution",
      "Node modules, npm and package management",
      "File system, paths, buffers and streams",
      "Events, EventEmitter, worker threads and child processes",
      "HTTP clients, servers and network applications",
    ],
  ],
  [
    "22",
    "JavaScript Tooling, Packages, Build Systems and Application Development",
    [
      "Linting, formatting and code quality tools",
      "Package management, dependencies and npm scripts",
      "Bundling, transpilation and build pipelines",
      "JSX and type-checking extensions as ecosystem topics",
      "Application structure, integration, testing and deployment workflow",
    ],
  ],
];

export const javascriptChapters: KnowledgeChapter[] = [
  {
    number: "0",
    title: "An Outline of Our Study",
    sections: orientationEntries.map((title, index) => ({
      number: `0.${index + 1}`,
      title,
    })),
  },
  ...chapterSource.map(([number, title, topics]) => ({
    number,
    title,
    sections: [
      ...topics.map((topic, index) => ({
        number: `${number}.${index + 1}`,
        title: topic,
      })),
      {
        number: `${number}.LMR`,
        title: `Chapter ${number} — Last-Minute Revision`,
      },
    ],
  })),
];
