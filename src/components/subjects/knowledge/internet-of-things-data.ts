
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
  entries: readonly string[],
];

const orientationEntries = [
  "Purpose and scope of Internet of Things",
  "Relationship between IoT, M2M, embedded systems, WSN and cloud computing",
  "Approved reference books and source hierarchy",
  "Learning pathway, prerequisites and chapter sequence",
  "How to use the Master Index and Chapter Last-Minute Revision entries",
];

const chapterSource: ChapterSource[] = [
  [
    "1",
    "Introduction, Concepts and Characteristics of IoT",
    [
      "Introduction",
      "definition and characteristics",
      "conceptual framework and architecture",
      "sources, examples, benefits and challenges",
      "Introduction, Concepts and Characteristics of IoT — Chapter Last-Minute Revision",
    ],
  ],
  [
    "2",
    "Physical Design of IoT: Things, Devices and Protocols",
    [
      "Things and physical design",
      "devices and endpoints",
      "device building blocks and interfaces",
      "IoT protocols",
      "Physical Design of IoT: Things, Devices and Protocols — Chapter Last-Minute Revision",
    ],
  ],
  [
    "3",
    "Logical Design: Functional Blocks, Communication Models and APIs",
    [
      "Functional blocks",
      "communication models",
      "communication APIs",
      "service interfaces",
      "Logical Design: Functional Blocks, Communication Models and APIs — Chapter Last-Minute Revision",
    ],
  ],
  [
    "4",
    "IoT Architecture, Levels, Deployment Templates and M2M",
    [
      "IoT levels and deployment templates",
      "layered IoT and M2M architectures",
      "M2M communication",
      "IoT and M2M comparison",
      "SDN and NFV for IoT",
      "IoT Architecture, Levels, Deployment Templates and M2M — Chapter Last-Minute Revision",
    ],
  ],
  [
    "5",
    "IoT Enabling Technologies: WSN, RFID and Embedded Systems",
    [
      "Wireless sensor networks",
      "RFID",
      "embedded systems",
      "cloud computing and big-data analytics as enablers",
      "communication technologies",
      "IoT Enabling Technologies: WSN, RFID and Embedded Systems — Chapter Last-Minute Revision",
    ],
  ],
  [
    "6",
    "Internet Connectivity, IP Addressing and Communication Protocols",
    [
      "Internet connectivity",
      "Internet-based communication",
      "IP addressing",
      "media access control",
      "HTTP, HTTPS, FTP, Telnet and related protocols",
      "sensor and device protocols",
      "Internet Connectivity, IP Addressing and Communication Protocols — Chapter Last-Minute Revision",
    ],
  ],
  [
    "7",
    "Web Connectivity, Gateways, REST, HTTP and WebSockets",
    [
      "Web and message communication protocols",
      "gateways",
      "SOAP and REST",
      "HTTP RESTful services",
      "WebSockets",
      "online component APIs and Web APIs",
      "Web Connectivity, Gateways, REST, HTTP and WebSockets — Chapter Last-Minute Revision",
    ],
  ],
  [
    "8",
    "Sensors, Actuators and Wireless Sensor Networks",
    [
      "Sensor technology",
      "actuators",
      "participatory sensing",
      "industrial and automotive IoT",
      "WSN technologies",
      "RFID and sensor-data communication",
      "Sensors, Actuators and Wireless Sensor Networks — Chapter Last-Minute Revision",
    ],
  ],
  [
    "9",
    "IoT System Design Methodology and Design Principles",
    [
      "Requirements and process specifications",
      "domain and information models",
      "service specifications",
      "IoT levels",
      "functional and operational views",
      "device integration",
      "application development",
      "IoT System Design Methodology and Design Principles — Chapter Last-Minute Revision",
    ],
  ],
  [
    "10",
    "Embedded Platforms, Physical Devices and IoT Prototyping",
    [
      "Embedded computing",
      "prototyping platforms",
      "Raspberry Pi and development boards",
      "Linux",
      "serial, SPI and I2C",
      "Internet/cloud-connected devices",
      "Embedded Platforms, Physical Devices and IoT Prototyping — Chapter Last-Minute Revision",
    ],
  ],
  [
    "11",
    "Python Programming for IoT and Device Interfaces",
    [
      "Python fundamentals",
      "data types and structures",
      "control flow",
      "functions, modules and packages",
      "files, date/time and classes",
      "JSON, XML and HTTP libraries",
      "GPIO and sensor interfaces",
      "Python Programming for IoT and Device Interfaces — Chapter Last-Minute Revision",
    ],
  ],
  [
    "12",
    "IoT Platforms, Servers, Cloud Services and Application APIs",
    [
      "IoT servers and cloud offerings",
      "cloud storage and communication APIs",
      "IoT platforms",
      "cloud service models",
      "web frameworks and REST APIs",
      "cloud compute, storage, databases, messaging and streaming",
      "IoT Platforms, Servers, Cloud Services and Application APIs — Chapter Last-Minute Revision",
    ],
  ],
  [
    "13",
    "IoT Data Acquisition, Storage, Processing and Analytics",
    [
      "Data acquisition and storage",
      "organizing data",
      "enrichment and integration",
      "transactions and enterprise systems",
      "analytics",
      "knowledge acquisition and management",
      "IoT Data Acquisition, Storage, Processing and Analytics — Chapter Last-Minute Revision",
    ],
  ],
  [
    "14",
    "Big Data Technologies and Real-Time IoT Analytics",
    [
      "Big-data requirements",
      "Hadoop",
      "MapReduce",
      "YARN",
      "Oozie",
      "Spark",
      "Storm",
      "batch and real-time analytics",
      "Big Data Technologies and Real-Time IoT Analytics — Chapter Last-Minute Revision",
    ],
  ],
  [
    "15",
    "IoT System Management, NETCONF, YANG and SNMP",
    [
      "Need for systems management",
      "SNMP and limitations",
      "network operator requirements",
      "NETCONF",
      "YANG",
      "NETCONF-YANG management",
      "device-management cases",
      "IoT System Management, NETCONF, YANG and SNMP — Chapter Last-Minute Revision",
    ],
  ],
  [
    "16",
    "IoT Security, Privacy, Vulnerabilities and Access Control",
    [
      "Privacy and security",
      "vulnerabilities and threat analysis",
      "use/misuse cases",
      "layered attacker model",
      "identity management",
      "access control",
      "secure messaging",
      "security models and protocols",
      "IoT Security, Privacy, Vulnerabilities and Access Control — Chapter Last-Minute Revision",
    ],
  ],
  [
    "17",
    "IoT Business Models, Processes and Value Creation",
    [
      "Business models and innovation",
      "value creation",
      "business process integration",
      "enterprise systems",
      "business scenarios",
      "affordability",
      "IoT Business Models, Processes and Value Creation — Chapter Last-Minute Revision",
    ],
  ],
  [
    "18",
    "Domain-Specific IoT Applications and Case Studies",
    [
      "Smart homes",
      "smart cities",
      "environmental monitoring",
      "agriculture",
      "energy",
      "retail and logistics",
      "industrial IoT",
      "healthcare and wearables",
      "connected cars",
      "end-to-end case studies",
      "Domain-Specific IoT Applications and Case Studies — Chapter Last-Minute Revision",
    ],
  ],
];

export const internetOfThingsChapters: KnowledgeChapter[] = [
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
        const isRevision = entry.endsWith(
          "— Chapter Last-Minute Revision",
        );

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
