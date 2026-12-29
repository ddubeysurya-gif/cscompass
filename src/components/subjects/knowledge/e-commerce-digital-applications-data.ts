
type EntryType = "Orientation" | "Topic" | "Revision";
type Entry = [code: string, title: string, type: EntryType];
type ChapterSource = [code: string, title: string, entries: Entry[]];

const source: ChapterSource[] = [
  ["Chapter 0", "An Outline of Our Study", [
    ["EC00-O01", "Purpose, scope and learning outcomes of E-Commerce & Digital Applications", "Orientation"],
    ["EC00-O02", "How to use the Master Index and chapter-wise study sequence", "Orientation"],
    ["EC00-O03", "Core vocabulary: e-commerce, e-business, platforms, markets and payments", "Orientation"],
    ["EC00-O04", "Textbook structure: four parts and twelve original chapters", "Orientation"],
    ["EC00-O05", "Supplementary Indian regulatory, payment and technology sources", "Orientation"],
  ]],
  ["EC01", "Introduction to E-Commerce: Concepts, Evolution and Features", [
    ["EC01-T01", "Meaning, scope and significance of e-commerce", "Topic"],
    ["EC01-T02", "Difference between e-commerce and e-business", "Topic"],
    ["EC01-T03", "Internet, web and mobile platforms as foundations", "Topic"],
    ["EC01-T04", "Unique features: ubiquity, global reach, universal standards, richness and interactivity", "Topic"],
    ["EC01-T05", "Information density, personalization, customization and social technology", "Topic"],
    ["EC01-T06", "Types of e-commerce: B2C, B2B, C2C, mobile, social and local", "Topic"],
    ["EC01-T07", "Evolution, history and major trends in e-commerce", "Topic"],
    ["EC01-REV", "Chapter Last-Minute Revision", "Revision"],
  ]],
  ["EC02", "E-Commerce Business Models, Revenue Models and Strategy", [
    ["EC02-T01", "Meaning and key elements of an e-commerce business model", "Topic"],
    ["EC02-T02", "Value proposition, revenue model, market opportunity and competitive environment", "Topic"],
    ["EC02-T03", "Market strategy, organizational development and management team", "Topic"],
    ["EC02-T04", "Major B2C business models", "Topic"],
    ["EC02-T05", "Major B2B business models", "Topic"],
    ["EC02-T06", "Business model categorization, innovation and disruption", "Topic"],
    ["EC02-T07", "Industry structure, value chains and value webs", "Topic"],
    ["EC02-REV", "Chapter Last-Minute Revision", "Revision"],
  ]],
  ["EC03", "E-Commerce Types, Markets and Digital Business Ecosystems", [
    ["EC03-T01", "Business-to-consumer and business-to-business commerce", "Topic"],
    ["EC03-T02", "Consumer-to-consumer, social, mobile and local commerce", "Topic"],
    ["EC03-T03", "Digital marketplaces and platform ecosystems", "Topic"],
    ["EC03-T04", "Network effects, digital communities and multi-sided markets", "Topic"],
    ["EC03-T05", "Digital business opportunities, constraints and market dynamics", "Topic"],
    ["EC03-REV", "Chapter Last-Minute Revision", "Revision"],
  ]],
  ["EC04", "Internet, Web, Mobile Platforms and Cloud Infrastructure", [
    ["EC04-T01", "Evolution and architecture of the Internet", "Topic"],
    ["EC04-T02", "Internet protocols, backbone, access networks and Internet exchange points", "Topic"],
    ["EC04-T03", "Internet service providers and mobile Internet access", "Topic"],
    ["EC04-T04", "World Wide Web, hypertext, markup languages, clients and servers", "Topic"],
    ["EC04-T05", "Internet and web services, search engines and communication tools", "Topic"],
    ["EC04-T06", "Cloud computing and service models", "Topic"],
    ["EC04-T07", "IoT, Web 2.0, Web3, AR, VR and metaverse technologies", "Topic"],
    ["EC04-T08", "Internet governance and infrastructure trends", "Topic"],
    ["EC04-REV", "Chapter Last-Minute Revision", "Revision"],
  ]],
  ["EC05", "E-Commerce Website Architecture, Development and Management", [
    ["EC05-T01", "Planning an e-commerce presence and defining business objectives", "Topic"],
    ["EC05-T02", "Target audience, marketplace analysis and SWOT", "Topic"],
    ["EC05-T03", "Revenue model, content strategy, budget and milestones", "Topic"],
    ["EC05-T04", "Systems Development Life Cycle for e-commerce", "Topic"],
    ["EC05-T05", "Website architecture: simple and multi-tier systems", "Topic"],
    ["EC05-T06", "Web servers, application servers and e-commerce platforms", "Topic"],
    ["EC05-T07", "Hardware, scalability, performance and capacity planning", "Topic"],
    ["EC05-T08", "Website design, SEO, interactivity and personalization", "Topic"],
    ["EC05-T09", "Accessibility, information policies and website management", "Topic"],
    ["EC05-REV", "Chapter Last-Minute Revision", "Revision"],
  ]],
  ["EC06", "Mobile Commerce, Applications and Digital User Experience", [
    ["EC06-T01", "Mobile commerce concepts and ecosystem", "Topic"],
    ["EC06-T02", "Mobile website and application planning", "Topic"],
    ["EC06-T03", "Mobile application platforms and app marketplaces", "Topic"],
    ["EC06-T04", "Cross-platform development approaches", "Topic"],
    ["EC06-T05", "Mobile UX, responsive design, performance and cost", "Topic"],
    ["EC06-T06", "Mobile commerce use cases and service integration", "Topic"],
    ["EC06-REV", "Chapter Last-Minute Revision", "Revision"],
  ]],
  ["EC07", "E-Commerce Security, Threats and Protection Mechanisms", [
    ["EC07-T01", "E-commerce security environment and security objectives", "Topic"],
    ["EC07-T02", "Confidentiality, integrity, availability and other security dimensions", "Topic"],
    ["EC07-T03", "Malware, ransomware, phishing and social engineering", "Topic"],
    ["EC07-T04", "Hacking, data breaches, identity fraud and payment-card fraud", "Topic"],
    ["EC07-T05", "Spoofing, pharming, sniffing and man-in-the-middle attacks", "Topic"],
    ["EC07-T06", "DoS/DDoS, insider threats and software vulnerabilities", "Topic"],
    ["EC07-T07", "Cloud, mobile, social network and IoT security issues", "Topic"],
    ["EC07-T08", "Encryption, secure communication channels and network protection", "Topic"],
    ["EC07-T09", "Server/client protection, security policies and risk management", "Topic"],
    ["EC07-T10", "Legal and organizational roles in e-commerce security", "Topic"],
    ["EC07-REV", "Chapter Last-Minute Revision", "Revision"],
  ]],
  ["EC08", "E-Commerce Payment Systems, Digital Payments and FinTech", [
    ["EC08-T01", "Requirements and characteristics of e-commerce payment systems", "Topic"],
    ["EC08-T02", "Online credit-card transactions and payment processing", "Topic"],
    ["EC08-T03", "Alternative online payment systems", "Topic"],
    ["EC08-T04", "Mobile wallets and smartphone-based payments", "Topic"],
    ["EC08-T05", "Payment gateways, intermediaries and transaction security", "Topic"],
    ["EC08-T06", "Blockchain and cryptocurrency payment concepts", "Topic"],
    ["EC08-T07", "Indian digital payments: UPI, cards, wallets and IMPS", "Topic"],
    ["EC08-T08", "RBI and NPCI roles, payment regulation and consumer safeguards", "Topic"],
    ["EC08-REV", "Chapter Last-Minute Revision", "Revision"],
  ]],
  ["EC09", "E-Commerce Marketing, Advertising and Consumer Behaviour", [
    ["EC09-T01", "Online consumer profiles and behaviour models", "Topic"],
    ["EC09-T02", "Online purchasing decisions, trust and buyer journeys", "Topic"],
    ["EC09-T03", "Finding vendors and evaluating online markets", "Topic"],
    ["EC09-T04", "Digital commerce marketing strategy", "Topic"],
    ["EC09-T05", "Website as a marketing and customer relationship platform", "Topic"],
    ["EC09-T06", "Online advertising tools and campaign approaches", "Topic"],
    ["EC09-T07", "Multichannel marketing and online-offline integration", "Topic"],
    ["EC09-T08", "Marketing costs, benefits and performance measures", "Topic"],
    ["EC09-REV", "Chapter Last-Minute Revision", "Revision"],
  ]],
  ["EC10", "Social, Mobile and Location-Based Marketing", [
    ["EC10-T01", "Social, mobile and local marketing ecosystem", "Topic"],
    ["EC10-T02", "Social marketing participants, processes and measurement", "Topic"],
    ["EC10-T03", "Marketing across social networking platforms", "Topic"],
    ["EC10-T04", "Mobile marketing concepts, formats and campaign planning", "Topic"],
    ["EC10-T05", "Location-based marketing technologies and platforms", "Topic"],
    ["EC10-T06", "Location-aware targeting, privacy and consumer considerations", "Topic"],
    ["EC10-T07", "Campaign analytics and performance measurement", "Topic"],
    ["EC10-REV", "Chapter Last-Minute Revision", "Revision"],
  ]],
  ["EC11", "Digital Marketing Technologies, Analytics and Customer Relationship Management", [
    ["EC11-T01", "Online marketing technology landscape", "Topic"],
    ["EC11-T02", "Web transaction logs, cookies and tracking technologies", "Topic"],
    ["EC11-T03", "Databases, data warehouses, data mining and big data", "Topic"],
    ["EC11-T04", "Marketing automation and CRM systems", "Topic"],
    ["EC11-T05", "Personalization, targeting and programmatic advertising", "Topic"],
    ["EC11-T06", "Online marketing metrics and analytics tools", "Topic"],
    ["EC11-T07", "Advertising effectiveness, attribution and campaign optimization", "Topic"],
    ["EC11-REV", "Chapter Last-Minute Revision", "Revision"],
  ]],
  ["EC12", "Ethical, Social and Political Issues in E-Commerce", [
    ["EC12-T01", "Ethical, social and political dimensions of e-commerce", "Topic"],
    ["EC12-T02", "Responsibility, accountability, liability and due process", "Topic"],
    ["EC12-T03", "Ethical principles and analysis of dilemmas", "Topic"],
    ["EC12-T04", "Privacy and information rights in public and private sectors", "Topic"],
    ["EC12-T05", "Intellectual property issues in digital commerce", "Topic"],
    ["EC12-T06", "Internet governance, taxation and net neutrality", "Topic"],
    ["EC12-T07", "Antitrust, monopoly and market competition", "Topic"],
    ["EC12-T08", "Public safety, child protection and online welfare", "Topic"],
    ["EC12-REV", "Chapter Last-Minute Revision", "Revision"],
  ]],
  ["EC13", "Privacy, Data Protection, Intellectual Property and Internet Governance", [
    ["EC13-T01", "Privacy concepts and information rights", "Topic"],
    ["EC13-T02", "Consumer and citizen privacy in digital environments", "Topic"],
    ["EC13-T03", "Data collection, tracking, profiling and surveillance", "Topic"],
    ["EC13-T04", "Copyright, patents, trademarks and trade secrets", "Topic"],
    ["EC13-T05", "Digital rights management and intellectual property enforcement", "Topic"],
    ["EC13-T06", "Internet governance and regulation", "Topic"],
    ["EC13-T07", "Indian data protection and privacy framework", "Topic"],
    ["EC13-T08", "Consumer data rights and responsible data practices", "Topic"],
    ["EC13-REV", "Chapter Last-Minute Revision", "Revision"],
  ]],
  ["EC14", "Online Retailing, Omnichannel Commerce and Digital Services", [
    ["EC14-T01", "Viability and strategic analysis of online firms", "Topic"],
    ["EC14-T02", "Offline and online retail sector structures", "Topic"],
    ["EC14-T03", "Online retailing and virtual merchant models", "Topic"],
    ["EC14-T04", "Omnichannel merchants and bricks-and-clicks strategies", "Topic"],
    ["EC14-T05", "Manufacturer-direct and catalogue merchants", "Topic"],
    ["EC14-T06", "Online service-sector business models", "Topic"],
    ["EC14-T07", "On-demand services and platform-based delivery", "Topic"],
    ["EC14-REV", "Chapter Last-Minute Revision", "Revision"],
  ]],
  ["EC15", "Online Financial Services, Banking, Insurance and FinTech", [
    ["EC15-T01", "Online financial services ecosystem", "Topic"],
    ["EC15-T02", "FinTech concepts and business models", "Topic"],
    ["EC15-T03", "Online banking and digital financial transactions", "Topic"],
    ["EC15-T04", "Online brokerage and investment services", "Topic"],
    ["EC15-T05", "Online lending, mortgages and digital credit", "Topic"],
    ["EC15-T06", "Online insurance and insurtech", "Topic"],
    ["EC15-T07", "Online real estate services", "Topic"],
    ["EC15-T08", "Trust, security and regulatory considerations", "Topic"],
    ["EC15-REV", "Chapter Last-Minute Revision", "Revision"],
  ]],
  ["EC16", "Online Content, Digital Media and Creator Economy", [
    ["EC16-T01", "Online content markets, audiences and revenue models", "Topic"],
    ["EC16-T02", "Digital rights management and walled gardens", "Topic"],
    ["EC16-T03", "Media convergence and digital industry structures", "Topic"],
    ["EC16-T04", "Online publishing, newspapers, magazines and e-books", "Topic"],
    ["EC16-T05", "Online entertainment: video, music, podcasts and games", "Topic"],
    ["EC16-T06", "Creators, influencers and user-generated content", "Topic"],
    ["EC16-T07", "Digital content distribution and monetization", "Topic"],
    ["EC16-REV", "Chapter Last-Minute Revision", "Revision"],
  ]],
  ["EC17", "Social Networks, Online Communities and Social Commerce", [
    ["EC17-T01", "Online social networks and communities", "Topic"],
    ["EC17-T02", "Types, features and technologies of social networks", "Topic"],
    ["EC17-T03", "Social network business models and monetization", "Topic"],
    ["EC17-T04", "Social commerce and community-driven transactions", "Topic"],
    ["EC17-T05", "Platform algorithms, trust, safety and harmful effects", "Topic"],
    ["EC17-T06", "Business and consumer risks in social networks", "Topic"],
    ["EC17-REV", "Chapter Last-Minute Revision", "Revision"],
  ]],
  ["EC18", "Online Auctions, Portals and Digital Marketplaces", [
    ["EC18-T01", "Online auction concepts, benefits and costs", "Topic"],
    ["EC18-T02", "Auction business models and types", "Topic"],
    ["EC18-T03", "Pricing, trust, fraud and abuse in auction markets", "Topic"],
    ["EC18-T04", "E-commerce portals and their evolution", "Topic"],
    ["EC18-T05", "General-purpose and vertical-market portals", "Topic"],
    ["EC18-T06", "Portal business models and marketplace operations", "Topic"],
    ["EC18-REV", "Chapter Last-Minute Revision", "Revision"],
  ]],
  ["EC19", "B2B E-Commerce, E-Procurement and Supply Chain Management", [
    ["EC19-T01", "Meaning, evolution, growth and benefits of B2B e-commerce", "Topic"],
    ["EC19-T02", "Procurement processes and electronic procurement", "Topic"],
    ["EC19-T03", "Supply chain structures, visibility and coordination", "Topic"],
    ["EC19-T04", "Multi-tier supply chains and enterprise systems", "Topic"],
    ["EC19-T05", "Just-in-time, lean and adaptive supply chains", "Topic"],
    ["EC19-T06", "Sustainable and accountable supply chains", "Topic"],
    ["EC19-T07", "Cloud, mobile, blockchain and IoT in supply chains", "Topic"],
    ["EC19-T08", "B2B marketplaces and private B2B networks", "Topic"],
    ["EC19-T09", "Collaborative commerce and B2B marketing", "Topic"],
    ["EC19-REV", "Chapter Last-Minute Revision", "Revision"],
  ]],
  ["EC20", "Indian E-Commerce Ecosystem, Regulations and Emerging Trends", [
    ["EC20-T01", "Structure and growth of the Indian e-commerce ecosystem", "Topic"],
    ["EC20-T02", "Indian consumer protection and e-commerce regulatory framework", "Topic"],
    ["EC20-T03", "IT Act and legal responsibilities of digital businesses", "Topic"],
    ["EC20-T04", "Consumer grievance redressal and marketplace obligations", "Topic"],
    ["EC20-T05", "GST and taxation considerations in e-commerce", "Topic"],
    ["EC20-T06", "Indian digital payment ecosystem and regulatory context", "Topic"],
    ["EC20-T07", "Emerging trends: AI, social commerce, quick commerce and recommerce", "Topic"],
    ["EC20-T08", "Future challenges, opportunities and responsible innovation", "Topic"],
    ["EC20-REV", "Chapter Last-Minute Revision", "Revision"],
  ]],
];

