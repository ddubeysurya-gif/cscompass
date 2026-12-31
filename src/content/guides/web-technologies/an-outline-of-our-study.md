
# Chapter 0: An Outline of Our Study

**CS COMPASS • STUDENT STUDY GUIDE**

*Orientation, curriculum roadmap, and practical study guide for Web Technologies.*

- **Subject:** Web Technologies
- **Coverage:** Chapters 0–28 and Appendices A–F
- **Reference:** Deitel & Deitel, *Internet & World Wide Web How to Program* (4th ed.)

> **How to use this guide:** Read Chapter 0 before beginning the technical chapters. It explains what Web Technologies covers, how to navigate the Master Index and source material, how every chapter fits into the learning sequence, and how to study, practise, and revise effectively.

---

## 0.1 Purpose and Scope of Web Technologies

Web Technologies is the study of the standards, protocols, languages, tools, runtimes, servers, databases, and architectural approaches used to create and operate applications and information systems on the Internet and the World Wide Web. It spans the browser-facing experience, client/server communication, persistent data storage, and distributed services.

### Purpose and objectives

Prepare to move from static document authoring to interactive, client/server, database-backed, multitier web applications while emphasizing structured programming, object-based/object-oriented design, and cross-browser awareness.

### Scope and boundaries

The subject progresses through four broad stages:

1. **Computing, browser, and Web 2.0 foundations (Chapters 0–3):** Establish the computing, Internet, browser, and Web 2.0 concepts required for the technical material.
2. **Client-side foundations (Chapters 4–15):** Cover markup, styling, JavaScript, the DOM, events, XML, and Ajax.
3. **Rich Internet application platforms and authoring tools (Chapters 16–20):** Examine rich-client platforms and visual web-authoring tools.
4. **Server-side and service technologies (Chapters 21–28):** Progress through web servers, databases, server-side frameworks, and web services.

Appendices A–F provide supporting reference material.

### Major applications and examination relevance

The subject supports websites, interactive browser applications, database-backed systems, and distributed services. Its concepts may inform examination questions on web fundamentals, markup, scripting, HTTP, XML/JSON, SQL, client/server architecture, and service models.

Relevance and weightage vary by examination; always check the official syllabus and question pattern.

### Related computer science areas

| Related CS area | How it supports Web Technologies |
|---|---|
| Computer organization and operating systems | Hardware, software, processes, files, and execution environments. |
| Computer networks | Communication, TCP/IP, HTTP, FTP, addressing, and data transfer. |
| Programming and OOP | Scripting, modularity, objects, events, and application logic. |
| Data structures and algorithms | Structured data processing, searching, sorting, and program reasoning. |
| Database management systems | Persistence, relational design, SQL queries, and data-backed applications. |
| Software engineering | Multitier architecture, maintainability, testing, and service contracts. |

---

## 0.2 How to Use the Master Index and Source Map

### Prerequisite knowledge

Prerequisites are preparation aids rather than barriers to entry. Separate essential starting familiarity from specialist knowledge needed only in later chapters.

| Level | Recommended preparation | If you need a refresher |
|---|---|---|
| Essential starting familiarity | Basic computer use, files and folders, text editing, and web browser navigation. | Review basic computer and Internet concepts alongside Chapters 1–2. |
| Helpful programming foundation | Variables, arithmetic, Boolean conditions, sequence, selection, repetition, and basic problem-solving. | Work carefully through Chapters 6–10 and practise each example. |
| Helpful related knowledge | Basic networking, relational database ideas, and object-oriented programming concepts. | Review related subject notes in parallel when those ideas arise. |
| Later specialist dependencies | Visual Basic and .NET for Sections 19.8–19.10 and Chapter 25; Java SE 6 for Chapters 26–27 and Sections 28.2–28.8. | Check the chapter dependencies before starting those branches; they are not universal entry requirements. |

### Navigating CS Compass notes and reference material

