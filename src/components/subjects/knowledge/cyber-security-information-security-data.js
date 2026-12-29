"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cyberSecurityInformationSecurityChapters = void 0;
exports.cyberSecurityInformationSecurityChapters = [
    {
        number: "1",
        title: "Overview",
        sections: [
            { number: "1.1", title: "Computer Security Concepts" },
            { number: "1.2", title: "The OSI Security Architecture" },
            { number: "1.3", title: "Security Attacks" },
            { number: "1.4", title: "Security Services" },
            { number: "1.5", title: "Security Mechanisms" },
            { number: "1.6", title: "A Model for Network Security" },
        ],
    },
    {
        number: "2",
        title: "Classical Encryption Techniques",
        sections: [
            { number: "2.1", title: "Symmetric Cipher Model" },
            { number: "2.2", title: "Substitution Techniques" },
            { number: "2.3", title: "Transposition Techniques" },
            { number: "2.4", title: "Rotor Machines" },
            { number: "2.5", title: "Steganography" },
        ],
    },
    {
        number: "3",
        title: "Block Ciphers and the Data Encryption Standard",
        sections: [
            { number: "3.1", title: "Block Cipher Principles" },
            { number: "3.2", title: "The Data Encryption Standard (DES)" },
            { number: "3.3", title: "A DES Example" },
            { number: "3.4", title: "The Strength of DES" },
            { number: "3.5", title: "Differential and Linear Cryptanalysis" },
            { number: "3.6", title: "Block Cipher Design Principles" },
        ],
    },
    {
        number: "4",
        title: "Basic Concepts in Number Theory and Finite Fields",
        sections: [
            { number: "4.1", title: "Divisibility and the Division Algorithm" },
            { number: "4.2", title: "The Euclidean Algorithm" },
            { number: "4.3", title: "Modular Arithmetic" },
            { number: "4.4", title: "Groups, Rings, and Fields" },
            { number: "4.5", title: "Finite Fields of the Form GF(p)" },
            { number: "4.6", title: "Polynomial Arithmetic" },
            { number: "4.7", title: "Finite Fields of the Form GF(2n)" },
        ],
    },
    {
        number: "5",
        title: "Advanced Encryption Standard",
        sections: [
            { number: "5.1", title: "The Origins AES" },
            { number: "5.2", title: "AES Structure" },
            { number: "5.3", title: "AES Round Functions" },
            { number: "5.4", title: "AES Key Expansion" },
            { number: "5.5", title: "An AES Example" },
            { number: "5.6", title: "AES Implementation" },
        ],
    },
    {
        number: "6",
        title: "Block Cipher Operation",
        sections: [
            { number: "6.1", title: "Multiple Encryption and Triple DES" },
            { number: "6.2", title: "Electronic Codebook Mode" },
            { number: "6.3", title: "Cipher Block Chaining Mode" },
            { number: "6.4", title: "Cipher Feedback Mode" },
            { number: "6.5", title: "Output Feedback Mode" },
            { number: "6.6", title: "Counter Mode" },
            {
                number: "6.7",
                title: "XTS Mode for Block-Oriented Storage Devices",
            },
        ],
    },
    {
        number: "7",
        title: "Pseudorandom Number Generation and Stream Ciphers",
        sections: [
            {
                number: "7.1",
                title: "Principles of Pseudorandom Number Generation",
            },
            { number: "7.2", title: "Pseudorandom Number Generators" },
            {
                number: "7.3",
                title: "Pseudorandom Number Generation Using a Block Cipher",
            },
            { number: "7.4", title: "Stream Ciphers" },
            { number: "7.5", title: "RC4" },
            { number: "7.6", title: "True Random Numbers" },
        ],
    },
    {
        number: "8",
        title: "More Number Theory",
        sections: [
            { number: "8.1", title: "Prime Numbers" },
            { number: "8.2", title: "Fermat's and Euler's Theorems" },
            { number: "8.3", title: "Testing for Primality" },
            { number: "8.4", title: "The Chinese Remainder Theorem" },
            { number: "8.5", title: "Discrete Logarithms" },
        ],
    },
    {
        number: "9",
        title: "Public-Key Cryptography and RSA",
        sections: [
            { number: "9.1", title: "Principles of Public-Key Cryptosystems" },
            { number: "9.2", title: "The RSA Algorithm" },
        ],
    },
    {
        number: "10",
        title: "Other Public-Key Cryptosystems",
        sections: [
            { number: "10.1", title: "Diffie-Hellman Key Exchange" },
            { number: "10.2", title: "ElGamal Cryptosystem" },
            { number: "10.3", title: "Elliptic Curve Arithmetic" },
            { number: "10.4", title: "Elliptic Curve Cryptography" },
            {
                number: "10.5",
                title: "Pseudorandom Number Generation Based on an Asymmetric Cipher",
            },
        ],
    },
    {
        number: "11",
        title: "Cryptographic Hash Functions",
        sections: [
            {
                number: "11.1",
                title: "Applications of Cryptographic Hash Functions",
            },
            { number: "11.2", title: "Two Simple Hash Functions" },
            { number: "11.3", title: "Requirements and Security" },
            {
                number: "11.4",
                title: "Hash Functions Based on Cipher Block Chaining",
            },
            { number: "11.5", title: "Secure Hash Algorithm (SHA)" },
            { number: "11.6", title: "SHA-3" },
        ],
    },
    {
        number: "12",
        title: "Message Authentication Codes",
        sections: [
            { number: "12.1", title: "Message Authentication Requirements" },
            { number: "12.2", title: "Message Authentication Functions" },
            { number: "12.3", title: "Message Authentication Codes" },
            { number: "12.4", title: "Security of MACs" },
            { number: "12.5", title: "MACs Based on Hash Functions: HMAC" },
            {
                number: "12.6",
                title: "MACs Based on Block Ciphers: DAA and CMAC",
            },
            { number: "12.7", title: "Authenticated Encryption: CCM and GCM" },
            {
                number: "12.8",
                title: "Pseudorandom Number Generation using Hash Functions and MACs",
            },
        ],
    },
    {
        number: "13",
        title: "Digital Signatures",
        sections: [
            { number: "13.1", title: "Digital Signatures" },
            { number: "13.2", title: "ElGamal Digital Signature Scheme" },
            { number: "13.3", title: "Schnorr Digital Signature Scheme" },
            { number: "13.4", title: "Digital Signature Standard (DSS)" },
        ],
    },
    {
        number: "14",
        title: "Key Management and Distribution",
        sections: [
            {
                number: "14.1",
                title: "Symmetric Key Distribution Using Symmetric Encryption",
            },
            {
                number: "14.2",
                title: "Symmetric Key Distribution Using Asymmetric Encryption",
            },
            { number: "14.3", title: "Distribution of Public Keys" },
            { number: "14.4", title: "X.509 Certificates" },
            { number: "14.5", title: "Public Key Infrastructure" },
        ],
    },
    {
        number: "15",
        title: "User Authentication Protocols",
        sections: [
            { number: "15.1", title: "Remote User Authentication Principles" },
            {
                number: "15.2",
                title: "Remote User Authentication Using Symmetric Encryption",
            },
            { number: "15.3", title: "Kerberos" },
            {
                number: "15.4",
                title: "Remote User Authentication Using Asymmetric Encryption",
            },
            { number: "15.5", title: "Federated Identity Management" },
        ],
    },
    {
        number: "16",
        title: "Transport-Level Security",
        sections: [
            { number: "16.1", title: "Web Security Issues" },
            { number: "16.2", title: "Secure Sockets Layer (SSL)" },
            { number: "16.3", title: "Transport Layer Security (TLS)" },
            { number: "16.4", title: "HTTPS" },
            { number: "16.5", title: "Secure Shell (SSH)" },
        ],
    },
    {
        number: "17",
        title: "Wireless Network Security",
        sections: [
            { number: "17.1", title: "IEEE 802.11 Wireless LAN Overview" },
            { number: "17.2", title: "IEEE 802.11i Wireless LAN Security" },
            { number: "17.3", title: "Wireless Application Protocol Overview" },
            { number: "17.4", title: "Wireless Transport Layer Security" },
            { number: "17.5", title: "WAP End-to-End Security" },
        ],
    },
    {
        number: "18",
        title: "Electronic Mail Security",
        sections: [
            { number: "18.1", title: "Pretty Good Privacy (PGP)" },
            { number: "18.2", title: "S/MIME" },
            { number: "18.3", title: "DomainKeys Identified Mail (DKIM)" },
        ],
    },
    {
        number: "19",
        title: "IP Security",
        sections: [
            { number: "19.1", title: "IP Security Overview" },
            { number: "19.2", title: "IP Security Policy" },
            { number: "19.3", title: "Encapsulating Security Payload" },
            { number: "19.4", title: "Combining Security Associations" },
            { number: "19.5", title: "Internet Key Exchange" },
            { number: "19.6", title: "Cryptographic Suites" },
        ],
    },
    {
        number: "20",
        title: "Intruders",
        sections: [
            { number: "20.1", title: "Intruders" },
            { number: "20.2", title: "Intrusion Detection" },
            { number: "20.3", title: "Password Management" },
        ],
    },
    {
        number: "21",
        title: "Malicious Software",
        sections: [
            { number: "21.1", title: "Types of Malicious Software" },
            { number: "21.2", title: "Viruses" },
            { number: "21.3", title: "Virus Countermeasures" },
            { number: "21.4", title: "Worms" },
            { number: "21.5", title: "Distributed Denial of Service Attacks" },
        ],
    },
    {
        number: "22",
        title: "Firewalls",
        sections: [
            { number: "22.1", title: "The Need for Firewalls" },
            { number: "22.2", title: "Firewall Characteristics" },
            { number: "22.3", title: "Types of Firewalls" },
            { number: "22.4", title: "Firewall Basing" },
            { number: "22.5", title: "Firewall Location and Configurations" },
        ],
    },
    {
        number: "23",
        title: "Legal and Ethical Issues",
        sections: [
            { number: "23.1", title: "Cybercrime and Computer Crime" },
            { number: "23.2", title: "Intellectual Property" },
            { number: "23.3", title: "Privacy" },
            { number: "23.4", title: "Ethical Issues" },
        ],
    },
];