const slugify = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export type KnowledgeSection = {
  number: string;
  title: string;
  slug: string;
  entryCode: string;
  entryType: EntryType;
};

export type KnowledgeChapter = {
  number: number;
  title: string;
  slug: string;
  sections: KnowledgeSection[];
};

export const eCommerceDigitalApplicationsChapters: KnowledgeChapter[] = source.map(
  ([chapterCode, title, entries]) => {
    const number = chapterCode === "Chapter 0" ? 0 : Number(chapterCode.replace("EC", ""));
    const chapterSlug = number === 0 ? "an-outline-of-our-study" : `chapter-${number}-${slugify(title)}`;

    return {
      number,
      title,
      slug: chapterSlug,
      sections: entries.map(([entryCode, entryTitle, entryType]) => {
        const suffix = entryCode.split("-").at(-1) ?? "";
        const entryNumber =
          entryType === "Orientation"
            ? `0.${Number(suffix.slice(1))}`
            : entryType === "Revision"
              ? `${number}.R`
              : `${number}.${Number(suffix.slice(1))}`;

        return {
          number: entryNumber,
          title: entryTitle,
          slug: `${entryNumber.replace(".", "-")}-${slugify(entryTitle)}`,
          entryCode,
          entryType,
        };
      }),
    };
  },
);
