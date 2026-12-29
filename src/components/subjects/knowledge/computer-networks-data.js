"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.computerNetworksChapters = void 0;
exports.computerNetworksChapters = [
    {
        number: "1",
        title: "Computer Networks and the Internet",
        sections: [
            {
                number: "1.1",
                title: "What Is the Internet?",
                subsections: [
                    { number: "1.1.1", title: "A Nuts-and-Bolts Description" },
                    { number: "1.1.2", title: "A Services Description" },
                    { number: "1.1.3", title: "What Is a Protocol?" },
                ],
            },
            {
                number: "1.2",
                title: "The Network Edge",
                subsections: [
                    { number: "1.2.1", title: "Access Networks" },
                    { number: "1.2.2", title: "Physical Media" },
                ],
            },
            {
                number: "1.3",
                title: "The Network Core",
                subsections: [
                    { number: "1.3.1", title: "Packet Switching" },
                    { number: "1.3.2", title: "Circuit Switching" },
                    { number: "1.3.3", title: "A Network of Networks" },
                ],
            },
            {
                number: "1.4",
                title: "Delay, Loss, and Throughput in Packet-Switched Networks",
                subsections: [
                    {
                        number: "1.4.1",
                        title: "Overview of Delay in Packet-Switched Networks",
                    },
                    { number: "1.4.2", title: "Queuing Delay and Packet Loss" },
                    { number: "1.4.3", title: "End-to-End Delay" },
                    { number: "1.4.4", title: "Throughput in Computer Networks" },
                ],
            },
            {
                number: "1.5",
                title: "Protocol Layers and Their Service Models",
                subsections: [
                    { number: "1.5.1", title: "Layered Architecture" },
                    { number: "1.5.2", title: "Encapsulation" },
                ],
            },
            { number: "1.6", title: "Networks Under Attack" },
            {
                number: "1.7",
                title: "History of Computer Networking and the Internet",
                subsections: [
                    {
                        number: "1.7.1",
                        title: "The Development of Packet Switching: 1961–1972",
                    },
                    {
                        number: "1.7.2",
                        title: "Proprietary Networks and Internetworking: 1972–1980",
                    },
                    {
                        number: "1.7.3",
                        title: "A Proliferation of Networks: 1980–1990",
                    },
                    {
                        number: "1.7.4",
                        title: "The Internet Explosion: The 1990s",
                    },
                    { number: "1.7.5", title: "The New Millennium" },
                ],
            },
            { number: "1.8", title: "Summary" },
        ],
    },
    {
        number: "2",
        title: "Application Layer",
        sections: [
            {
                number: "2.1",
                title: "Principles of Network Applications",
                subsections: [
                    { number: "2.1.1", title: "Network Application Architectures" },
                    { number: "2.1.2", title: "Processes Communicating" },
                    {
                        number: "2.1.3",
                        title: "Transport Services Available to Applications",
                    },
                    {
                        number: "2.1.4",
                        title: "Transport Services Provided by the Internet",
                    },
                    { number: "2.1.5", title: "Application-Layer Protocols" },
                    {
                        number: "2.1.6",
                        title: "Network Applications Covered in This Book",
                    },
                ],
            },
            {
                number: "2.2",
                title: "The Web and HTTP",
                subsections: [
                    { number: "2.2.1", title: "Overview of HTTP" },
                    {
                        number: "2.2.2",
                        title: "Non-Persistent and Persistent Connections",
                    },
                    { number: "2.2.3", title: "HTTP Message Format" },
                    {
                        number: "2.2.4",
                        title: "User-Server Interaction: Cookies",
                    },
                    { number: "2.2.5", title: "Web Caching" },
                    { number: "2.2.6", title: "HTTP/2" },
                ],
            },
            {
                number: "2.3",
                title: "Electronic Mail in the Internet",
                subsections: [
                    { number: "2.3.1", title: "SMTP" },
                    { number: "2.3.2", title: "Mail Message Formats" },
                    { number: "2.3.3", title: "Mail Access Protocols" },
                ],
            },
            {
                number: "2.4",
                title: "DNS—The Internet's Directory Service",
                subsections: [
                    { number: "2.4.1", title: "Services Provided by DNS" },
                    { number: "2.4.2", title: "Overview of How DNS Works" },
                    { number: "2.4.3", title: "DNS Records and Messages" },
                ],
            },
            {
                number: "2.5",
                title: "Peer-to-Peer Applications",
                subsections: [
                    { number: "2.5.1", title: "P2P File Distribution" },
                ],
            },
            {
                number: "2.6",
                title: "Video Streaming and Content Distribution Networks",
                subsections: [
                    { number: "2.6.1", title: "Internet Video" },
                    { number: "2.6.2", title: "HTTP Streaming and DASH" },
                    { number: "2.6.3", title: "Content Distribution Networks" },
                    {
                        number: "2.6.4",
                        title: "Case Studies: Netflix and YouTube",
                    },
                ],
            },
            {
                number: "2.7",
                title: "Socket Programming: Creating Network Applications",
                subsections: [
                    { number: "2.7.1", title: "Socket Programming with UDP" },
                    { number: "2.7.2", title: "Socket Programming with TCP" },
                ],
            },
            { number: "2.8", title: "Summary" },
        ],
    },
    {
        number: "3",
        title: "Transport Layer",
        sections: [
            {
                number: "3.1",
                title: "Introduction and Transport-Layer Services",
                subsections: [
                    {
                        number: "3.1.1",
                        title: "Relationship Between Transport and Network Layers",
                    },
                    {
                        number: "3.1.2",
                        title: "Overview of the Transport Layer in the Internet",
                    },
                ],
            },
            { number: "3.2", title: "Multiplexing and Demultiplexing" },
            {
                number: "3.3",
                title: "Connectionless Transport: UDP",
                subsections: [
                    { number: "3.3.1", title: "UDP Segment Structure" },
                    { number: "3.3.2", title: "UDP Checksum" },
                ],
            },
            {
                number: "3.4",
                title: "Principles of Reliable Data Transfer",
                subsections: [
                    {
                        number: "3.4.1",
                        title: "Building a Reliable Data Transfer Protocol",
                    },
                    {
                        number: "3.4.2",
                        title: "Pipelined Reliable Data Transfer Protocols",
                    },
                    { number: "3.4.3", title: "Go-Back-N (GBN)" },
                    { number: "3.4.4", title: "Selective Repeat (SR)" },
                ],
            },
            {
                number: "3.5",
                title: "Connection-Oriented Transport: TCP",
                subsections: [
                    { number: "3.5.1", title: "The TCP Connection" },
                    { number: "3.5.2", title: "TCP Segment Structure" },
                    {
                        number: "3.5.3",
                        title: "Round-Trip Time Estimation and Timeout",
                    },
                    { number: "3.5.4", title: "Reliable Data Transfer" },
                    { number: "3.5.5", title: "Flow Control" },
                    { number: "3.5.6", title: "TCP Connection Management" },
                ],
            },
            {
                number: "3.6",
                title: "Principles of Congestion Control",
                subsections: [
                    {
                        number: "3.6.1",
                        title: "The Causes and the Costs of Congestion",
                    },
                    {
                        number: "3.6.2",
                        title: "Approaches to Congestion Control",
                    },
                ],
            },
            {
                number: "3.7",
                title: "TCP Congestion Control",
                subsections: [
                    {
                        number: "3.7.1",
                        title: "Classic TCP Congestion Control",
                    },
                    {
                        number: "3.7.2",
                        title: "Network-Assisted Explicit Congestion Notification and Delay-Based Congestion Control",
                    },
                    { number: "3.7.3", title: "Fairness" },
                ],
            },
            { number: "3.8", title: "Evolution of Transport-Layer Functionality" },
            { number: "3.9", title: "Summary" },
        ],
    },
    {
        number: "4",
        title: "The Network Layer: Data Plane",
        sections: [
            {
                number: "4.1",
                title: "Overview of Network Layer",
                subsections: [
                    {
                        number: "4.1.1",
                        title: "Forwarding and Routing: The Network Data and Control Planes",
                    },
                    { number: "4.1.2", title: "Network Service Models" },
                ],
            },
            {
                number: "4.2",
                title: "What's Inside a Router?",
                subsections: [
                    {
                        number: "4.2.1",
                        title: "Input Port Processing and Destination-Based Forwarding",
                    },
                    { number: "4.2.2", title: "Switching" },
                    { number: "4.2.3", title: "Output Port Processing" },
                    { number: "4.2.4", title: "Where Does Queuing Occur?" },
                    { number: "4.2.5", title: "Packet Scheduling" },
                ],
            },
            {
                number: "4.3",
                title: "The Internet Protocol (IP): IPv4, Addressing, IPv6, and More",
                subsections: [
                    { number: "4.3.1", title: "IPv4 Datagram Format" },
                    { number: "4.3.2", title: "IPv4 Addressing" },
                    { number: "4.3.3", title: "Network Address Translation (NAT)" },
                    { number: "4.3.4", title: "IPv6" },
                ],
            },
            {
                number: "4.4",
                title: "Generalized Forwarding and SDN",
                subsections: [
                    { number: "4.4.1", title: "Match" },
                    { number: "4.4.2", title: "Action" },
                    {
                        number: "4.4.3",
                        title: "OpenFlow Examples of Match-plus-Action",
                    },
                    { number: "4.4.4", title: "Middleboxes" },
                ],
            },
            {
                number: "4.5",
                title: "Architectural Principles of the Internet",
            },
            { number: "4.6", title: "Summary" },
        ],
    },
    {
        number: "5",
        title: "The Network Layer: Control Plane",
        sections: [
            { number: "5.1", title: "Introduction" },
            {
                number: "5.2",
                title: "Routing Algorithms",
                subsections: [
                    { number: "5.2.1", title: "The Link-State (LS) Routing Algorithm" },
                    {
                        number: "5.2.2",
                        title: "The Distance-Vector (DV) Routing Algorithm",
                    },
                ],
            },
            { number: "5.3", title: "Intra-AS Routing in the Internet: OSPF" },
            {
                number: "5.4",
                title: "Routing Among the ISPs: BGP",
                subsections: [
                    { number: "5.4.1", title: "The Role of BGP" },
                    { number: "5.4.2", title: "Advertising BGP Route Information" },
                    { number: "5.4.3", title: "Determining the Best Routes" },
                    { number: "5.4.4", title: "IP-Anycast" },
                    { number: "5.4.5", title: "Routing Policy" },
                    {
                        number: "5.4.6",
                        title: "Putting the Pieces Together: Obtaining Internet Presence",
                    },
                ],
            },
            {
                number: "5.5",
                title: "The SDN Control Plane",
                subsections: [
                    {
                        number: "5.5.1",
                        title: "The SDN Control Plane: SDN Controller and SDN Control Applications",
                    },
                    { number: "5.5.2", title: "OpenFlow Protocol" },
                    {
                        number: "5.5.3",
                        title: "Data and Control Plane Interaction: An Example",
                    },
                    { number: "5.5.4", title: "SDN: Past and Future" },
                ],
            },
            {
                number: "5.6",
                title: "ICMP: The Internet Control Message Protocol",
            },
            {
                number: "5.7",
                title: "Network Management, SNMP, and NETCONF/YANG",
                subsections: [
                    { number: "5.7.1", title: "The Network Management Framework" },
                    {
                        number: "5.7.2",
                        title: "The Simple Network Management Protocol (SNMP) and the Management Information Base (MIB)",
                    },
                    {
                        number: "5.7.3",
                        title: "The Network Configuration Protocol (NETCONF) and YANG",
                    },
                ],
            },
            { number: "5.8", title: "Summary" },
        ],
    },
    {
        number: "6",
        title: "The Link Layer and LANs",
        sections: [
            {
                number: "6.1",
                title: "Introduction to the Link Layer",
                subsections: [
                    { number: "6.1.1", title: "The Services Provided by the Link Layer" },
                    { number: "6.1.2", title: "Where Is the Link Layer Implemented?" },
                ],
            },
            {
                number: "6.2",
                title: "Error-Detection and -Correction Techniques",
                subsections: [
                    { number: "6.2.1", title: "Parity Checks" },
                    { number: "6.2.2", title: "Checksumming Methods" },
                    { number: "6.2.3", title: "Cyclic Redundancy Check (CRC)" },
                ],
            },
            {
                number: "6.3",
                title: "Multiple Access Links and Protocols",
                subsections: [
                    {
                        number: "6.3.1",
                        title: "Channel Partitioning Protocols",
                    },
                    { number: "6.3.2", title: "Random Access Protocols" },
                    { number: "6.3.3", title: "Taking-Turns Protocols" },
                    {
                        number: "6.3.4",
                        title: "DOCSIS: The Link-Layer Protocol for Cable Internet Access",
                    },
                ],
            },
            {
                number: "6.4",
                title: "Switched Local Area Networks",
                subsections: [
                    {
                        number: "6.4.1",
                        title: "Link-Layer Addressing and ARP",
                    },
                    { number: "6.4.2", title: "Ethernet" },
                    { number: "6.4.3", title: "Link-Layer Switches" },
                    {
                        number: "6.4.4",
                        title: "Virtual Local Area Networks (VLANs)",
                    },
                ],
            },
            {
                number: "6.5",
                title: "Link Virtualization: A Network as a Link Layer",
                subsections: [
                    {
                        number: "6.5.1",
                        title: "Multiprotocol Label Switching (MPLS)",
                    },
                    { number: "6.5.2", title: "VXLANs: Ethernet Over IP" },
                ],
            },
            {
                number: "6.6",
                title: "Data Center Networking",
                subsections: [
                    { number: "6.6.1", title: "Data Center Architectures" },
                    { number: "6.6.2", title: "Trends in Data Center Networking" },
                ],
            },
            {
                number: "6.7",
                title: "Retrospective: A Day in the Life of a Web Page Request",
                subsections: [
                    {
                        number: "6.7.1",
                        title: "Getting Started: DHCP, UDP, IP, and Ethernet",
                    },
                    {
                        number: "6.7.2",
                        title: "Still Getting Started: DNS and ARP",
                    },
                    {
                        number: "6.7.3",
                        title: "Still Getting Started: Intra-Domain Routing to the DNS Server",
                    },
                    {
                        number: "6.7.4",
                        title: "Web Client-Server Interaction: TCP and HTTP",
                    },
                ],
            },
            { number: "6.8", title: "Summary" },
        ],
    },
    {
        number: "7",
        title: "Wireless and Mobile Networks",
        sections: [
            { number: "7.1", title: "Introduction" },
            {
                number: "7.2",
                title: "The Physical Layer in Wireless Networks",
                subsections: [
                    {
                        number: "7.2.1",
                        title: "Characteristics of Wireless Channel",
                    },
                    {
                        number: "7.2.2",
                        title: "Coding and Modulation: From Bits to Symbols to Waveforms",
                    },
                ],
            },
            {
                number: "7.3",
                title: "The Wireless Access Network",
                subsections: [
                    { number: "7.3.1", title: "Sharing the Wireless Channel" },
                    { number: "7.3.2", title: "WiFi: The 802.11 Wireless LAN" },
                    { number: "7.3.3", title: "The 5G Radio Access Network" },
                    {
                        number: "7.3.4",
                        title: "Discovery: Attaching to a Wireless Network",
                    },
                    {
                        number: "7.3.5",
                        title: "Scheduling Transmissions over the RAN/WLAN",
                    },
                    {
                        number: "7.3.6",
                        title: "Energy Considerations: Wake/Sleep",
                    },
                ],
            },
            {
                number: "7.4",
                title: "The Wireless Core Network",
                subsections: [
                    { number: "7.4.1", title: "The 5G Core and Network Functions" },
                    { number: "7.4.2", title: "User-Plane Function" },
                    {
                        number: "7.4.3",
                        title: "User Identity, Registration, and Session Establishment",
                    },
                ],
            },
            {
                number: "7.5",
                title: "Mobility",
                subsections: [
                    { number: "7.5.1", title: "Mobility Principles" },
                    { number: "7.5.2", title: "Mobility in a WiFi Network" },
                    { number: "7.5.3", title: "Mobility in a 5G Network" },
                ],
            },
            {
                number: "7.6",
                title: "Bluetooth, Satellite and IoT Networks",
                subsections: [
                    { number: "7.6.1", title: "Bluetooth Networks" },
                    { number: "7.6.2", title: "Satellite Networks" },
                    { number: "7.6.3", title: "Internet of Things (IoT) Networks" },
                ],
            },
            { number: "7.7", title: "Summary" },
        ],
    },
    {
        number: "8",
        title: "Security in Computer Networks",
        sections: [
            { number: "8.1", title: "What Is Network Security?" },
            {
                number: "8.2",
                title: "Principles of Cryptography",
                subsections: [
                    { number: "8.2.1", title: "Symmetric Key Cryptography" },
                    { number: "8.2.2", title: "Public Key Encryption" },
                ],
            },
            {
                number: "8.3",
                title: "Message Integrity and Digital Signatures",
                subsections: [
                    { number: "8.3.1", title: "Cryptographic Hash Functions" },
                    { number: "8.3.2", title: "Message Authentication Code" },
                    { number: "8.3.3", title: "Digital Signatures" },
                ],
            },
            { number: "8.4", title: "End-Point Authentication" },
            {
                number: "8.5",
                title: "Securing E-Mail",
                subsections: [
                    { number: "8.5.1", title: "Secure E-Mail" },
                    { number: "8.5.2", title: "PGP" },
                ],
            },
            {
                number: "8.6",
                title: "Securing TCP and HTTP Connections: TLS",
                subsections: [
                    { number: "8.6.1", title: "The Big Picture" },
                    { number: "8.6.2", title: "A More Complete Picture: TLS 1.3" },
                ],
            },
            {
                number: "8.7",
                title: "Network-Layer Security: IPsec and Virtual Private Networks",
                subsections: [
                    {
                        number: "8.7.1",
                        title: "IPsec and Virtual Private Networks (VPNs)",
                    },
                    { number: "8.7.2", title: "The AH and ESP Protocols" },
                    { number: "8.7.3", title: "Security Associations" },
                    { number: "8.7.4", title: "The IPsec Datagram" },
                    { number: "8.7.5", title: "IKE: Key Management in IPsec" },
                ],
            },
            {
                number: "8.8",
                title: "Securing Wireless LANs and 4G/5G Cellular Networks",
                subsections: [
                    {
                        number: "8.8.1",
                        title: "Authentication and Key Agreement in 802.11 Wireless LANs",
                    },
                    {
                        number: "8.8.2",
                        title: "Authentication and Key Agreement in 5G Cellular Networks",
                    },
                ],
            },
            {
                number: "8.9",
                title: "Operational Security: Firewalls and Intrusion Detection Systems",
                subsections: [
                    { number: "8.9.1", title: "Firewalls" },
                    { number: "8.9.2", title: "Intrusion Detection Systems" },
                ],
            },
            { number: "8.10", title: "Summary" },
        ],
    },
];