- **Master Index and chapter sequence:** Use the index numbering (Chapters 0–28, `.REV` entries, and Appendices A–F) to track progress without skipping prerequisites.
- **Topics and subsections:** Read conceptual explanations before memorizing syntax; identify assumptions and how components interact.
- **Examples, diagrams, and tables:** Predict output or behaviour before reading solutions, and reconstruct architecture diagrams to verify understanding.
- **Reference book and appendices:** Pair chapter notes with *Internet & World Wide Web How to Program* (4th ed.) and Appendices A–F for character sets, colors, operator precedence, ASCII, number systems, and Unicode.
- **Resource expectations:** Use revision entries after first-time study, and rely only on learning resources visibly published in your course rather than assuming external videos, hosted sandboxes, or auto-graders are included.

---

## 0.3 Book Structure and Learning Sequence

The roadmap below summarizes the entries in the Web Technologies Master Index in the recommended learning sequence. Each chapter summary outlines its topic coverage, objectives, skills, applications, and connections with other chapters.

### Chapter 0: An Outline of Our Study

- **Overview:** Orientation chapter defining subject scope, index navigation, learning sequence, study approach, revision, and historical context.
- **Topics covered:** 0.1–0.6 (purpose/scope, index/source map, book structure, study approach, revision/self-assessment, historical modernization gaps).
- **Objectives and skills:** Understand course structure and build self-directed planning and navigation habits.
- **Importance and connections:** Prevents ad-hoc reading across the syllabus and governs Chapters 1–28 and Appendices A–F.

### Chapter 1: Introduction to Computers and the Internet

- **Overview:** Orientation to computing hardware, language translation, Internet/Web history, standards, Web 2.0, and software paradigms.
- **Topics covered:** 1.1–1.3, 1.5–1.17, and 1.REV (computer organization, W3C, Web 2.0, client/server computing, hardware/object trends, JavaScript, browser portability, C/C++/Java, .NET, software technologies).
- **Objectives and skills:** Distinguish hardware, software, and translation models; trace TCP/IP, HTTP, and W3C roles; build architectural vocabulary.
- **Importance and connections:** Sets the mental model for every chapter that follows, bridging into Chapters 2–3 and supporting Chapters 4–28.

### Chapter 2: Web Browser Basics: Internet Explorer and Firefox

- **Overview:** Practical introduction to Internet connectivity and navigating, configuring, searching, and transferring files with IE7 and Firefox 2.
- **Topics covered:** 2.1–2.11 and 2.REV (URLs, HTTP/HTTPS, tabs, history, AutoComplete, offline browsing, downloads, source inspection, settings/cache, search, favorites/bookmarks, FTP, help, other browsers).
- **Objectives and skills:** Explain connectivity basics, inspect page source, manage cache/privacy settings, and distinguish HTTP from FTP.
- **Importance and connections:** Builds on Chapter 1 and supports browser-based inspection in Chapters 4–13.

### Chapter 3: Dive Into Web 2.0

- **Overview:** Survey of participatory web ecosystems, community platforms, RIAs, data formats, monetization, and early Semantic Web ideas.
- **Topics covered:** 3.1–3.22 and 3.REV (search, content networks, UGC, blogging, social networking/media, tagging, bookmarking, RIAs, mashups/widgets, XML/RSS/Atom/JSON/VoIP, business/monetization models, future of the web, bibliography, glossary).
- **Objectives and skills:** Identify architectural drivers of Web 2.0, API/mashup trade-offs, and data-interchange formats.
- **Importance and connections:** Complements Chapter 1 and previews client/service technologies detailed in Chapters 4–28.

### Chapter 4: Introduction to XHTML

- **Overview:** Structured markup authoring, validation, media embedding, tables, forms, and metadata using XHTML.
- **Topics covered:** 4.1–4.15 and 4.REV (editing, validation, headings, linking, images, special characters/rules, lists, tables, forms, internal linking, meta elements, wrap-up, resources).
- **Objectives and skills:** Author well-formed XHTML documents, validate against W3C checks, and structure interactive forms and tables.
- **Importance and connections:** Depends on Chapter 2 and provides the structural DOM layer for Chapters 5–15 and server form handlers.

### Chapter 5: Cascading Style Sheets (CSS)

- **Overview:** Visual presentation, cascade precedence, layout boxes, positioning, media rules, and CSS 3 concepts.
- **Topics covered:** 5.1–5.15 and 5.REV (inline/embedded/external styles, conflicting styles, positioning, backgrounds, dimensions, box model/text flow, media types, drop-down menu, user styles, CSS 3).
- **Objectives and skills:** Control specificity and inheritance, apply the box model and positioning, and separate presentation from structure.
- **Importance and connections:** Builds on Chapter 4 and supports dynamic styling in Chapter 12 and RIA chapters.

