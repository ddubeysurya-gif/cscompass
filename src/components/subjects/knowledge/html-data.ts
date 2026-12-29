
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

export const htmlChapters: KnowledgeChapter[] = [
  {
    number: "0",
    title: "An Outline of Our Study",
    sections: [
      { number: "0.1", title: "Purpose and scope of HTML" },
      { number: "0.2", title: "Prerequisites and learning approach" },
      { number: "0.3", title: "HTML standards, browsers and development tools" },
      { number: "0.4", title: "How to use the Master Index and source map" },
      { number: "0.5", title: "Learning outcomes, practical exercises and revision strategy" },
    ],
  },
  {
    number: "1",
    title: "Introduction to HTML and the Web",
    sections: [
      { number: "1.1", title: "Role of HTML in web development" },
      { number: "1.2", title: "Web pages, websites and browser-based documents" },
      { number: "1.3", title: "Relationship among HTML, CSS and JavaScript" },
      { number: "1.4", title: "HTML standards and the evolution of HTML" },
      { number: "1.5", title: "Browsers, servers, URLs and the request-response context" },
      { number: "1.LMR", title: "Chapter 1 — Last-Minute Revision" },
    ],
  },
  {
    number: "2",
    title: "HTML Document Structure and Syntax",
    sections: [
      { number: "2.1", title: "Elements, tags and attributes" },
      { number: "2.2", title: "HTML document declaration and root structure" },
      { number: "2.3", title: "Head and body sections" },
      { number: "2.4", title: "Nesting, parent-child relationships and document trees" },
      { number: "2.5", title: "Whitespace, comments and character references" },
      { number: "2.6", title: "Void elements and valid markup" },
      { number: "2.LMR", title: "Chapter 2 — Last-Minute Revision" },
    ],
  },
  {
    number: "3",
    title: "Text, Headings and Semantic Content",
    sections: [
      { number: "3.1", title: "Headings and paragraph elements" },
      { number: "3.2", title: "Line breaks and thematic breaks" },
      { number: "3.3", title: "Emphasis and importance" },
      { number: "3.4", title: "Quotations, citations and definition-related elements" },
      { number: "3.5", title: "Code, preformatted text and technical text elements" },
      { number: "3.6", title: "Semantic meaning versus visual presentation" },
      { number: "3.LMR", title: "Chapter 3 — Last-Minute Revision" },
    ],
  },
  {
    number: "4",
    title: "Lists and Navigation",
    sections: [
      { number: "4.1", title: "Ordered and unordered lists" },
      { number: "4.2", title: "Description lists" },
      { number: "4.3", title: "Nested lists and list structure" },
      { number: "4.4", title: "Navigation regions and link lists" },
      { number: "4.5", title: "Choosing appropriate list semantics" },
      { number: "4.LMR", title: "Chapter 4 — Last-Minute Revision" },
    ],
  },
  {
    number: "5",
    title: "Links and URLs",
    sections: [
      { number: "5.1", title: "Anchor elements and hyperlink syntax" },
      { number: "5.2", title: "Absolute and relative URLs" },
      { number: "5.3", title: "Linking to pages, files and page fragments" },
      { number: "5.4", title: "Email and telephone links" },
      { number: "5.5", title: "Targeting, download and relationship attributes" },
      { number: "5.6", title: "Accessible link text and navigation practices" },
      { number: "5.LMR", title: "Chapter 5 — Last-Minute Revision" },
    ],
  },
  {
    number: "6",
    title: "Images and Graphics in HTML",
    sections: [
      { number: "6.1", title: "Embedding images with img" },
      { number: "6.2", title: "Image sources and alternative text" },
      { number: "6.3", title: "Image dimensions and responsive image concepts" },
      { number: "6.4", title: "Figure and figcaption" },
      { number: "6.5", title: "Picture and source concepts" },
      { number: "6.6", title: "Image maps and historical image techniques" },
      { number: "6.LMR", title: "Chapter 6 — Last-Minute Revision" },
    ],
  },
  {
    number: "7",
    title: "Tables and Tabular Data",
    sections: [
      { number: "7.1", title: "Table structure: table, tr, th and td" },
      { number: "7.2", title: "Table captions and header associations" },
      { number: "7.3", title: "thead, tbody and tfoot" },
      { number: "7.4", title: "Rowspan and colspan" },
      { number: "7.5", title: "Accessible data tables and scope" },
      { number: "7.6", title: "When to use tables and when not to use them" },
      { number: "7.LMR", title: "Chapter 7 — Last-Minute Revision" },
    ],
  },
  {
    number: "8",
    title: "HTML Forms and Input Controls",
    sections: [
      { number: "8.1", title: "Form element and submission model" },
      { number: "8.2", title: "Labels and form-control association" },
      { number: "8.3", title: "Input types and attributes" },
      { number: "8.4", title: "Textarea, select, option and button" },
      { number: "8.5", title: "Fieldset and legend" },
      { number: "8.6", title: "Name, value and form-data basics" },
      { number: "8.LMR", title: "Chapter 8 — Last-Minute Revision" },
    ],
  },
  {
    number: "9",
    title: "Form Validation and Accessible Forms",
    sections: [
      { number: "9.1", title: "Required fields and constraint validation" },
      { number: "9.2", title: "Input type, pattern, min, max and length constraints" },
      { number: "9.3", title: "Browser validation behaviour" },
      { number: "9.4", title: "Accessible labels, instructions and error identification" },
      { number: "9.5", title: "Autocomplete and usability considerations" },
      { number: "9.6", title: "Server-side validation as a complementary requirement" },
      { number: "9.LMR", title: "Chapter 9 — Last-Minute Revision" },
    ],
  },
  {
    number: "10",
    title: "Embedded Content, Audio and Video",
    sections: [
      { number: "10.1", title: "Audio and video elements" },
      { number: "10.2", title: "Source and track elements" },
      { number: "10.3", title: "Captions and subtitles" },
      { number: "10.4", title: "Fallback content and media formats" },
      { number: "10.5", title: "Iframe embedding and security considerations" },
      { number: "10.6", title: "Legacy Flash and plugin-based media as historical material" },
      { number: "10.LMR", title: "Chapter 10 — Last-Minute Revision" },
    ],
  },
  {
    number: "11",
    title: "Semantic HTML and HTML5 Structural Elements",
    sections: [
      { number: "11.1", title: "Semantic markup and document outline concepts" },
      { number: "11.2", title: "Header, nav, main, article, section and aside" },
      { number: "11.3", title: "Footer and address elements" },
      { number: "11.4", title: "Generic containers: div and span" },
      { number: "11.5", title: "Choosing elements by meaning and context" },
      { number: "11.6", title: "Legacy presentational markup and modern alternatives" },
      { number: "11.LMR", title: "Chapter 11 — Last-Minute Revision" },
    ],
  },
  {
    number: "12",
    title: "Metadata, Head Elements and Document Information",
    sections: [
      { number: "12.1", title: "Title and meta elements" },
      { number: "12.2", title: "Character encoding declarations" },
      { number: "12.3", title: "Viewport metadata" },
      { number: "12.4", title: "Description and other metadata concepts" },
      { number: "12.5", title: "Linking external resources and icons" },
      { number: "12.6", title: "Script and stylesheet references at a structural level" },
      { number: "12.LMR", title: "Chapter 12 — Last-Minute Revision" },
    ],
  },
  {
    number: "13",
    title: "Global Attributes, IDs, Classes and Data Attributes",
    sections: [
      { number: "13.1", title: "Global attributes and their purpose" },
      { number: "13.2", title: "id and class attributes" },
      { number: "13.3", title: "data-* custom data attributes" },
      { number: "13.4", title: "title, lang, dir and hidden" },
      { number: "13.5", title: "Content-editable and draggable concepts" },
      { number: "13.6", title: "Attribute syntax, values and valid usage" },
      { number: "13.LMR", title: "Chapter 13 — Last-Minute Revision" },
    ],
  },
  {
    number: "14",
    title: "HTML Accessibility and Inclusive Structure",
    sections: [
      { number: "14.1", title: "Accessible document structure and landmarks" },
      { number: "14.2", title: "Heading hierarchy and meaningful page regions" },
      { number: "14.3", title: "Alternative text and decorative images" },
      { number: "14.4", title: "Accessible forms and control names" },
      { number: "14.5", title: "Keyboard access and focus-related markup considerations" },
      { number: "14.6", title: "ARIA basics and the first rule of ARIA" },
      { number: "14.7", title: "W3C WAI guidance and accessibility checking" },
      { number: "14.LMR", title: "Chapter 14 — Last-Minute Revision" },
    ],
  },
  {
    number: "15",
    title: "HTML APIs and Modern Browser Features",
    sections: [
      { number: "15.1", title: "Overview of browser-provided HTML-related capabilities" },
      { number: "15.2", title: "Details and summary elements" },
      { number: "15.3", title: "Dialog element concepts" },
      { number: "15.4", title: "Template element and reusable markup" },
      { number: "15.5", title: "Custom data attributes with browser scripting context" },
      { number: "15.6", title: "Feature support and progressive enhancement" },
      { number: "15.LMR", title: "Chapter 15 — Last-Minute Revision" },
    ],
  },
  {
    number: "16",
    title: "HTML Validation, Best Practices and Practical Web Development",
    sections: [
      { number: "16.1", title: "HTML conformance and validation" },
      { number: "16.2", title: "Using browser developer tools" },
      { number: "16.3", title: "Debugging malformed markup" },
      { number: "16.4", title: "Semantic, maintainable and readable HTML" },
      { number: "16.5", title: "Cross-browser testing and compatibility checks" },
      { number: "16.6", title: "Project structure and practical page-building workflow" },
      { number: "16.7", title: "Performance, security and maintainability considerations" },
      { number: "16.LMR", title: "Chapter 16 — Last-Minute Revision" },
    ],
  },
];
