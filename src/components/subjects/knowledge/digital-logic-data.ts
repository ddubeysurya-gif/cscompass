
/** CS Compass — Digital Logic & Digital Design Master Index v1.0.
 * Source: approved workbook. Jain (primary); Mano & Ciletti (supplementary); Wakerly (additional, limited contents extract). */
export type KnowledgeSection = { id?: string; number: string; title: string; subsections?: KnowledgeSection[] };
export type KnowledgeChapter = { id?: string; slug?: string; part?: string; number: string; title: string; sections: KnowledgeSection[] };
type IndexEntry = [id: string, title: string, coverage: string];
type IndexChapter = [id: string, number: string, title: string, part: string, entries: IndexEntry[]];

const index: IndexChapter[] = [
  ["DL00", "0", "An Outline of Our Study", "Chapter 0 — An Outline of Our Study", [
    ["DL0.1", "Introduction to Digital Logic and Digital Design", "The meaning, scope and role of digital logic in digital systems."],
    ["DL0.2", "Applications of Digital Systems in Computing and Electronics", "Examples of digital logic in computers, communication and electronic devices."],
    ["DL0.3", "Mathematical Foundations for Digital Logic", "Basic algebra, binary arithmetic, Boolean operations and truth tables."],
    ["DL0.4", "How to Study Digital Logic: Concepts, Circuits and Problem-Solving", "A learning approach covering concepts, derivations, circuit analysis and design practice."],
    ["DL0.5", "Overview of the Subject Syllabus and Chapter Structure", "A roadmap of the seven parts and the progression through the subject."],
  ]],
  ["DL01", "1", "Introduction to Digital Systems and Digital Signals", "Part I — Digital Systems, Number Systems and Codes", [
    ["DL01-T01", "Digital systems and their characteristics", "Digital and analog systems; Advantages and limitations of digital systems; Applications of digital systems"],
    ["DL01-T02", "Digital signals and information representation", "Binary signals and logic levels; Waveforms and pulse concepts; Basic digital signal parameters"],
    ["DL01-T03", "Basic digital circuits and components", "Digital circuit blocks; Logic functions and circuit representation; Integrated circuit overview"],
    ["DL01-T04", "Digital system structure", "Inputs, processing, storage and outputs; Combinational and sequential systems; System-level examples"],
    ["DL01-T05", "Applications and design considerations", "Computing and communication applications; Reliability and noise considerations; Design constraints"],
    ["DL01-REV", "Introduction to Digital Systems and Digital Signals — Last-Minute Revision", "Key definitions; number representations and Boolean identities; truth tables; circuit diagrams; design procedures; characteristic and excitation tables; timing concepts; worked examples; common errors; exam-focused recall."],
  ]],
  ["DL02", "2", "Number Systems, Number Conversions and Binary Arithmetic", "Part I — Digital Systems, Number Systems and Codes", [
    ["DL02-T01", "Number systems and positional representation", "Decimal, binary, octal and hexadecimal systems; Radix and positional weights; Representation of integers"],
    ["DL02-T02", "Number-system conversions", "Decimal-to-binary and binary-to-decimal; Octal and hexadecimal conversions; Fractional number conversions"],
    ["DL02-T03", "Binary arithmetic", "Binary addition and subtraction; Binary multiplication and division; Arithmetic examples"],
    ["DL02-T04", "Octal and hexadecimal arithmetic", "Arithmetic in octal and hexadecimal; Conversion-based arithmetic; Applications"],
    ["DL02-T05", "Binary storage and representation", "Bit, nibble, byte and word; Representation ranges; Storage interpretation"],
    ["DL02-REV", "Number Systems, Number Conversions and Binary Arithmetic — Last-Minute Revision", "Key definitions; number representations and Boolean identities; truth tables; circuit diagrams; design procedures; characteristic and excitation tables; timing concepts; worked examples; common errors; exam-focused recall."],
  ]],
  ["DL03", "3", "Signed Numbers, Complements and Arithmetic Operations", "Part I — Digital Systems, Number Systems and Codes", [
    ["DL03-T01", "Signed number representations", "Sign-magnitude representation; One's complement representation; Two's complement representation"],
    ["DL03-T02", "Complements and subtraction", "Diminished-radix complements; Radix complements; Subtraction using complements"],
    ["DL03-T03", "Signed binary arithmetic", "Signed addition and subtraction; Overflow detection; Range and representation limits"],
    ["DL03-T04", "Binary arithmetic circuits", "Adder and subtractor concepts; Carry and borrow; Arithmetic logic overview"],
    ["DL03-T05", "Numerical problem solving", "Representation conversion exercises; Signed arithmetic examples; Common errors and checks"],
    ["DL03-REV", "Signed Numbers, Complements and Arithmetic Operations — Last-Minute Revision", "Key definitions; number representations and Boolean identities; truth tables; circuit diagrams; design procedures; characteristic and excitation tables; timing concepts; worked examples; common errors; exam-focused recall."],
  ]],
  ["DL04", "4", "Binary Codes, Error Detection and Error Correction", "Part I — Digital Systems, Number Systems and Codes", [
    ["DL04-T01", "Weighted and non-weighted codes", "8421 BCD and other weighted codes; Excess-3 code; Gray code"],
    ["DL04-T02", "Alphanumeric and special-purpose codes", "ASCII and character representation; Other character codes; Code conversion concepts"],
    ["DL04-T03", "Code conversion", "Binary-to-Gray and Gray-to-binary; BCD conversions; Design of code converters"],
    ["DL04-T04", "Error detection", "Parity bits; Error-detecting code concepts; Limitations of detection"],
    ["DL04-T05", "Error correction", "Hamming distance; Hamming code fundamentals; Single-bit error correction"],
    ["DL04-REV", "Binary Codes, Error Detection and Error Correction — Last-Minute Revision", "Key definitions; number representations and Boolean identities; truth tables; circuit diagrams; design procedures; characteristic and excitation tables; timing concepts; worked examples; common errors; exam-focused recall."],
  ]],
  ["DL05", "5", "Boolean Algebra, Boolean Functions and Logic Gates", "Part II — Boolean Algebra and Logic Minimization", [
    ["DL05-T01", "Boolean algebra fundamentals", "Boolean variables and operators; Axioms and postulates; Basic identities"],
    ["DL05-T02", "Boolean algebra theorems", "Commutative, associative and distributive laws; Absorption and De Morgan's theorems; Duality principle"],
    ["DL05-T03", "Boolean functions", "Truth tables and expressions; Minterms and maxterms; Function representation"],
    ["DL05-T04", "Basic and universal logic gates", "AND, OR and NOT gates; NAND and NOR gates; XOR and XNOR gates"],
    ["DL05-T05", "Logic gate implementation", "Gate symbols and truth tables; Equivalent gate networks; Integrated logic gates"],
    ["DL05-REV", "Boolean Algebra, Boolean Functions and Logic Gates — Last-Minute Revision", "Key definitions; number representations and Boolean identities; truth tables; circuit diagrams; design procedures; characteristic and excitation tables; timing concepts; worked examples; common errors; exam-focused recall."],
  ]],
  ["DL06", "6", "Canonical Forms, Standard Forms and Boolean Function Representation", "Part II — Boolean Algebra and Logic Minimization", [
    ["DL06-T01", "Boolean expressions and forms", "Sum-of-products form; Product-of-sums form; Standard and canonical forms"],
    ["DL06-T02", "Minterms and maxterms", "Canonical SOP; Canonical POS; Index notation"],
    ["DL06-T03", "Truth-table representation", "Deriving expressions from truth tables; Function complement; Multiple-output functions"],
    ["DL06-T04", "Boolean expression transformations", "Algebraic manipulation; Complementation and duality; Equivalent expressions"],
    ["DL06-T05", "Logic function implementation", "Two-level logic networks; Multi-level expressions; Implementation trade-offs"],
    ["DL06-REV", "Canonical Forms, Standard Forms and Boolean Function Representation — Last-Minute Revision", "Key definitions; number representations and Boolean identities; truth tables; circuit diagrams; design procedures; characteristic and excitation tables; timing concepts; worked examples; common errors; exam-focused recall."],
  ]],
  ["DL07", "7", "Boolean Function Simplification: Karnaugh Maps and Don't-Care Conditions", "Part II — Boolean Algebra and Logic Minimization", [
    ["DL07-T01", "Purpose and principles of minimization", "Literal and gate reduction; Prime implicants; Essential prime implicants"],
    ["DL07-T02", "Karnaugh maps", "Two- and three-variable maps; Four-variable maps; Adjacency and wraparound"],
    ["DL07-T03", "SOP and POS minimization", "Grouping minterms; Grouping maxterms; Selecting minimal expressions"],
    ["DL07-T04", "Don't-care conditions", "Meaning and representation; Using don't-care terms; Choosing useful groupings"],
    ["DL07-T05", "Larger maps and practical considerations", "Five- and six-variable map concepts; Multiple-output simplification; Limitations of K-map methods"],
    ["DL07-REV", "Boolean Function Simplification: Karnaugh Maps and Don't-Care Conditions — Last-Minute Revision", "Key definitions; number representations and Boolean identities; truth tables; circuit diagrams; design procedures; characteristic and excitation tables; timing concepts; worked examples; common errors; exam-focused recall."],
  ]],
  ["DL08", "8", "Tabulation Method, NAND/NOR Implementation and Gate-Level Minimization", "Part II — Boolean Algebra and Logic Minimization", [
    ["DL08-T01", "Quine-McCluskey tabulation method", "Minterm grouping; Combining terms; Prime implicant chart"],
    ["DL08-T02", "Selecting minimum expressions", "Essential prime implicants; Covering remaining minterms; Cost comparison"],
    ["DL08-T03", "NAND-only and NOR-only implementation", "NAND-NAND realization; NOR-NOR realization; Bubble pushing and De Morgan transformations"],
    ["DL08-T04", "Other gate-level implementations", "XOR/XNOR realization; Two-level logic structures; Technology-aware implementation"],
    ["DL08-T05", "Hazards and minimization trade-offs", "Static hazards overview; Redundant terms for hazard removal; Area and delay considerations"],
    ["DL08-REV", "Tabulation Method, NAND/NOR Implementation and Gate-Level Minimization — Last-Minute Revision", "Key definitions; number representations and Boolean identities; truth tables; circuit diagrams; design procedures; characteristic and excitation tables; timing concepts; worked examples; common errors; exam-focused recall."],
  ]],
  ["DL09", "9", "Fundamentals, Analysis and Design of Combinational Circuits", "Part III — Combinational Logic Design", [
    ["DL09-T01", "Combinational circuit fundamentals", "Definition and characteristics; Logic diagrams and truth tables; Analysis versus design"],
    ["DL09-T02", "Analysis procedure", "Deriving Boolean expressions; Constructing truth tables; Verifying circuit behaviour"],
    ["DL09-T03", "Design procedure", "Problem specification; Truth-table construction; Simplification and implementation"],
    ["DL09-T04", "Combinational circuit examples", "Code and function converters; Control and selection circuits; Multi-output circuits"],
    ["DL09-T05", "Design evaluation", "Functional correctness; Gate count and propagation delay; Design documentation"],
    ["DL09-REV", "Fundamentals, Analysis and Design of Combinational Circuits — Last-Minute Revision", "Key definitions; number representations and Boolean identities; truth tables; circuit diagrams; design procedures; characteristic and excitation tables; timing concepts; worked examples; common errors; exam-focused recall."],
  ]],
  ["DL10", "10", "Arithmetic Circuits: Adders, Subtractors, Multipliers and ALU", "Part III — Combinational Logic Design", [
    ["DL10-T01", "Half adders and full adders", "Sum and carry equations; Truth tables; Cascaded addition"],
    ["DL10-T02", "Adder architectures", "Ripple-carry adders; Carry propagation; Adder performance concepts"],
    ["DL10-T03", "Subtractor circuits", "Half and full subtractors; Adder-subtractor circuits; Two's-complement implementation"],
    ["DL10-T04", "Multiplication and decimal arithmetic", "Binary multiplication; BCD/decimal adder concepts; Partial products"],
    ["DL10-T05", "Arithmetic logic unit", "ALU functions; Selection and control inputs; Basic ALU design"],
    ["DL10-REV", "Arithmetic Circuits: Adders, Subtractors, Multipliers and ALU — Last-Minute Revision", "Key definitions; number representations and Boolean identities; truth tables; circuit diagrams; design procedures; characteristic and excitation tables; timing concepts; worked examples; common errors; exam-focused recall."],
  ]],
  ["DL11", "11", "Multiplexers, Demultiplexers, Decoders and Encoders", "Part III — Combinational Logic Design", [
    ["DL11-T01", "Multiplexers", "Selection lines and data inputs; Truth table and Boolean expression; Multiplexer-based function implementation"],
    ["DL11-T02", "Demultiplexers", "Data distribution; Enable inputs; Applications"],
    ["DL11-T03", "Decoders", "Binary decoders; Enable-controlled decoders; Decoder applications"],
    ["DL11-T04", "Encoders and priority encoders", "Basic encoders; Priority encoding; Valid-output concepts"],
    ["DL11-T05", "Display and selection circuits", "Display decoding and drivers; Cascading MSI devices; Circuit design examples"],
    ["DL11-REV", "Multiplexers, Demultiplexers, Decoders and Encoders — Last-Minute Revision", "Key definitions; number representations and Boolean identities; truth tables; circuit diagrams; design procedures; characteristic and excitation tables; timing concepts; worked examples; common errors; exam-focused recall."],
  ]],
  ["DL12", "12", "Comparators, Code Converters, Parity Circuits and Other Combinational Systems", "Part III — Combinational Logic Design", [
    ["DL12-T01", "Magnitude comparators", "Equality comparison; Greater-than and less-than outputs; Cascaded comparison"],
    ["DL12-T02", "Code converters", "BCD and binary conversion; Gray-code conversion; Display code conversion"],
    ["DL12-T03", "Parity generators and checkers", "Even and odd parity; XOR-based implementation; Error detection examples"],
    ["DL12-T04", "MSI combinational circuits", "Integrated circuit building blocks; Combining decoders and multiplexers; Arithmetic MSI blocks"],
    ["DL12-T05", "Integrated design examples", "Combinational subsystem design; Specification-to-circuit workflow; Testing and verification"],
    ["DL12-REV", "Comparators, Code Converters, Parity Circuits and Other Combinational Systems — Last-Minute Revision", "Key definitions; number representations and Boolean identities; truth tables; circuit diagrams; design procedures; characteristic and excitation tables; timing concepts; worked examples; common errors; exam-focused recall."],
  ]],
  ["DL13", "13", "Sequential Logic Fundamentals, Latches and Flip-Flops", "Part IV — Sequential Logic Design", [
    ["DL13-T01", "Sequential circuit fundamentals", "Combinational versus sequential circuits; State and feedback; Clocked and unclocked systems"],
    ["DL13-T02", "Latches", "SR latch; Gated SR latch; D latch"],
    ["DL13-T03", "Flip-flop fundamentals", "SR and JK flip-flops; D and T flip-flops; Characteristic tables and equations"],
    ["DL13-T04", "Clocking and triggering", "Level triggering; Edge triggering; Clock signals"],
    ["DL13-T05", "Flip-flop applications", "Basic storage elements; Asynchronous set and reset; Timing considerations"],
    ["DL13-REV", "Sequential Logic Fundamentals, Latches and Flip-Flops — Last-Minute Revision", "Key definitions; number representations and Boolean identities; truth tables; circuit diagrams; design procedures; characteristic and excitation tables; timing concepts; worked examples; common errors; exam-focused recall."],
  ]],
  ["DL14", "14", "Flip-Flop Characteristics, Excitation Tables and Sequential Circuit Design", "Part IV — Sequential Logic Design", [
    ["DL14-T01", "Flip-flop characteristic and excitation tables", "Characteristic equations; Excitation requirements; Comparing flip-flop types"],
    ["DL14-T02", "Sequential circuit analysis", "State equations; State tables; State diagrams"],
    ["DL14-T03", "Sequential circuit design", "Design specification; State assignment; Implementation using flip-flops"],
    ["DL14-T04", "Flip-flop conversion", "Converting between flip-flop types; Using excitation tables; Conversion examples"],
    ["DL14-T05", "Timing and design verification", "Setup and hold concepts; Propagation delay; Checking state transitions"],
    ["DL14-REV", "Flip-Flop Characteristics, Excitation Tables and Sequential Circuit Design — Last-Minute Revision", "Key definitions; number representations and Boolean identities; truth tables; circuit diagrams; design procedures; characteristic and excitation tables; timing concepts; worked examples; common errors; exam-focused recall."],
  ]],
  ["DL15", "15", "Registers, Shift Registers and Counters", "Part IV — Sequential Logic Design", [
    ["DL15-T01", "Registers", "Register structure; Parallel loading; Register transfer"],
    ["DL15-T02", "Shift registers", "Serial-in serial-out; Serial-in parallel-out; Parallel-in serial-out and parallel-in parallel-out"],
    ["DL15-T03", "Asynchronous or ripple counters", "Binary ripple counters; Modulus and state sequence; Timing limitations"],
    ["DL15-T04", "Synchronous counters", "Synchronous binary counters; Up/down counters; Design using flip-flops"],
    ["DL15-T05", "Special counters and applications", "Ring and Johnson counters; Decade and programmable counters; Counter applications"],
    ["DL15-REV", "Registers, Shift Registers and Counters — Last-Minute Revision", "Key definitions; number representations and Boolean identities; truth tables; circuit diagrams; design procedures; characteristic and excitation tables; timing concepts; worked examples; common errors; exam-focused recall."],
  ]],
  ["DL16", "16", "Finite-State Machines, State Reduction and State Assignment", "Part IV — Sequential Logic Design", [
    ["DL16-T01", "Finite-state machine fundamentals", "States, inputs and outputs; Mealy and Moore machines; State diagrams"],
    ["DL16-T02", "State tables and machine representation", "State transition tables; Output tables; State encoding"],
    ["DL16-T03", "State reduction", "Equivalent states; Implication and partition methods; Reduced state machines"],
    ["DL16-T04", "State assignment", "Binary and other encodings; Assignment considerations; Effect on logic complexity"],
    ["DL16-T05", "FSM design examples", "Sequence detectors; Controller design; Implementation and verification"],
    ["DL16-REV", "Finite-State Machines, State Reduction and State Assignment — Last-Minute Revision", "Key definitions; number representations and Boolean identities; truth tables; circuit diagrams; design procedures; characteristic and excitation tables; timing concepts; worked examples; common errors; exam-focused recall."],
  ]],
  ["DL17", "17", "Timing Analysis, Hazards and Reliable Sequential Circuit Design", "Part IV — Sequential Logic Design", [
    ["DL17-T01", "Timing parameters", "Propagation and contamination delay; Setup and hold time; Clock period and frequency"],
    ["DL17-T02", "Timing analysis", "Critical paths; Timing constraints; Timing diagrams"],
    ["DL17-T03", "Hazards in digital circuits", "Static and dynamic hazards; Logic hazards in combinational circuits; Hazard detection"],
    ["DL17-T04", "Race conditions and reliable design", "Race concepts in sequential circuits; Race-free design principles; Avoiding unintended latches"],
    ["DL17-T05", "Practical design considerations", "Clock distribution concepts; Synchronization overview; Verification of timing behaviour"],
    ["DL17-REV", "Timing Analysis, Hazards and Reliable Sequential Circuit Design — Last-Minute Revision", "Key definitions; number representations and Boolean identities; truth tables; circuit diagrams; design procedures; characteristic and excitation tables; timing concepts; worked examples; common errors; exam-focused recall."],
  ]],
  ["DL18", "18", "Semiconductor Memories, Memory Organization and Error Control", "Part V — Memory and Programmable Logic", [
    ["DL18-T01", "Memory fundamentals", "Memory organization and terminology; Address, data and control lines; Capacity and word size"],
    ["DL18-T02", "RAM organization and operation", "Static RAM; Dynamic RAM; Memory read and write cycles"],
    ["DL18-T03", "Read-only and non-volatile memories", "ROM and PROM; EPROM and EEPROM; Flash memory"],
    ["DL18-T04", "Memory expansion and interfacing", "Memory decoding; Address-space organization; Expanding memory size"],
    ["DL18-T05", "Memory reliability and error control", "Parity and error detection; Error-correcting codes; Memory performance concepts"],
    ["DL18-REV", "Semiconductor Memories, Memory Organization and Error Control — Last-Minute Revision", "Key definitions; number representations and Boolean identities; truth tables; circuit diagrams; design procedures; characteristic and excitation tables; timing concepts; worked examples; common errors; exam-focused recall."],
  ]],
  ["DL19", "19", "Programmable Logic Devices: ROM, PLA, PAL, CPLD and FPGA", "Part V — Memory and Programmable Logic", [
    ["DL19-T01", "Programmable logic fundamentals", "Programmable logic concepts; Fixed versus programmable logic; Design flow"],
    ["DL19-T02", "ROM-based logic implementation", "ROM as a logic device; Truth-table implementation; Address and output organization"],
    ["DL19-T03", "PLA and PAL", "Programmable AND/OR structures; PLA design; PAL design and limitations"],
    ["DL19-T04", "Complex programmable devices", "CPLD architecture overview; FPGA architecture overview; Logic blocks and interconnect"],
    ["DL19-T05", "Programmable logic applications", "Device selection considerations; Design verification; Practical implementation examples"],
    ["DL19-REV", "Programmable Logic Devices: ROM, PLA, PAL, CPLD and FPGA — Last-Minute Revision", "Key definitions; number representations and Boolean identities; truth tables; circuit diagrams; design procedures; characteristic and excitation tables; timing concepts; worked examples; common errors; exam-focused recall."],
  ]],
  ["DL20", "20", "Register Transfer Level Design, Control Logic and Algorithmic State Machines", "Part VI — Digital System Design and Hardware Description Languages", [
    ["DL20-T01", "Register transfer level concepts", "RTL notation; Register transfers and microoperations; Control signals"],
    ["DL20-T02", "RTL design methodology", "Datapath and control unit; Register-level operations; Design specification"],
    ["DL20-T03", "Algorithmic state machines", "ASM charts; State boxes and decision boxes; ASM-to-circuit translation"],
    ["DL20-T04", "Control logic design", "Hardwired control concepts; Control sequence generation; Datapath-control coordination"],
    ["DL20-T05", "RTL design examples", "Sequential arithmetic units; Multiplexer-based designs; Design verification"],
    ["DL20-REV", "Register Transfer Level Design, Control Logic and Algorithmic State Machines — Last-Minute Revision", "Key definitions; number representations and Boolean identities; truth tables; circuit diagrams; design procedures; characteristic and excitation tables; timing concepts; worked examples; common errors; exam-focused recall."],
  ]],
  ["DL21", "21", "Hardware Description Languages: VHDL and Verilog Fundamentals", "Part VI — Digital System Design and Hardware Description Languages", [
    ["DL21-T01", "HDL fundamentals", "Purpose of hardware description languages; Structural, dataflow and behavioural descriptions; Simulation and synthesis"],
    ["DL21-T02", "VHDL fundamentals", "Entity and architecture; Signals, processes and concurrent statements; Combinational circuit descriptions"],
    ["DL21-T03", "Verilog fundamentals", "Modules and ports; Data types and operators; Procedural and continuous assignments"],
    ["DL21-T04", "HDL modelling of digital circuits", "Combinational logic modelling; Sequential logic modelling; Registers and counters"],
    ["DL21-T05", "HDL verification and implementation", "Testbenches and simulation; Synthesizable coding practices; FPGA implementation overview"],
    ["DL21-REV", "Hardware Description Languages: VHDL and Verilog Fundamentals — Last-Minute Revision", "Key definitions; number representations and Boolean identities; truth tables; circuit diagrams; design procedures; characteristic and excitation tables; timing concepts; worked examples; common errors; exam-focused recall."],
  ]],
  ["DL22", "22", "Digital Logic Families, Interfacing, Timing Circuits and Practical Digital Design", "Part VII — Digital Electronics and Practical Design", [
    ["DL22-T01", "Digital logic family characteristics", "Logic levels and noise margins; Fan-in and fan-out; Power dissipation and propagation delay"],
    ["DL22-T02", "Bipolar logic families", "RTL, DTL and TTL overview; Schottky and ECL concepts; Family comparisons"],
    ["DL22-T03", "MOS and CMOS logic families", "MOS logic concepts; CMOS operation and characteristics; Low-voltage and BiCMOS overview"],
    ["DL22-T04", "Interfacing and tri-state logic", "TTL-CMOS interfacing; CMOS-ECL interfacing concepts; Tri-state outputs"],
    ["DL22-T05", "Timing circuits and practical design", "Schmitt trigger; Monostable and astable multivibrators; 555 timer and pulse generation"],
    ["DL22-REV", "Digital Logic Families, Interfacing, Timing Circuits and Practical Digital Design — Last-Minute Revision", "Key definitions; number representations and Boolean identities; truth tables; circuit diagrams; design procedures; characteristic and excitation tables; timing concepts; worked examples; common errors; exam-focused recall."],
  ]],
];

export const digitalLogicChapters: KnowledgeChapter[] = index.map(
  ([id, number, title, part, entries]) => ({
    id,
    slug: number === "0"
      ? "an-outline-of-our-study"
      : title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    part,
    number,
    title,
    sections: entries.map(([entryId, entryTitle, coverage]) => {
      const isRevision = entryId.endsWith("-REV");
      const topicNumber = number === "0"
        ? entryId.replace("DL", "")
        : isRevision
          ? `${number}.R`
          : `${number}.${Number(entryId.match(/T(\d+)$/)?.[1] ?? 0)}`;

      const subsections = coverage
        .split(";")
        .map((item) => item.trim())
        .filter(Boolean);

      return {
        id: entryId,
        number: topicNumber,
        title: entryTitle,
        ...(subsections.length
          ? {
              subsections: subsections.map((item, index) => ({
                number: `${topicNumber}.${index + 1}`,
                title: item,
              })),
            }
          : {}),
      };
    }),
  }),
);