### Chapter 6: JavaScript: Introduction to Scripting

- **Overview:** First steps in client-side scripting, I/O dialogs, memory concepts, arithmetic, and relational decision-making.
- **Topics covered:** 6.1–6.9 (including 6.4.1–6.4.2) and 6.REV (simple output, prompt dialogs, memory concepts, arithmetic, equality/relational operators).
- **Objectives and skills:** Embed and run JavaScript in web pages, convert numeric inputs, and trace memory and comparisons.
- **Importance and connections:** Follows Chapters 4–5 and serves as the direct prerequisite for Chapter 7 control statements.

### Chapter 7: JavaScript: Control Statements I

- **Overview:** Algorithmic thinking, pseudocode, structured selection/repetition, and compound assignment/unary operators.
- **Topics covered:** 7.1–7.14 and 7.REV (algorithms, pseudocode, `if`, `if...else`, `while`, counter- and sentinel-controlled repetition, nested control, assignment/increment/decrement operators).
- **Objectives and skills:** Translate problems into pseudocode, construct termination-safe loops, and trace operator side effects.
- **Importance and connections:** Builds on Chapter 6 and feeds directly into Chapter 8 advanced control structures.

### Chapter 8: JavaScript: Control Statements II

- **Overview:** Counter-controlled `for` loops, multi-way `switch` branching, `do...while`, jump statements, logical operators, and structured programming.
- **Topics covered:** 8.1–8.12 and 8.REV (`for`, `switch`, `do...while`, `break`/`continue`, labeled jumps, logical operators, structured programming summary).
- **Objectives and skills:** Select appropriate iteration/selection constructs and combine Boolean conditions cleanly.
- **Importance and connections:** Extends Chapter 7 and prepares you for modularization in Chapter 9.

### Chapter 9: JavaScript: Functions

- **Overview:** Modularization, programmer-defined functions, randomness, scope, global functions, and recursion vs. iteration.
- **Topics covered:** 9.1–9.13 and 9.REV (program modules, definitions, random generation, game/image examples, scope rules, global functions, recursion vs. iteration).
- **Objectives and skills:** Decompose scripts into reusable functions, reason about scope, and compare recursive vs. iterative trade-offs.
- **Importance and connections:** Builds on Chapter 8 and supports array processing in Chapter 10.

### Chapter 10: JavaScript: Arrays

- **Overview:** Indexed and multidimensional arrays, parameter passing, sorting, linear/binary search, and an online quiz example.
- **Topics covered:** 10.1–10.13 and 10.REV (declaration/allocation, examples, references, passing arrays to functions, sorting, linear/binary search, multidimensional arrays, online quiz).
- **Objectives and skills:** Manipulate 1D/2D arrays, pass references safely, and contrast linear vs. binary search.
- **Importance and connections:** Builds on Chapter 9 and prepares you for objects and collections in Chapters 11–12.

### Chapter 11: JavaScript: Objects

- **Overview:** Object-based scripting, built-in objects (`Math`, `String`, `Date`, `Boolean`, `Number`, `document`, `window`), cookies, and JSON.
- **Topics covered:** 11.1–11.13 (including 11.4.1–11.4.6) and 11.REV (object technology, built-in objects, cookies, JSON object representation).
- **Objectives and skills:** Process strings/dates/numbers, use browser objects, persist cookies, and serialize objects as JSON.
- **Importance and connections:** Builds on Chapter 10 and enables DOM trees (Chapter 12) and Flash/Flex tracks (Chapters 16, 18).

### Chapter 12: Document Object Model (DOM): Objects and Collections

- **Overview:** Tree representation of web documents, traversal, dynamic node modification, collections, and runtime style updates.
- **Topics covered:** 12.1–12.8 and 12.REV (DOM nodes/trees, traversing and modifying trees, collections, dynamic styles, object summary).
- **Objectives and skills:** Map markup to node hierarchies, modify elements dynamically, and update CSS from scripts.
- **Importance and connections:** Depends on Chapters 4–11 and feeds Chapter 13 events and Chapter 15 Ajax.

