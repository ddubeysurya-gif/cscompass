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

export const webTechnologiesChapters: KnowledgeChapter[] = [
  {
    number: "0",
    title: "An Outline of Our Study",
    sections: [
      {
        number: "0.1",
        title: "Purpose and Scope of Web Technologies",
      },
      {
        number: "0.2",
        title: "How to Use the Master Index and Source Map",
      },
      {
        number: "0.3",
        title: "Book Structure and Learning Sequence",
      },
      {
        number: "0.4",
        title: "Study Approach and Note-Making",
      },
      {
        number: "0.5",
        title: "Chapter Last-Minute Revision and Self-Assessment",
      },
      {
        number: "0.6",
        title: "Historical Technologies and Modernization Gaps",
      },
    ],
  },

  {
    number: "1",
    title: "Introduction to Computers and the Internet",
    sections: [
      {
        number: "1.1",
        title: "Introduction",
      },
      {
        number: "1.2",
        title: "What Is a Computer?",
      },
      {
        number: "1.3",
        title: "Computer Organization",
      },
      {
        number: "1.4",
        title: "History of the Internet and World Wide Web",
      },
      {
        number: "1.5",
        title: "World Wide Web Consortium (W3C)",
      },
      {
        number: "1.6",
        title: "Web 2.0",
      },
      {
        number: "1.7",
        title: "Personal, Distributed and Client/Server Computing",
      },
      {
        number: "1.8",
        title: "Hardware Trends",
      },
      {
        number: "1.9",
        title: "Key Software Trend: Object Technology",
      },
      {
        number: "1.10",
        title: "JavaScript: Object-Based Scripting for the Web",
      },
      {
        number: "1.11",
        title: "Browser Portability",
      },
      {
        number: "1.12",
        title: "C, C++ and Java",
      },
      {
        number: "1.13",
        title: "BASIC, Visual Basic, Visual C++, C# and .NET",
      },
      {
        number: "1.14",
        title: "Software Technologies",
      },
      {
        number: "1.15",
        title: "Notes about Internet & World Wide Web How to Program, 4/e",
      },
      {
        number: "1.16",
        title: "Web Resources",
      },
      {
        number: "1.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "2",
    title: "Web Browser Basics: Internet Explorer and Firefox",
    sections: [
      {
        number: "2.1",
        title: "Introduction to the Internet Explorer 7 and Firefox 2 Web Browsers",
      },
      {
        number: "2.2",
        title: "Connecting to the Internet",
      },
      {
        number: "2.3",
        title: "Internet Explorer 7 and Firefox 2 Features",
      },
      {
        number: "2.4",
        title: "Customizing Browser Settings",
      },
      {
        number: "2.5",
        title: "Searching the Internet",
      },
      {
        number: "2.6",
        title: "Keeping Track of Your Favorite Sites",
      },
      {
        number: "2.7",
        title: "File Transfer Protocol (FTP)",
      },
      {
        number: "2.8",
        title: "Online Help",
      },
      {
        number: "2.9",
        title: "Other Web Browsers",
      },
      {
        number: "2.10",
        title: "Wrap-Up",
      },
      {
        number: "2.11",
        title: "Web Resources",
      },
      {
        number: "2.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "3",
    title: "Dive Into Web 2.0",
    sections: [
      {
        number: "3.1",
        title: "Introduction",
      },
      {
        number: "3.2",
        title: "What Is Web 2.0?",
      },
      {
        number: "3.3",
        title: "Search",
      },
      {
        number: "3.4",
        title: "Content Networks",
      },
      {
        number: "3.5",
        title: "User-Generated Content",
      },
      {
        number: "3.6",
        title: "Blogging",
      },
      {
        number: "3.7",
        title: "Social Networking",
      },
      {
        number: "3.8",
        title: "Social Media",
      },
      {
        number: "3.9",
        title: "Tagging",
      },
      {
        number: "3.10",
        title: "Social Bookmarking",
      },
      {
        number: "3.11",
        title: "Software Development",
      },
      {
        number: "3.12",
        title: "Rich Internet Applications (RIAs)",
      },
      {
        number: "3.13",
        title: "Web Services, Mashups, Widgets and Gadgets",
      },
      {
        number: "3.14",
        title: "Location-Based Services",
      },
      {
        number: "3.15",
        title: "XML, RSS, Atom, JSON and VoIP",
      },
      {
        number: "3.16",
        title: "Web 2.0 Monetization Models",
      },
      {
        number: "3.17",
        title: "Web 2.0 Business Models",
      },
      {
        number: "3.18",
        title: "Future of the Web",
      },
      {
        number: "3.19",
        title: "Wrap-Up",
      },
      {
        number: "3.20",
        title: "Where to Go for More Web 2.0 Information",
      },
      {
        number: "3.21",
        title: "Web 2.0 Bibliography",
      },
      {
        number: "3.22",
        title: "Web 2.0 Glossary",
      },
      {
        number: "3.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "4",
    title: "Introduction to XHTML",
    sections: [
      {
        number: "4.1",
        title: "Introduction",
      },
      {
        number: "4.2",
        title: "Editing XHTML",
      },
      {
        number: "4.3",
        title: "First XHTML Example",
      },
      {
        number: "4.4",
        title: "W3C XHTML Validation Service",
      },
      {
        number: "4.5",
        title: "Headings",
      },
      {
        number: "4.6",
        title: "Linking",
      },
      {
        number: "4.7",
        title: "Images",
      },
      {
        number: "4.8",
        title: "Special Characters and Horizontal Rules",
      },
      {
        number: "4.9",
        title: "Lists",
      },
      {
        number: "4.10",
        title: "Tables",
      },
      {
        number: "4.11",
        title: "Forms",
      },
      {
        number: "4.12",
        title: "Internal Linking",
      },
      {
        number: "4.13",
        title: "meta Elements",
      },
      {
        number: "4.14",
        title: "Wrap-Up",
      },
      {
        number: "4.15",
        title: "Web Resources",
      },
      {
        number: "4.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "5",
    title: "Cascading Style Sheets (CSS)",
    sections: [
      {
        number: "5.1",
        title: "Introduction",
      },
      {
        number: "5.2",
        title: "Inline Styles",
      },
      {
        number: "5.3",
        title: "Embedded Style Sheets",
      },
      {
        number: "5.4",
        title: "Conflicting Styles",
      },
      {
        number: "5.5",
        title: "Linking External Style Sheets",
      },
      {
        number: "5.6",
        title: "Positioning Elements",
      },
      {
        number: "5.7",
        title: "Backgrounds",
      },
      {
        number: "5.8",
        title: "Element Dimensions",
      },
      {
        number: "5.9",
        title: "Box Model and Text Flow",
      },
      {
        number: "5.10",
        title: "Media Types",
      },
      {
        number: "5.11",
        title: "Building a CSS Drop-Down Menu",
      },
      {
        number: "5.12",
        title: "User Style Sheets",
      },
      {
        number: "5.13",
        title: "CSS 3",
      },
      {
        number: "5.14",
        title: "Wrap-Up",
      },
      {
        number: "5.15",
        title: "Web Resources",
      },
      {
        number: "5.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "6",
    title: "JavaScript: Introduction to Scripting",
    sections: [
      {
        number: "6.1",
        title: "Introduction",
      },
      {
        number: "6.2",
        title: "Simple Program: Displaying a Line of Text in a Web Page",
      },
      {
        number: "6.3",
        title: "Modifying Our First Program",
      },
      {
        number: "6.4",
        title: "Obtaining User Input with prompt Dialogs",
        subsections: [
          {
            number: "6.4.1",
            title: "Dynamic Welcome Page",
          },
          {
            number: "6.4.2",
            title: "Adding Integers",
          },
        ],
      },
      {
        number: "6.5",
        title: "Memory Concepts",
      },
      {
        number: "6.6",
        title: "Arithmetic",
      },
      {
        number: "6.7",
        title: "Decision Making: Equality and Relational Operators",
      },
      {
        number: "6.8",
        title: "Wrap-Up",
      },
      {
        number: "6.9",
        title: "Web Resources",
      },
      {
        number: "6.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "7",
    title: "JavaScript: Control Statements I",
    sections: [
      {
        number: "7.1",
        title: "Introduction",
      },
      {
        number: "7.2",
        title: "Algorithms",
      },
      {
        number: "7.3",
        title: "Pseudocode",
      },
      {
        number: "7.4",
        title: "Control Structures",
      },
      {
        number: "7.5",
        title: "if Selection Statement",
      },
      {
        number: "7.6",
        title: "if…else Selection Statement",
      },
      {
        number: "7.7",
        title: "while Repetition Statement",
      },
      {
        number: "7.8",
        title: "Formulating Algorithms: Counter-Controlled Repetition",
      },
      {
        number: "7.9",
        title: "Formulating Algorithms: Sentinel-Controlled Repetition",
      },
      {
        number: "7.10",
        title: "Formulating Algorithms: Nested Control Statements",
      },
      {
        number: "7.11",
        title: "Assignment Operators",
      },
      {
        number: "7.12",
        title: "Increment and Decrement Operators",
      },
      {
        number: "7.13",
        title: "Wrap-Up",
      },
      {
        number: "7.14",
        title: "Web Resources",
      },
      {
        number: "7.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "8",
    title: "JavaScript: Control Statements II",
    sections: [
      {
        number: "8.1",
        title: "Introduction",
      },
      {
        number: "8.2",
        title: "Essentials of Counter-Controlled Repetition",
      },
      {
        number: "8.3",
        title: "for Repetition Statement",
      },
      {
        number: "8.4",
        title: "Examples Using the for Statement",
      },
      {
        number: "8.5",
        title: "switch Multiple-Selection Statement",
      },
      {
        number: "8.6",
        title: "do…while Repetition Statement",
      },
      {
        number: "8.7",
        title: "break and continue Statements",
      },
      {
        number: "8.8",
        title: "Labeled break and continue Statements",
      },
      {
        number: "8.9",
        title: "Logical Operators",
      },
      {
        number: "8.10",
        title: "Summary of Structured Programming",
      },
      {
        number: "8.11",
        title: "Wrap-Up",
      },
      {
        number: "8.12",
        title: "Web Resources",
      },
      {
        number: "8.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "9",
    title: "JavaScript: Functions",
    sections: [
      {
        number: "9.1",
        title: "Introduction",
      },
      {
        number: "9.2",
        title: "Program Modules in JavaScript",
      },
      {
        number: "9.3",
        title: "Programmer-Defined Functions",
      },
      {
        number: "9.4",
        title: "Function Definitions",
      },
      {
        number: "9.5",
        title: "Random Number Generation",
      },
      {
        number: "9.6",
        title: "Example: Game of Chance",
      },
      {
        number: "9.7",
        title: "Another Example: Random Image Generator",
      },
      {
        number: "9.8",
        title: "Scope Rules",
      },
      {
        number: "9.9",
        title: "JavaScript Global Functions",
      },
      {
        number: "9.10",
        title: "Recursion",
      },
      {
        number: "9.11",
        title: "Recursion vs. Iteration",
      },
      {
        number: "9.12",
        title: "Wrap-Up",
      },
      {
        number: "9.13",
        title: "Web Resources",
      },
      {
        number: "9.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "10",
    title: "JavaScript: Arrays",
    sections: [
      {
        number: "10.1",
        title: "Introduction",
      },
      {
        number: "10.2",
        title: "Arrays",
      },
      {
        number: "10.3",
        title: "Declaring and Allocating Arrays",
      },
      {
        number: "10.4",
        title: "Examples Using Arrays",
      },
      {
        number: "10.5",
        title: "Random Image Generator Using Arrays",
      },
      {
        number: "10.6",
        title: "References and Reference Parameters",
      },
      {
        number: "10.7",
        title: "Passing Arrays to Functions",
      },
      {
        number: "10.8",
        title: "Sorting Arrays",
      },
      {
        number: "10.9",
        title: "Searching Arrays: Linear Search and Binary Search",
      },
      {
        number: "10.10",
        title: "Multidimensional Arrays",
      },
      {
        number: "10.11",
        title: "Building an Online Quiz",
      },
      {
        number: "10.12",
        title: "Wrap-Up",
      },
      {
        number: "10.13",
        title: "Web Resources",
      },
      {
        number: "10.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "11",
    title: "JavaScript: Objects",
    sections: [
      {
        number: "11.1",
        title: "Introduction",
      },
      {
        number: "11.2",
        title: "Introduction to Object Technology",
      },
      {
        number: "11.3",
        title: "Math Object",
      },
      {
        number: "11.4",
        title: "String Object",
        subsections: [
          {
            number: "11.4.1",
            title: "Fundamentals of Characters and Strings",
          },
          {
            number: "11.4.2",
            title: "Methods of the String Object",
          },
          {
            number: "11.4.3",
            title: "Character-Processing Methods",
          },
          {
            number: "11.4.4",
            title: "Searching Methods",
          },
          {
            number: "11.4.5",
            title: "Splitting Strings and Obtaining Substrings",
          },
          {
            number: "11.4.6",
            title: "XHTML Markup Methods",
          },
        ],
      },
      {
        number: "11.5",
        title: "Date Object",
      },
      {
        number: "11.6",
        title: "Boolean and Number Objects",
      },
      {
        number: "11.7",
        title: "document Object",
      },
      {
        number: "11.8",
        title: "window Object",
      },
      {
        number: "11.9",
        title: "Using Cookies",
      },
      {
        number: "11.10",
        title: "Final JavaScript Example",
      },
      {
        number: "11.11",
        title: "Using JSON to Represent Objects",
      },
      {
        number: "11.12",
        title: "Wrap-Up",
      },
      {
        number: "11.13",
        title: "Web Resources",
      },
      {
        number: "11.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "12",
    title: "Document Object Model (DOM): Objects and Collections",
    sections: [
      {
        number: "12.1",
        title: "Introduction",
      },
      {
        number: "12.2",
        title: "Modeling a Document: DOM Nodes and Trees",
      },
      {
        number: "12.3",
        title: "Traversing and Modifying a DOM Tree",
      },
      {
        number: "12.4",
        title: "DOM Collections",
      },
      {
        number: "12.5",
        title: "Dynamic Styles",
      },
      {
        number: "12.6",
        title: "Summary of the DOM Objects and Collections",
      },
      {
        number: "12.7",
        title: "Wrap-Up",
      },
      {
        number: "12.8",
        title: "Web Resources",
      },
      {
        number: "12.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "13",
    title: "JavaScript: Events",
    sections: [
      {
        number: "13.1",
        title: "Introduction",
      },
      {
        number: "13.2",
        title: "Registering Event Handlers",
      },
      {
        number: "13.3",
        title: "Event onload",
      },
      {
        number: "13.4",
        title: "Event onmousemove, the event Object and this",
      },
      {
        number: "13.5",
        title: "Rollovers with onmouseover and onmouseout",
      },
      {
        number: "13.6",
        title: "Form Processing with onfocus and onblur",
      },
      {
        number: "13.7",
        title: "More Form Processing with onsubmit and onreset",
      },
      {
        number: "13.8",
        title: "Event Bubbling",
      },
      {
        number: "13.9",
        title: "More Events",
      },
      {
        number: "13.10",
        title: "Wrap-Up",
      },
      {
        number: "13.11",
        title: "Web Resources",
      },
      {
        number: "13.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "14",
    title: "XML and RSS",
    sections: [
      {
        number: "14.1",
        title: "Introduction",
      },
      {
        number: "14.2",
        title: "XML Basics",
      },
      {
        number: "14.3",
        title: "Structuring Data",
      },
      {
        number: "14.4",
        title: "XML Namespaces",
      },
      {
        number: "14.5",
        title: "Document Type Definitions (DTDs)",
      },
      {
        number: "14.6",
        title: "W3C XML Schema Documents",
      },
      {
        number: "14.7",
        title: "XML Vocabularies",
        subsections: [
          {
            number: "14.7.1",
            title: "MathML™",
          },
          {
            number: "14.7.2",
            title: "Other Markup Languages",
          },
        ],
      },
      {
        number: "14.8",
        title: "Extensible Stylesheet Language and XSL Transformations",
      },
      {
        number: "14.9",
        title: "Document Object Model (DOM)",
      },
      {
        number: "14.10",
        title: "RSS",
      },
      {
        number: "14.11",
        title: "Wrap-Up",
      },
      {
        number: "14.12",
        title: "Web Resources",
      },
      {
        number: "14.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "15",
    title: "Ajax-Enabled Rich Internet Applications",
    sections: [
      {
        number: "15.1",
        title: "Introduction",
      },
      {
        number: "15.2",
        title: "Traditional Web Applications vs. Ajax Applications",
      },
      {
        number: "15.3",
        title: "Rich Internet Applications (RIAs) with Ajax",
      },
      {
        number: "15.4",
        title: "History of Ajax",
      },
      {
        number: "15.5",
        title: "“Raw” Ajax Example Using the XMLHttpRequest Object",
      },
      {
        number: "15.6",
        title: "Using XML and the DOM",
      },
      {
        number: "15.7",
        title: "Creating a Full-Scale Ajax-Enabled Application",
      },
      {
        number: "15.8",
        title: "Dojo Toolkit",
      },
      {
        number: "15.9",
        title: "Wrap-Up",
      },
      {
        number: "15.10",
        title: "Web Resources",
      },
      {
        number: "15.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "16",
    title: "Adobe Flash CS3",
    sections: [
      {
        number: "16.1",
        title: "Introduction",
      },
      {
        number: "16.2",
        title: "Flash Movie Development",
      },
      {
        number: "16.3",
        title: "Learning Flash with Hands-On Examples",
        subsections: [
          {
            number: "16.3.1",
            title: "Creating a Shape with the Oval Tool",
          },
          {
            number: "16.3.2",
            title: "Adding Text to a Button",
          },
          {
            number: "16.3.3",
            title: "Converting a Shape into a Symbol",
          },
          {
            number: "16.3.4",
            title: "Editing Button Symbols",
          },
          {
            number: "16.3.5",
            title: "Adding Keyframes",
          },
          {
            number: "16.3.6",
            title: "Adding Sound to a Button",
          },
          {
            number: "16.3.7",
            title: "Verifying Changes with Test Movie",
          },
          {
            number: "16.3.8",
            title: "Adding Layers to a Movie",
          },
          {
            number: "16.3.9",
            title: "Animating Text with Tweening",
          },
          {
            number: "16.3.10",
            title: "Adding a Text Field",
          },
          {
            number: "16.3.11",
            title: "Adding ActionScript",
          },
        ],
      },
      {
        number: "16.4",
        title: "Publishing Your Flash Movie",
      },
      {
        number: "16.5",
        title: "Creating Special Effects with Flash",
        subsections: [
          {
            number: "16.5.1",
            title: "Importing and Manipulating Bitmaps",
          },
          {
            number: "16.5.2",
            title: "Creating an Advertisement Banner with Masking",
          },
          {
            number: "16.5.3",
            title: "Adding Online Help to Forms",
          },
        ],
      },
      {
        number: "16.6",
        title: "Creating a Website Splash Screen",
      },
      {
        number: "16.7",
        title: "ActionScript",
      },
      {
        number: "16.8",
        title: "Wrap-Up",
      },
      {
        number: "16.9",
        title: "Web Resources",
      },
      {
        number: "16.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "17",
    title: "Adobe Flash CS3: Building an Interactive Game",
    sections: [
      {
        number: "17.1",
        title: "Introduction",
      },
      {
        number: "17.2",
        title: "Object-Oriented Programming",
      },
      {
        number: "17.3",
        title: "Objects in Flash",
      },
      {
        number: "17.4",
        title: "Cannon Game: Preliminary Instructions and Notes",
      },
      {
        number: "17.5",
        title: "Adding a Start Button",
      },
      {
        number: "17.6",
        title: "Creating Moving Objects",
      },
      {
        number: "17.7",
        title: "Adding the Rotating Cannon",
      },
      {
        number: "17.8",
        title: "Adding the Cannonball",
      },
      {
        number: "17.9",
        title: "Adding Sound and Text Objects to the Movie",
      },
      {
        number: "17.10",
        title: "Adding the Time Counter",
      },
      {
        number: "17.11",
        title: "Detecting a Miss",
      },
      {
        number: "17.12",
        title: "Adding Collision Detection",
      },
      {
        number: "17.13",
        title: "Finishing the Game",
      },
      {
        number: "17.14",
        title: "ActionScript 3.0 Elements Introduced in This Chapter",
      },
      {
        number: "17.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "18",
    title: "Adobe Flex 2 and Rich Internet Applications",
    sections: [
      {
        number: "18.1",
        title: "Introduction",
      },
      {
        number: "18.2",
        title: "Flex Platform Overview",
      },
      {
        number: "18.3",
        title: "Creating a Simple User Interface",
      },
      {
        number: "18.4",
        title: "Accessing XML Data from Your Application",
      },
      {
        number: "18.5",
        title: "Interacting with Server-Side Applications",
      },
      {
        number: "18.6",
        title: "Customizing Your User Interface",
      },
      {
        number: "18.7",
        title: "Creating Charts and Graphs",
      },
      {
        number: "18.8",
        title: "Flex 3 Beta",
      },
      {
        number: "18.9",
        title: "Wrap-Up",
      },
      {
        number: "18.10",
        title: "Web Resources",
      },
      {
        number: "18.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "19",
    title: "Microsoft Silverlight and Rich Internet Applications",
    sections: [
      {
        number: "19.1",
        title: "Introduction",
      },
      {
        number: "19.2",
        title: "Platform Overview",
      },
      {
        number: "19.3",
        title: "Silverlight 1.0 Installation and Overview",
      },
      {
        number: "19.4",
        title: "Creating a Movie Viewer for Silverlight 1.0",
        subsections: [
          {
            number: "19.4.1",
            title: "Creating a User Interface In XAML Using Expression Blend",
          },
          {
            number: "19.4.2",
            title: "Using Storyboards",
          },
          {
            number: "19.4.3",
            title: "Creating Controls",
          },
          {
            number: "19.4.4",
            title: "Using JavaScript for Event Handling and DOM Manipulation",
          },
        ],
      },
      {
        number: "19.5",
        title: "Embedding Silverlight in HTML",
      },
      {
        number: "19.6",
        title: "Silverlight Streaming",
      },
      {
        number: "19.7",
        title: "Silverlight 1.1 Installation and Overview",
      },
      {
        number: "19.8",
        title: "Creating a Cover Viewer for Silverlight 1.1 Alpha",
      },
      {
        number: "19.9",
        title: "Building an Application with Third-Party Controls",
      },
      {
        number: "19.10",
        title: "Consuming a Web Service",
        subsections: [
          {
            number: "19.10.1",
            title: "Consuming the HugeInteger Web Service",
          },
        ],
      },
      {
        number: "19.11",
        title: "Silverlight Demos, Games and Web Resources",
      },
      {
        number: "19.12",
        title: "Wrap-Up",
      },
      {
        number: "19.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "20",
    title: "Adobe Dreamweaver CS3",
    sections: [
      {
        number: "20.1",
        title: "Introduction",
      },
      {
        number: "20.2",
        title: "Adobe Dreamweaver CS3",
      },
      {
        number: "20.3",
        title: "Text Styles",
      },
      {
        number: "20.4",
        title: "Images and Links",
      },
      {
        number: "20.5",
        title: "Symbols and Lines",
      },
      {
        number: "20.6",
        title: "Tables",
      },
      {
        number: "20.7",
        title: "Forms",
      },
      {
        number: "20.8",
        title: "Scripting in Dreamweaver",
      },
      {
        number: "20.9",
        title: "Spry Framework for Creating Ajax Applications",
      },
      {
        number: "20.10",
        title: "Site Management",
      },
      {
        number: "20.11",
        title: "Wrap-Up",
      },
      {
        number: "20.12",
        title: "Web Resources",
      },
      {
        number: "20.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "21",
    title: "Web Servers (IIS and Apache)",
    sections: [
      {
        number: "21.1",
        title: "Introduction",
      },
      {
        number: "21.2",
        title: "HTTP Transactions",
      },
      {
        number: "21.3",
        title: "Multitier Application Architecture",
      },
      {
        number: "21.4",
        title: "Client-Side Scripting versus Server-Side Scripting",
      },
      {
        number: "21.5",
        title: "Accessing Web Servers",
      },
      {
        number: "21.6",
        title: "Microsoft Internet Information Services (IIS)",
        subsections: [
          {
            number: "21.6.1",
            title: "Microsoft Internet Information Services (IIS) 5.1 and 6.0",
          },
          {
            number: "21.6.2",
            title: "Microsoft Internet Information Services (IIS) 7.0",
          },
        ],
      },
      {
        number: "21.7",
        title: "Apache HTTP Server",
      },
      {
        number: "21.8",
        title: "Requesting Documents",
      },
      {
        number: "21.9",
        title: "Web Resources",
      },
      {
        number: "21.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "22",
    title: "Database: SQL, MySQL, ADO.NET 2.0 and Java DB",
    sections: [
      {
        number: "22.1",
        title: "Introduction",
      },
      {
        number: "22.2",
        title: "Relational Databases",
      },
      {
        number: "22.3",
        title: "Relational Database Overview: A books Database",
      },
      {
        number: "22.4",
        title: "SQL",
        subsections: [
          {
            number: "22.4.1",
            title: "Basic SELECT Query",
          },
          {
            number: "22.4.2",
            title: "WHERE Clause",
          },
          {
            number: "22.4.3",
            title: "ORDER BY Clause",
          },
          {
            number: "22.4.4",
            title: "Combining Data from Multiple Tables: INNER JOIN",
          },
          {
            number: "22.4.5",
            title: "INSERT Statement",
          },
          {
            number: "22.4.6",
            title: "UPDATE Statement",
          },
          {
            number: "22.4.7",
            title: "DELETE Statement",
          },
        ],
      },
      {
        number: "22.5",
        title: "MySQL",
      },
      {
        number: "22.6",
        title: "Instructions for Installing MySQL",
      },
      {
        number: "22.7",
        title: "Instructions for Setting Up a MySQL User Account",
      },
      {
        number: "22.8",
        title: "Creating a Database in MySQL",
      },
      {
        number: "22.9",
        title: "ADO.NET Object Model",
      },
      {
        number: "22.10",
        title: "Java DB/Apache Derby",
      },
      {
        number: "22.11",
        title: "Wrap-Up",
      },
      {
        number: "22.12",
        title: "Web Resources",
      },
      {
        number: "22.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "23",
    title: "PHP",
    sections: [
      {
        number: "23.1",
        title: "Introduction",
      },
      {
        number: "23.2",
        title: "PHP Basics",
      },
      {
        number: "23.3",
        title: "String Processing and Regular Expressions",
        subsections: [
          {
            number: "23.3.1",
            title: "Comparing Strings",
          },
          {
            number: "23.3.2",
            title: "Regular Expressions",
          },
        ],
      },
      {
        number: "23.4",
        title: "Form Processing and Business Logic",
      },
      {
        number: "23.5",
        title: "Connecting to a Database",
      },
      {
        number: "23.6",
        title: "Using Cookies",
      },
      {
        number: "23.7",
        title: "Dynamic Content",
      },
      {
        number: "23.8",
        title: "Operator Precedence Chart",
      },
      {
        number: "23.9",
        title: "Wrap-Up",
      },
      {
        number: "23.10",
        title: "Web Resources",
      },
      {
        number: "23.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "24",
    title: "Ruby on Rails",
    sections: [
      {
        number: "24.1",
        title: "Introduction",
      },
      {
        number: "24.2",
        title: "Ruby",
      },
      {
        number: "24.3",
        title: "Rails Framework",
      },
      {
        number: "24.4",
        title: "ActionController and ActionView",
      },
      {
        number: "24.5",
        title: "A Database-Driven Web Application",
      },
      {
        number: "24.6",
        title: "Case Study: Message Forum",
        subsections: [
          {
            number: "24.6.1",
            title: "Logging In and Logging Out",
          },
          {
            number: "24.6.2",
            title: "Embellishing the Models",
          },
          {
            number: "24.6.3",
            title: "Generating Scaffold Code",
          },
          {
            number: "24.6.4",
            title: "Forum Controller and Forum Views",
          },
          {
            number: "24.6.5",
            title: "Message Controller and Message Views",
          },
          {
            number: "24.6.6",
            title: "Ajax-Enabled Rails Applications",
          },
        ],
      },
      {
        number: "24.7",
        title: "Script.aculo.us",
      },
      {
        number: "24.8",
        title: "Wrap-Up",
      },
      {
        number: "24.9",
        title: "Web Resources",
      },
      {
        number: "24.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "25",
    title: "ASP.NET 2.0 and ASP.NET Ajax",
    sections: [
      {
        number: "25.1",
        title: "Introduction",
      },
      {
        number: "25.2",
        title: "Creating and Running a Simple Web Form Example",
        subsections: [
          {
            number: "25.2.1",
            title: "Examining an ASPX File",
          },
          {
            number: "25.2.2",
            title: "Examining a Code-Behind File",
          },
          {
            number: "25.2.3",
            title: "Relationship Between an ASPX File and a Code-Behind File",
          },
          {
            number: "25.2.4",
            title: "How the Code in an ASP.NET Web Page Executes",
          },
          {
            number: "25.2.5",
            title: "Examining the XHTML Generated by an ASP.NET Application",
          },
          {
            number: "25.2.6",
            title: "Building an ASP.NET Web Application",
          },
        ],
      },
      {
        number: "25.3",
        title: "Web Controls",
        subsections: [
          {
            number: "25.3.1",
            title: "Text and Graphics Controls",
          },
          {
            number: "25.3.2",
            title: "AdRotator Control",
          },
          {
            number: "25.3.3",
            title: "Validation Controls",
          },
        ],
      },
      {
        number: "25.4",
        title: "Session Tracking",
        subsections: [
          {
            number: "25.4.1",
            title: "Cookies",
          },
          {
            number: "25.4.2",
            title: "Session Tracking with HttpSessionState",
          },
        ],
      },
      {
        number: "25.5",
        title: "Case Study: Connecting to a Database in ASP.NET",
        subsections: [
          {
            number: "25.5.1",
            title: "Building a Web Form That Displays Data from a Database",
          },
          {
            number: "25.5.2",
            title: "Modifying the Code-Behind File for the Guestbook Application",
          },
        ],
      },
      {
        number: "25.6",
        title: "Case Study: Secure Books Database Application",
        subsections: [
          {
            number: "25.6.1",
            title: "Examining the Completed Secure Books Database Application",
          },
          {
            number: "25.6.2",
            title: "Creating the Secure Books Database Application",
          },
        ],
      },
      {
        number: "25.7",
        title: "ASP.NET Ajax",
      },
      {
        number: "25.8",
        title: "Wrap-Up",
      },
      {
        number: "25.9",
        title: "Web Resources",
      },
      {
        number: "25.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "26",
    title: "JavaServer Faces Web Applications",
    sections: [
      {
        number: "26.1",
        title: "Introduction",
      },
      {
        number: "26.2",
        title: "Java Web Technologies",
        subsections: [
          {
            number: "26.2.1",
            title: "Servlets",
          },
          {
            number: "26.2.2",
            title: "JavaServer Pages",
          },
          {
            number: "26.2.3",
            title: "JavaServer Faces",
          },
          {
            number: "26.2.4",
            title: "Web Technologies in Netbeans",
          },
        ],
      },
      {
        number: "26.3",
        title: "Creating and Running a Simple Application in Netbeans",
        subsections: [
          {
            number: "26.3.1",
            title: "Examining a JSP File",
          },
          {
            number: "26.3.2",
            title: "Examining a Page Bean File",
          },
          {
            number: "26.3.3",
            title: "Event-Processing Life Cycle",
          },
          {
            number: "26.3.4",
            title: "Relationship Between the JSP and Page Bean Files",
          },
          {
            number: "26.3.5",
            title: "Examining the XHTML Generated by a Java Web Application",
          },
          {
            number: "26.3.6",
            title: "Building a Web Application in Netbeans",
          },
        ],
      },
      {
        number: "26.4",
        title: "JSF Components",
        subsections: [
          {
            number: "26.4.1",
            title: "Text and Graphics Components",
          },
          {
            number: "26.4.2",
            title: "Validation Using Validator Components and Custom Validators",
          },
        ],
      },
      {
        number: "26.5",
        title: "Session Tracking",
        subsections: [
          {
            number: "26.5.1",
            title: "Cookies",
          },
          {
            number: "26.5.2",
            title: "Session Tracking with the SessionBean Object",
          },
        ],
      },
      {
        number: "26.6",
        title: "Wrap-Up",
      },
      {
        number: "26.7",
        title: "Web Resources",
      },
      {
        number: "26.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "27",
    title: "Ajax-Enabled JavaServer Faces Web Applications",
    sections: [
      {
        number: "27.1",
        title: "Introduction",
      },
      {
        number: "27.2",
        title: "Accessing Databases in Web Applications",
        subsections: [
          {
            number: "27.2.1",
            title: "Building a Web Application That Displays Data from a Database",
          },
          {
            number: "27.2.2",
            title: "Modifying the Page Bean File for the AddressBook Application",
          },
        ],
      },
      {
        number: "27.3",
        title: "Ajax-Enabled JSF Components",
      },
      {
        number: "27.4",
        title: "AutoComplete Text Field and Virtual Forms",
        subsections: [
          {
            number: "27.4.1",
            title: "Configuring Virtual Forms",
          },
          {
            number: "27.4.2",
            title: "JSP File with Virtual Forms and an AutoComplete Text Field",
          },
          {
            number: "27.4.3",
            title: "Providing Suggestions for an AutoComplete Text Field",
          },
        ],
      },
      {
        number: "27.5",
        title: "Google Maps Map Viewer Component",
        subsections: [
          {
            number: "27.5.1",
            title: "Obtaining a Google Maps API Key",
          },
          {
            number: "27.5.2",
            title: "Adding a Map Viewer Component to a Page",
          },
          {
            number: "27.5.3",
            title: "JSP File with a Map Viewer Component",
          },
          {
            number: "27.5.4",
            title: "Page Bean That Displays a Map in the Map Viewer Component",
          },
        ],
      },
      {
        number: "27.6",
        title: "Wrap-Up",
      },
      {
        number: "27.7",
        title: "Web Resources",
      },
      {
        number: "27.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "28",
    title: "Web Services",
    sections: [
      {
        number: "28.1",
        title: "Introduction",
      },
      {
        number: "28.2",
        title: "Java Web Services Basics",
      },
      {
        number: "28.3",
        title: "Creating, Publishing, Testing and Describing a Web Service",
        subsections: [
          {
            number: "28.3.2",
            title: "Defining the HugeInteger Web Service in Netbeans",
          },
          {
            number: "28.3.3",
            title: "Publishing the HugeInteger Web Service from Netbeans",
          },
        ],
      },
      {
        number: "28.4",
        title: "Consuming a Web Service",
        subsections: [
          {
            number: "28.4.2",
            title: "Consuming the HugeInteger Web Service",
          },
        ],
      },
      {
        number: "28.5",
        title: "SOAP",
      },
      {
        number: "28.6",
        title: "Session Tracking in Web Services",
        subsections: [
          {
            number: "28.6.1",
            title: "Creating a Blackjack Web Service",
          },
          {
            number: "28.6.2",
            title: "Consuming the Blackjack Web Service",
          },
        ],
      },
      {
        number: "28.7",
        title: "Consuming a Database-Driven Web Service from a Web Application",
      },
      {
        number: "28.8",
        title: "Passing an Object of a User-Defined Type to a Web Service",
      },
      {
        number: "28.9",
        title: "REST-Based Web Services in ASP.NET",
        subsections: [
          {
            number: "28.9.1",
            title: "REST-Based Web Service Functionality",
          },
          {
            number: "28.9.2",
            title: "Creating an ASP.NET REST-Based Web Service",
          },
          {
            number: "28.9.3",
            title: "Adding Data Components to a Web Service",
          },
        ],
      },
      {
        number: "28.10",
        title: "Wrap-Up",
      },
      {
        number: "28.11",
        title: "Web Resources",
      },
      {
        number: "28.REV",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },

  {
    number: "A–F",
    title: "Appendices and Supporting Learning Resources",
    sections: [
      {
        number: "E.1",
        title: "Introduction",
      },
      {
        number: "F.1",
        title: "Introduction",
      },
      {
        number: "E.2",
        title: "Abbreviating Binary Numbers as Octal and Hexadecimal Numbers",
      },
      {
        number: "F.2",
        title: "Unicode Transformation Formats",
      },
      {
        number: "E.3",
        title: "Converting Octal and Hexadecimal Numbers to Binary Numbers",
      },
      {
        number: "F.3",
        title: "Characters and Glyphs",
      },
      {
        number: "E.4",
        title: "Converting from Binary, Octal or Hexadecimal to Decimal",
      },
      {
        number: "F.4",
        title: "Advantages/Disadvantages of Unicode",
      },
      {
        number: "E.5",
        title: "Converting from Decimal to Binary, Octal or Hexadecimal",
      },
      {
        number: "F.5",
        title: "Unicode Consortium’s Website",
      },
      {
        number: "E.6",
        title: "Negative Binary Numbers: Two’s Complement Notation",
      },
      {
        number: "F.6",
        title: "Using Unicode",
      },
      {
        number: "F.7",
        title: "Character Ranges",
      },
      {
        number: "APP-A",
        title: "XHTML Special Characters",
      },
      {
        number: "APP-B",
        title: "XHTML Colors",
      },
      {
        number: "APP-C",
        title: "JavaScript Operator Precedence Chart",
      },
      {
        number: "APP-D",
        title: "ASCII Character Set",
      },
      {
        number: "APP-E",
        title: "Number Systems",
      },
      {
        number: "APP-F",
        title: "Unicode",
      },
    ],
  },
];
