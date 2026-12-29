
import type { NavigationChapter } from "@/components/subjects/knowledge/knowledge-navigation";

import { artificialIntelligenceMachineLearningChapters } from "@/components/subjects/knowledge/artificial-intelligence-machine-learning-data";
import { cProgrammingChapters } from "@/components/subjects/knowledge/c-programming-data";
import { cppProgrammingChapters } from "@/components/subjects/knowledge/cpp-programming-data";
import { compilerDesignChapters } from "@/components/subjects/knowledge/compiler-design-data";
import { computerGraphicsComputerVisionChapters } from "@/components/subjects/knowledge/computer-graphics-computer-vision-data";
import { computerNetworksChapters } from "@/components/subjects/knowledge/computer-networks-data";
import { computerOrganizationArchitectureChapters } from "@/components/subjects/knowledge/computer-organization-architecture-data";
import { cssChapters } from "@/components/subjects/knowledge/css-data";
import { cyberLawEthicsPrivacyChapters } from "@/components/subjects/knowledge/cyber-law-ethics-privacy-data";
import { cyberSecurityInformationSecurityChapters } from "@/components/subjects/knowledge/cyber-security-information-security-data";
import { dataScienceBigDataChapters } from "@/components/subjects/knowledge/data-science-big-data-data";
import { dataStructuresChapters } from "@/components/subjects/knowledge/data-structures-data";
import { databaseManagementSystemsChapters } from "@/components/subjects/knowledge/database-management-systems-data";
import { designAnalysisOfAlgorithmsChapters } from "@/components/subjects/knowledge/design-analysis-of-algorithms-data";
import { digitalForensicsChapters } from "@/components/subjects/knowledge/digital-forensics-data";
import { digitalLogicChapters } from "@/components/subjects/knowledge/digital-logic-data";
import { discreteMathematicsChapters } from "@/components/subjects/knowledge/discrete-mathematics-data";
import { distributedCloudComputingChapters } from "@/components/subjects/knowledge/distributed-cloud-computing-data";
import { eCommerceDigitalApplicationsChapters } from "@/components/subjects/knowledge/e-commerce-digital-applications-data";
import { computerScienceFundamentalsChapters } from "@/components/subjects/knowledge/computer-science-fundamentals-data";
import { htmlChapters } from "@/components/subjects/knowledge/html-data";
import { internetOfThingsChapters } from "@/components/subjects/knowledge/internet-of-things-data";
import { javaProgrammingChapters } from "@/components/subjects/knowledge/java-data";
import { javascriptChapters } from "@/components/subjects/knowledge/javascript-data";
import { mobileComputingChapters } from "@/components/subjects/knowledge/mobile-computing-data";
import { objectOrientedAnalysisDesignChapters } from "@/components/subjects/knowledge/object-oriented-analysis-design-data";
import { objectOrientedProgrammingChapters } from "@/components/subjects/knowledge/object-oriented-programming-data";
import { operatingSystemsChapters } from "@/components/subjects/knowledge/operating-systems-data";
import { optimizationOperationsResearchChapters } from "@/components/subjects/knowledge/optimization-operations-research-data";
import { phpChapters } from "@/components/subjects/knowledge/php-data";
import { probabilityStatisticsChapters } from "@/components/subjects/knowledge/probability-statistics-data";
import { professionalSkillsEthicsProjectDevelopmentChapters } from "@/components/subjects/knowledge/professional-skills-ethics-project-development-data";
import { programmingFundamentalsChapters } from "@/components/subjects/knowledge/programming-fundamentals-data";
import { pythonProgrammingChapters } from "@/components/subjects/knowledge/python-programming-data";
import { softwareEngineeringChapters } from "@/components/subjects/knowledge/software-engineering-data";
import { sqlChapters } from "@/components/subjects/knowledge/sql-data";
import { systemDesignAnalysisChapters } from "@/components/subjects/knowledge/system-design-analysis-data";
import { theoryOfComputationChapters } from "@/components/subjects/knowledge/theory-of-computation-data";
import { webTechnologiesChapters } from "@/components/subjects/knowledge/web-technologies-data";

export const chaptersBySlug: Record<string, NavigationChapter[]> = {
  "artificial-intelligence-machine-learning": artificialIntelligenceMachineLearningChapters,
  "c-programming": cProgrammingChapters,
  "cpp-programming": cppProgrammingChapters,
  "compiler-design": compilerDesignChapters,
  "computer-graphics-computer-vision": computerGraphicsComputerVisionChapters,
  "computer-networks": computerNetworksChapters,
  "computer-organization-architecture": computerOrganizationArchitectureChapters,
  css: cssChapters,
  "cyber-law-ethics-privacy": cyberLawEthicsPrivacyChapters,
  "cyber-security-information-security": cyberSecurityInformationSecurityChapters,
  "data-science-big-data": dataScienceBigDataChapters,
  "data-structures": dataStructuresChapters,
  "database-management-systems": databaseManagementSystemsChapters,
  "design-analysis-of-algorithms": designAnalysisOfAlgorithmsChapters,
  "digital-forensics": digitalForensicsChapters,
  "digital-logic": digitalLogicChapters,
  "discrete-mathematics": discreteMathematicsChapters,
  "distributed-cloud-computing": distributedCloudComputingChapters,
  "e-commerce-digital-applications": eCommerceDigitalApplicationsChapters,
  "computer-science-fundamentals": computerScienceFundamentalsChapters,
  html: htmlChapters,
  "internet-of-things": internetOfThingsChapters,
  "java-programming": javaProgrammingChapters,
  javascript: javascriptChapters,
  "mobile-computing": mobileComputingChapters,
  "object-oriented-analysis-design": objectOrientedAnalysisDesignChapters,
  "object-oriented-programming": objectOrientedProgrammingChapters,
  "operating-systems": operatingSystemsChapters,
  "optimization-operations-research": optimizationOperationsResearchChapters,
  php: phpChapters,
  "probability-statistics": probabilityStatisticsChapters,
  "professional-skills-ethics-project-development": professionalSkillsEthicsProjectDevelopmentChapters,
  "programming-fundamentals": programmingFundamentalsChapters,
  "python-programming": pythonProgrammingChapters,
  "software-engineering": softwareEngineeringChapters,
  sql: sqlChapters,
  "system-design-analysis": systemDesignAnalysisChapters,
  "theory-of-computation": theoryOfComputationChapters,
  "web-technologies": webTechnologiesChapters,
};