### Chapter 13: JavaScript: Events

- **Overview:** Event-driven browser programming, handler registration, lifecycle/pointer/form events, and bubbling.
- **Topics covered:** 13.1–13.11 and 13.REV (registration, `onload`, `onmousemove`/`event`/`this`, rollovers, focus/blur, submit/reset, event bubbling, more events).
- **Objectives and skills:** Bind handlers cleanly, inspect event objects/context, validate forms interactively, and trace propagation.
- **Importance and connections:** Builds on Chapter 12 and supports Chapters 14–15 and Dreamweaver scripting (Section 20.8).

### Chapter 14: XML and RSS

- **Overview:** Self-descriptive structured markup, namespaces, schema validation, vocabularies, XSLT, XML DOM, and RSS syndication.
- **Topics covered:** 14.1–14.12 (including 14.7.1–14.7.2) and 14.REV (XML basics, structuring data, namespaces, DTDs, XML Schema, MathML/other vocabularies, XSLT, DOM, RSS).
- **Objectives and skills:** Author well-formed and validated XML, transform documents with XSLT, and understand RSS feeds.
- **Importance and connections:** Builds on client fundamentals and supports Chapters 15 (Ajax), 18 (Flex), and 19 (Silverlight).

### Chapter 15: Ajax-Enabled Rich Internet Applications

- **Overview:** Asynchronous client/server communication, partial-page updates, `XMLHttpRequest`, XML/DOM integration, and Dojo Toolkit.
- **Topics covered:** 15.1–15.10 and 15.REV (traditional vs. Ajax apps, RIAs, history, raw `XMLHttpRequest`, XML/DOM, full-scale app, Dojo Toolkit).
- **Objectives and skills:** Contrast full-page reloads with asynchronous requests, parse responses into the DOM, and trace network states.
- **Importance and connections:** Synthesizes Chapters 4–14 and feeds Section 20.9 and server-side tiers (Chapters 21–28).

### Chapter 16: Adobe Flash CS3

- **Overview:** Timeline-based vector/bitmap authoring, symbols, animation, masking, and ActionScript fundamentals.
- **Topics covered:** 16.1–16.9 (including 16.3.1–16.3.11 and 16.5.1–16.5.3) and 16.REV (movie development, tools, tweening, publishing, bitmaps/masking, splash screens, ActionScript).
- **Objectives and skills:** Assemble symbols, keyframes, and layers; publish interactive movies; and apply basic ActionScript.
- **Importance and connections:** Branches from Chapter 11 and leads directly into Chapter 17.

### Chapter 17: Adobe Flash CS3: Building an Interactive Game

- **Overview:** Applied game-loop and object-oriented media engineering in Flash CS3 using ActionScript 3.0.
- **Topics covered:** 17.1–17.14 and 17.REV (OOP in Flash, cannon game setup, controls, moving objects, sound/timers, miss/collision detection, ActionScript 3.0 elements).
- **Objectives and skills:** Structure interactive entities, implement motion and collision checks, and manage game state/scoring.
- **Importance and connections:** Directly extends Chapter 16 within rich-client technologies.

### Chapter 18: Adobe Flex 2 and Rich Internet Applications

- **Overview:** Declarative/scripted RIA framework development, XML data binding, server interaction, styling, charts, and Flex 3 Beta notes.
- **Topics covered:** 18.1–18.7, 18.9–18.11 and 18.REV (platform overview, UI creation, XML access, server interaction, customization, charts/graphs, Flex 3 Beta, wrap-up, and web resources).
- **Objectives and skills:** Build component-driven RIAs, consume XML/server endpoints, and visualize structured datasets.
- **Importance and connections:** Connects to Chapters 11 and 14 and parallels service consumption in Chapter 28.

### Chapter 19: Microsoft Silverlight and Rich Internet Applications

- **Overview:** Cross-browser rich media and XAML/JavaScript/.NET RIA development across Silverlight 1.0 and 1.1 preview workflows.
- **Topics covered:** 19.1–19.12 (including 19.4.1–19.4.4 and 19.10.1) and 19.REV (XAML UI, storyboards, controls, HTML embedding, streaming, third-party controls, web-service consumption).
- **Objectives and skills:** Author declarative XAML interfaces, wire script/DOM interactions, embed media, and invoke web services.
- **Importance and connections:** Links to Chapters 13–14 and uses .NET familiarity shared with Chapter 25.

