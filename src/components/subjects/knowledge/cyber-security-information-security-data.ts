
export type KnowledgeSection = {
  id: string;
  number: string;
  title: string;
};

export type KnowledgeChapter = {
  id: string;
  slug: string;
  number: string;
  title: string;
  sections: KnowledgeSection[];
};

export const cyberSecurityInformationSecurityChapters: KnowledgeChapter[] = [
  {
    id: "CSIS00",
    slug: "an-outline-of-our-study",
    number: "0",
    title: "An Outline of Our Study",
    sections: [
      {
        id: "CSIS00.01",
        number: "0.1",
        title: "Purpose, Scope and Learning Outcomes",
      },
      {
        id: "CSIS00.02",
        number: "0.2",
        title: "Prerequisite Knowledge",
      },
      {
        id: "CSIS00.03",
        number: "0.3",
        title: "Subject Roadmap and Conceptual Relationships",
      },
      {
        id: "CSIS00.04",
        number: "0.4",
        title: "Core Terminology and Abbreviations",
      },
      {
        id: "CSIS00.05",
        number: "0.5",
        title: "How to Study and Revise This Subject",
      },
    ],
  },
  {
    id: "CSIS01",
    slug: "introduction-to-information-security-and-cyber-security",
    number: "1",
    title: "Introduction to Information Security and Cyber Security",
    sections: [
      {
        id: "CSIS01",
        number: "1.1",
        title: "Core topics and subtopics",
      },
      {
        id: "CSIS01-REV",
        number: "1.R",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    id: "CSIS02",
    slug: "security-principles-models-attacks-threats-and-vulnerabilities",
    number: "2",
    title: "Security Principles, Models, Attacks, Threats and Vulnerabilities",
    sections: [
      {
        id: "CSIS02",
        number: "2.1",
        title: "Core topics and subtopics",
      },
      {
        id: "CSIS02-REV",
        number: "2.R",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    id: "CSIS03",
    slug: "security-risk-management-policies-and-governance",
    number: "3",
    title: "Security Risk Management, Policies and Governance",
    sections: [
      {
        id: "CSIS03",
        number: "3.1",
        title: "Core topics and subtopics",
      },
      {
        id: "CSIS03-REV",
        number: "3.R",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    id: "CSIS04",
    slug: "classical-cryptography-and-cryptanalysis",
    number: "4",
    title: "Classical Cryptography and Cryptanalysis",
    sections: [
      {
        id: "CSIS04",
        number: "4.1",
        title: "Core topics and subtopics",
      },
      {
        id: "CSIS04-REV",
        number: "4.R",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    id: "CSIS05",
    slug: "symmetric-key-cryptography-and-block-ciphers",
    number: "5",
    title: "Symmetric-Key Cryptography and Block Ciphers",
    sections: [
      {
        id: "CSIS05",
        number: "5.1",
        title: "Core topics and subtopics",
      },
      {
        id: "CSIS05-REV",
        number: "5.R",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    id: "CSIS06",
    slug: "advanced-encryption-standard-and-block-cipher-modes",
    number: "6",
    title: "Advanced Encryption Standard and Block Cipher Modes",
    sections: [
      {
        id: "CSIS06",
        number: "6.1",
        title: "Core topics and subtopics",
      },
      {
        id: "CSIS06-REV",
        number: "6.R",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    id: "CSIS07",
    slug: "number-theory-modular-arithmetic-and-finite-fields",
    number: "7",
    title: "Number Theory, Modular Arithmetic and Finite Fields",
    sections: [
      {
        id: "CSIS07",
        number: "7.1",
        title: "Core topics and subtopics",
      },
      {
        id: "CSIS07-REV",
        number: "7.R",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    id: "CSIS08",
    slug: "public-key-cryptography-rsa-diffie-hellman-and-ecc",
    number: "8",
    title: "Public-Key Cryptography: RSA, Diffie–Hellman and ECC",
    sections: [
      {
        id: "CSIS08",
        number: "8.1",
        title: "Core topics and subtopics",
      },
      {
        id: "CSIS08-REV",
        number: "8.R",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    id: "CSIS09",
    slug: "cryptographic-hash-functions-macs-and-message-integrity",
    number: "9",
    title: "Cryptographic Hash Functions, MACs and Message Integrity",
    sections: [
      {
        id: "CSIS09",
        number: "9.1",
        title: "Core topics and subtopics",
      },
      {
        id: "CSIS09-REV",
        number: "9.R",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    id: "CSIS10",
    slug: "digital-signatures-certificates-and-public-key-infrastructure",
    number: "10",
    title: "Digital Signatures, Certificates and Public Key Infrastructure",
    sections: [
      {
        id: "CSIS10",
        number: "10.1",
        title: "Core topics and subtopics",
      },
      {
        id: "CSIS10-REV",
        number: "10.R",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    id: "CSIS11",
    slug: "key-management-distribution-and-random-number-generation",
    number: "11",
    title: "Key Management, Distribution and Random Number Generation",
    sections: [
      {
        id: "CSIS11",
        number: "11.1",
        title: "Core topics and subtopics",
      },
      {
        id: "CSIS11-REV",
        number: "11.R",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    id: "CSIS12",
    slug: "authentication-passwords-biometrics-and-multi-factor-authentication",
    number: "12",
    title: "Authentication, Passwords, Biometrics and Multi-Factor Authentication",
    sections: [
      {
        id: "CSIS12",
        number: "12.1",
        title: "Core topics and subtopics",
      },
      {
        id: "CSIS12-REV",
        number: "12.R",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    id: "CSIS13",
    slug: "authorization-access-control-models-and-security-architecture",
    number: "13",
    title: "Authorization, Access Control Models and Security Architecture",
    sections: [
      {
        id: "CSIS13",
        number: "13.1",
        title: "Core topics and subtopics",
      },
      {
        id: "CSIS13-REV",
        number: "13.R",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    id: "CSIS14",
    slug: "network-security-fundamentals-and-security-protocols",
    number: "14",
    title: "Network Security Fundamentals and Security Protocols",
    sections: [
      {
        id: "CSIS14",
        number: "14.1",
        title: "Core topics and subtopics",
      },
      {
        id: "CSIS14-REV",
        number: "14.R",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    id: "CSIS15",
    slug: "transport-security-ssl-tls-https-and-ssh",
    number: "15",
    title: "Transport Security: SSL/TLS, HTTPS and SSH",
    sections: [
      {
        id: "CSIS15",
        number: "15.1",
        title: "Core topics and subtopics",
      },
      {
        id: "CSIS15-REV",
        number: "15.R",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    id: "CSIS16",
    slug: "ip-security-vpns-and-wireless-network-security",
    number: "16",
    title: "IP Security, VPNs and Wireless Network Security",
    sections: [
      {
        id: "CSIS16",
        number: "16.1",
        title: "Core topics and subtopics",
      },
      {
        id: "CSIS16-REV",
        number: "16.R",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    id: "CSIS17",
    slug: "firewalls-intrusion-detection-and-intrusion-prevention-systems",
    number: "17",
    title: "Firewalls, Intrusion Detection and Intrusion Prevention Systems",
    sections: [
      {
        id: "CSIS17",
        number: "17.1",
        title: "Core topics and subtopics",
      },
      {
        id: "CSIS17-REV",
        number: "17.R",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    id: "CSIS18",
    slug: "malware-viruses-worms-ransomware-and-denial-of-service-attacks",
    number: "18",
    title: "Malware, Viruses, Worms, Ransomware and Denial-of-Service Attacks",
    sections: [
      {
        id: "CSIS18",
        number: "18.1",
        title: "Core topics and subtopics",
      },
      {
        id: "CSIS18-REV",
        number: "18.R",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    id: "CSIS19",
    slug: "software-vulnerabilities-web-application-security-and-secure-development",
    number: "19",
    title: "Software Vulnerabilities, Web Application Security and Secure Development",
    sections: [
      {
        id: "CSIS19",
        number: "19.1",
        title: "Core topics and subtopics",
      },
      {
        id: "CSIS19-REV",
        number: "19.R",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    id: "CSIS20",
    slug: "operating-system-security-and-system-protection",
    number: "20",
    title: "Operating System Security and System Protection",
    sections: [
      {
        id: "CSIS20",
        number: "20.1",
        title: "Core topics and subtopics",
      },
      {
        id: "CSIS20-REV",
        number: "20.R",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    id: "CSIS21",
    slug: "security-auditing-incident-response-digital-forensics-and-cybercrime",
    number: "21",
    title: "Security Auditing, Incident Response, Digital Forensics and Cybercrime",
    sections: [
      {
        id: "CSIS21",
        number: "21.1",
        title: "Core topics and subtopics",
      },
      {
        id: "CSIS21-REV",
        number: "21.R",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
  {
    id: "CSIS22",
    slug: "privacy-legal-and-ethical-issues-and-emerging-security-technologies",
    number: "22",
    title: "Privacy, Legal and Ethical Issues and Emerging Security Technologies",
    sections: [
      {
        id: "CSIS22",
        number: "22.1",
        title: "Core topics and subtopics",
      },
      {
        id: "CSIS22-REV",
        number: "22.R",
        title: "Chapter Last-Minute Revision",
      },
    ],
  },
];