### Chapter 20: Adobe Dreamweaver CS3

- **Overview:** Visual and code-assisted web authoring, CSS/layout workflows, scripting hooks, Spry Ajax components, and site management.
- **Topics covered:** 20.1–20.12 and 20.REV (text styles, images/links, symbols/rules, tables, forms, scripting, Spry Ajax framework, site management).
- **Objectives and skills:** Manage multi-file sites, generate markup/tables/forms accurately, and integrate Spry Ajax behaviours.
- **Importance and connections:** Draws on XHTML/CSS (Chapters 4–5), JavaScript events (Chapter 13), and Ajax (Chapter 15).

### Chapter 21: Web Servers (IIS and Apache)

- **Overview:** HTTP request/response mechanics, multitier architecture, client vs. server execution, and IIS/Apache administration.
- **Topics covered:** 21.1–21.9 (including 21.6.1–21.6.2) and 21.REV (HTTP transactions, multitier architecture, scripting split, server access, IIS 5.1/6.0/7.0, Apache, document requests).
- **Objectives and skills:** Trace HTTP transactions, separate client and server duties, and understand hosting basics.
- **Importance and connections:** Follows Chapter 15 and underpins all server-side chapters (Chapters 22–28).

### Chapter 22: Database: SQL, MySQL, ADO.NET 2.0 and Java DB

- **Overview:** Relational data modeling, core SQL CRUD/join queries, MySQL setup, and data-access models across .NET and Java.
- **Topics covered:** 22.1–22.12 (including 22.4.1–22.4.7) and 22.REV (relational databases, books schema, `SELECT`/`WHERE`/`ORDER BY`/`INNER JOIN`/`INSERT`/`UPDATE`/`DELETE`, MySQL setup, ADO.NET, Java DB/Derby).
- **Objectives and skills:** Design relational tables, write accurate SQL queries and joins, and configure local databases.
- **Importance and connections:** Depends on Chapter 21 and supplies the data tier for Chapters 23–28.

### Chapter 23: PHP

- **Overview:** Server-side scripting with PHP for strings, regular expressions, form logic, database connectivity, cookies, and dynamic output.
- **Topics covered:** 23.1–23.10 (including 23.3.1–23.3.2) and 23.REV (basics, regex, form processing, DB connection, cookies, dynamic content, operator precedence).
- **Objectives and skills:** Process forms on the server, query MySQL from PHP, manage cookies, and apply precedence rules.
- **Importance and connections:** Builds on Chapters 4, 21, and 22 within server-side technologies.

### Chapter 24: Ruby on Rails

- **Overview:** Convention-driven MVC web development using Ruby and Rails, including scaffolding, forums, Ajax, and Script.aculo.us.
- **Topics covered:** 24.1–24.9 (including 24.6.1–24.6.6) and 24.REV (Ruby, Rails framework, `ActionController`/`ActionView`, DB apps, message forum, Ajax Rails, Script.aculo.us).
- **Objectives and skills:** Map MVC components, build scaffolded CRUD workflows, and add Ajax/UI effects.
- **Importance and connections:** Builds on Chapters 21–22 and parallels PHP, ASP.NET, and JSF tracks.

### Chapter 25: ASP.NET 2.0 and ASP.NET Ajax

- **Overview:** Server-side web forms, code-behind execution, validation controls, session state, database case studies, and ASP.NET Ajax.
- **Topics covered:** 25.1–25.9 (including 25.2.x–25.6.x) and 25.REV (ASPX/code-behind lifecycle, web controls, cookies/`HttpSessionState`, guestbook and secure books apps, ASP.NET Ajax).
- **Objectives and skills:** Explain page lifecycle and generated markup, apply validation, track sessions, and bind database controls.
- **Importance and connections:** Depends on Chapters 21–22 and feeds Section 28.9 REST-based Web Services.

### Chapter 26: JavaServer Faces Web Applications

- **Overview:** Java web application architecture emphasizing JSF components, page beans, lifecycle handling, validation, and session tracking.
- **Topics covered:** 26.1–26.7 (including 26.2.x–26.5.x) and 26.REV (Servlets/JSP/JSF overview, NetBeans workflow, JSP/page bean lifecycle, validators, cookies/`SessionBean`).
- **Objectives and skills:** Contrast Servlets, JSP, and JSF; trace lifecycles; and implement validators and session beans.
- **Importance and connections:** Builds on Chapters 21–22 and precedes Chapter 27 and Sections 28.2–28.8.

### Chapter 27: Ajax-Enabled JavaServer Faces Web Applications

- **Overview:** Database-backed JSF applications enhanced with Ajax components, virtual forms, autocomplete, and Google Maps integration.
- **Topics covered:** 27.1–27.7 (including 27.2.x, 27.4.x, 27.5.x) and 27.REV (DB-backed JSF, Ajax components, virtual forms/autocomplete, Maps API key and viewer).
- **Objectives and skills:** Integrate SQL data with page beans, isolate partial submissions via virtual forms, and embed mapping widgets.
- **Importance and connections:** Extends Chapter 26 and feeds Chapter 28 Web Services.

### Chapter 28: Web Services

- **Overview:** Service-oriented interoperability covering SOAP/WSDL Java web services, session/database/object services, and REST-based ASP.NET services.
- **Topics covered:** 28.1–28.11 (including 28.3.x, 28.4.x, 28.6.x, 28.7.x, 28.9.x) and 28.REV (publishing/consuming services, WSDL, SOAP, sessions, DB/user-defined types, REST).
- **Objectives and skills:** Publish and consume SOAP and RESTful endpoints, interpret WSDL contracts, and pass structured payloads.
- **Importance and connections:** Culminates the server track by building on Chapters 25, 26, and 27.

### Appendices A–F

- **Overview:** Reference tables and foundational encodings supporting markup, scripting, numeric representation, and internationalization.
- **Topics covered:**
  - **Appendix A:** XHTML Special Characters.
  - **Appendix B:** XHTML Colors.
  - **Appendix C:** JavaScript Operator Precedence Chart.
  - **Appendix D:** ASCII Character Set.
  - **Appendix E:** Number Systems (E.1–E.6).
  - **Appendix F:** Unicode (F.1–F.7).
- **Objectives and skills:** Look up entities, colors, ASCII/Unicode mappings, and precedence rules; convert binary, octal, decimal, hexadecimal, and two's-complement values.
- **Importance and connections:** Desk reference used across Chapters 4–13, 14 (XML/UTF), and server-side I/O chapters.

---


## 0.4 Study Approach and Note-Making

### Six-stage study cycle

Use this repeatable cycle for each chapter. It combines conceptual understanding, observation, practical application, recall, and revision.

| Stage | What to do | Expected outcome |
|---|---|---|
| 1. Preview | Read the chapter overview, topic headings, objectives, and prerequisites. | Understand the purpose and boundaries of the chapter. |
| 2. Understand | Study concepts and explanations before memorizing syntax. Identify definitions, relationships, and assumptions. | Build a coherent conceptual model. |
| 3. Observe | Trace examples, diagrams, code, browser behaviour, and request/response flows. Predict results before checking them. | Understand how the concepts operate. |
| 4. Apply | Reproduce examples, modify inputs, solve exercises, and build small practical tasks. | Convert knowledge into usable skills. |
| 5. Recall | Close the notes and explain definitions, processes, syntax, and differences from memory. | Identify gaps in understanding. |
| 6. Review | Revisit errors, summarize key ideas, answer questions, and schedule spaced revision. | Retain knowledge and improve examination readiness. |

### Practical study recommendations

**For conceptual topics**

- Define each term in your own words.
- Identify the problem a technology or protocol solves.
- Compare related concepts using structured tables.
- Draw architecture, lifecycle, and communication diagrams.
- Connect new concepts to previously studied computer science topics.

**For programming and markup topics**

- Type and run examples instead of only reading them.
- Predict output before execution.
- Change one statement or property at a time and observe the result.
- Practise debugging syntax and logical errors.
- Build small examples before attempting integrated applications.

**For browser and client/server topics**

- Inspect the browser's rendered output and source.
- Trace the relationship between HTML, CSS, JavaScript, and the DOM.
- Distinguish client-side execution from server-side processing.
- Follow HTTP requests and responses conceptually.
- Relate database operations to the application interface.

### Note-making framework

Use a consistent structure when preparing personal notes:

1. **Definition:** State the concept accurately and concisely.
2. **Purpose:** Explain why it is needed.
3. **Working:** Describe the process or mechanism.
4. **Syntax or structure:** Record relevant syntax, tags, commands, or components.
5. **Example:** Include a small illustrative example.
6. **Comparison:** Distinguish it from closely related concepts.
7. **Advantages and limitations:** Record relevant strengths and constraints.
8. **Applications:** Identify where it is used.
9. **Common errors:** Note misconceptions and practical mistakes.
10. **Revision questions:** Write questions that test understanding rather than recognition.

Keep examples short and meaningful. Avoid copying large blocks of code without understanding their purpose.

---

## 0.5 Revision and Self-Assessment

### Subject-level learning outcomes

After completing the subject, you should be able to:

1. Explain the Internet, World Wide Web, browser, client/server, and Web 2.0 foundations.
2. Create structured XHTML documents and apply CSS for presentation and layout.
3. Write JavaScript programs using control structures, functions, arrays, and objects.
4. Manipulate document elements through the DOM and respond to browser events.
5. Explain XML, namespaces, validation, XSLT, RSS, and JSON-related concepts.
6. Describe Ajax communication and the development of rich Internet applications.
7. Understand the historical role of Flash, Flex, Silverlight, and Dreamweaver in web development.
8. Explain web server operation and distinguish client-side from server-side processing.
9. Write and understand SQL operations and relational database interactions.
10. Describe server-side application approaches using PHP, Ruby on Rails, ASP.NET, and JavaServer Faces.
11. Explain SOAP, WSDL, REST, and the purpose of web services.
12. Relate web technologies to networking, programming, databases, software engineering, and distributed systems.

### Competency criteria

| Competency | Evidence of achievement |
|---|---|
| Conceptual understanding | Explains key terminology, purposes, and relationships without relying entirely on memorized wording. |
| Technical understanding | Describes the structure and operation of protocols, languages, platforms, and application components. |
| Programming ability | Writes, traces, modifies, and debugs basic examples. |
| Architectural reasoning | Distinguishes browser, server, database, and service responsibilities. |
| Practical application | Connects subject concepts to small web development tasks and realistic use cases. |
| Examination readiness | Answers definitions, comparisons, diagrams, conceptual questions, and applicable problem-solving questions accurately. |

### Chapter completion checklist

Before marking a chapter complete, confirm that you can:

- [ ] Explain its purpose and major concepts.
- [ ] Define important terminology accurately.
- [ ] Describe relevant processes, architecture, or lifecycle.
- [ ] Trace the examples and predict their results.
- [ ] Reproduce important syntax or diagrams where applicable.
- [ ] Distinguish closely related concepts.
- [ ] Identify common errors and limitations.
- [ ] Answer practice questions without depending entirely on notes.
- [ ] Summarize the chapter in a concise revision sheet.
- [ ] Connect the chapter to its prerequisites and subsequent topics.

### Four-level readiness scale

Use this scale honestly when reviewing each chapter.

| Level | Readiness | Description |
|---|---|---|
| 1 | Not started | The chapter has not yet been studied, or its concepts are unfamiliar. |
| 2 | Developing | Basic familiarity exists, but explanations, examples, or questions still require substantial support. |
| 3 | Competent | Main concepts are understood, examples can be followed, and most standard questions can be answered. |
| 4 | Secure | Concepts can be explained independently, examples can be applied or modified, and examination-style questions can be answered confidently. |

### Revision strategy

**First revision — immediately after study**

- Review the chapter summary and key terminology.
- Reconstruct important diagrams and processes.
- Revisit examples that caused difficulty.
- Answer questions without looking at the notes.

**Second revision — after a short interval**

- Recall definitions and comparisons.
- Practise code tracing, syntax, and conceptual questions.
- Identify mistakes from the first revision.
- Update the personal revision sheet.

**Later revisions — before assessment**

- Review chapter summaries and `.REV` entries.
- Practise mixed questions across connected chapters.
- Focus on weak concepts and frequently confused distinctions.
- Recheck the official examination syllabus and question pattern.

### Self-assessment questions

Use these questions to test your overall understanding:

1. How do the Internet and the World Wide Web differ?
2. What responsibilities belong to a web browser, web server, and database?
3. How do XHTML and CSS separate document structure from presentation?
4. How do JavaScript control statements, functions, arrays, and objects support application logic?
5. What is the relationship between the DOM and browser events?
6. How do XML, JSON, and related formats represent or exchange structured information?
7. How does Ajax change the interaction between a browser and a server?
8. What is the role of SQL in a database-backed web application?
9. How do server-side technologies process requests and generate responses?
10. How do SOAP/WSDL-based services differ conceptually from REST-based services?

---

## 0.6 Historical Technologies and Modernization Gaps

### Understanding the historical context

This study sequence reflects the technologies, tools, and development practices presented in the fourth edition of *Internet & World Wide Web How to Program*. Many examples and platform versions belong to an earlier period of web development.

They remain useful for understanding the evolution of web architecture, programming models, protocols, and application design. However, students should distinguish historical implementation details from current production practices.

### Illustrative historical and modern comparisons

The following comparisons are illustrative and non-exhaustive. They provide context for interpreting the technologies in the reference material; they do not replace the prescribed chapter content.

| Historical subject coverage | Modern context or development | What to understand |
|---|---|---|
| XHTML and early HTML authoring | HTML5 and modern semantic HTML | Document structure, semantics, accessibility, and standards evolution. |
| CSS 2 and early CSS 3 material | Modern CSS layout and responsive design | Separation of presentation, flexible layouts, and device adaptation. |
| JavaScript examples from the book | Modern ECMAScript and browser APIs | Language evolution, asynchronous programming, and browser capabilities. |
| DOM and event handling | Modern DOM APIs and event models | Document manipulation, propagation, and interactive interfaces. |
| XML and RSS | XML remains relevant; JSON is widely used in web APIs | Structured data, validation, interchange, and compatibility. |
| Ajax using `XMLHttpRequest` | Fetch API and modern asynchronous patterns | Client/server communication without requiring a full-page reload. |
| Flash and ActionScript | HTML5, CSS, JavaScript, and modern media technologies | Historical rich-client development and the shift toward open web standards. |
| Adobe Flex | Modern component-based application frameworks | Reusable interface components, data binding, and client/server integration. |
| Microsoft Silverlight | Modern browser-native web technologies | Historical plugin-based rich applications and the movement away from browser plugins. |
| Dreamweaver CS3 | Modern code editors and web development environments | Visual authoring, source editing, project management, and development workflows. |
| IIS and Apache examples | Modern web servers, reverse proxies, and cloud hosting | HTTP handling, hosting, configuration, and server responsibilities. |
| PHP, Rails, ASP.NET 2.0, and JSF examples | Current versions and alternative server-side frameworks | Request handling, application architecture, data access, and server-generated responses. |
| SOAP and WSDL | RESTful APIs and other service integration approaches | Service contracts, interoperability, structured messages, and distributed communication. |

### How to study older platforms and examples

When a chapter uses an older product or version:

1. **Understand the prescribed concept first.** Learn the architecture, syntax, workflow, and terminology actually covered in the chapter.
2. **Identify version-specific details.** Record the version or platform assumptions where they affect the example.
3. **Separate concept from implementation.** Understand the underlying programming or architectural principle independently of the historical tool.
4. **Recognize modernization.** Learn the broad direction in which the technology or practice evolved, without substituting newer details for the book's syllabus.
5. **Avoid unsupported assumptions.** Do not assume that an old plugin, tool, framework, or workflow remains available or is suitable for current production use.

### Final guidance

Web Technologies is best understood as a connected subject rather than a collection of unrelated languages and tools. Begin with Internet and browser foundations, progress through client-side structure and behaviour, understand data exchange and rich applications, and then study servers, databases, and web services.

Use the Master Index to maintain sequence, the chapter notes to develop understanding, practical examples to build skills, and revision entries to measure readiness.

**The goal is not merely to remember web terminology. It is to understand how the components of a web application work together.**
