
/**
 * CS Compass — Data Science & Big Data Master Index
 * Draft 1.1
 *
 * Chapter 0 + 30 substantive chapters + 30 mandatory revision entries.
 * Preserves the approved five-Part chapter order.
 */

type DSBDSection = {
  id: string;
  number: string;
  title: string;
};

type DSBDChapter = {
  id: string;
  slug: string;
  number: string;
  title: string;
  sections: DSBDSection[];
};

const slugify = (value: string): string =>
  value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const createChapter = (
  id: string,
  title: string,
  topics: string[],
): DSBDChapter => {
  const chapterNumber = Number(id.replace("DSBD", ""));

  return {
    id,
    slug: slugify(title),
    number: String(chapterNumber),
    title,
    sections: [
      ...topics.map((topic, index) => ({
        id: `${id}-T${String(index + 1).padStart(2, "0")}`,
        number: `${chapterNumber}.${index + 1}`,
        title: topic,
      })),
      {
        id: `${id}-REV`,
        number: `${chapterNumber}.REV`,
        title: "Chapter Last-Minute Revision",
      },
    ],
  };
};

export const dataScienceBigDataChapters: DSBDChapter[] = [
  // Chapter 0 — An Outline of Our Study
  {
    id: "DSBD00",
    slug: "an-outline-of-our-study",
    number: "0",
    title: "An Outline of Our Study",
    sections: [
      {
        id: "DSBD00-T01",
        number: "0.1",
        title: "Purpose and scope of Data Science & Big Data",
      },
      {
        id: "DSBD00-T02",
        number: "0.2",
        title: "Four integrated domains and their relationships",
      },
      {
        id: "DSBD00-T03",
        number: "0.3",
        title: "Source books and cross-reference system",
      },
      {
        id: "DSBD00-T04",
        number: "0.4",
        title: "Learning pathway and prerequisites",
      },
      {
        id: "DSBD00-T05",
        number: "0.5",
        title: "How to use the Master Index and revision entries",
      },
    ],
  },

  // Part I — Foundations of Data Science

  createChapter(
    "DSBD01",
    "Introduction to Data Science and Analytics",
    [
      "Meaning, scope and evolution of data science",
      "Data science, data analytics, business intelligence and statistics",
      "Data science lifecycle and problem-solving approach",
      "Types of analytics: descriptive, diagnostic, predictive and prescriptive",
      "Data-driven decision-making and business applications",
      "Roles, skills and responsibilities in a data science team",
    ],
  ),

  createChapter(
    "DSBD02",
    "Python Programming for Data Science",
    [
      "Python environment, interpreter and development tools",
      "Variables, identifiers, keywords and data types",
      "Operators, expressions and type conversion",
      "Conditional statements and iteration",
      "Functions, parameters, scope and recursion",
      "Modules, packages and exception handling",
      "Core Python libraries for data science",
    ],
  ),

  createChapter(
    "DSBD03",
    "Data Types, Structures and Data Sources",
    [
      "Structured, semi-structured and unstructured data",
      "Numerical, categorical, ordinal and temporal attributes",
      "Scalars, vectors, matrices and tabular data",
      "Lists, tuples, dictionaries, sets and arrays",
      "Files, databases, data warehouses and data lakes",
      "Batch, streaming and real-time data sources",
    ],
  ),

  createChapter(
    "DSBD04",
    "Linear Algebra for Data Science",
    [
      "Scalars, vectors and vector operations",
      "Matrices, dimensions and matrix operations",
      "Matrix multiplication, transpose and inverse",
      "Linear combinations, span and linear independence",
      "Systems of linear equations",
      "Norms, distance and inner products",
      "Eigenvalues, eigenvectors and dimensionality context",
    ],
  ),

  createChapter(
    "DSBD05",
    "Descriptive Statistics and Exploratory Data Analysis",
    [
      "Population, sample and statistical variables",
      "Frequency distributions and tabular summaries",
      "Measures of central tendency",
      "Measures of dispersion and variability",
      "Quantiles, percentiles and five-number summary",
      "Skewness and kurtosis",
      "Exploratory data analysis and summary interpretation",
    ],
  ),

  createChapter(
    "DSBD06",
    "Probability and Statistical Inference",
    [
      "Sample spaces, events and probability axioms",
      "Conditional probability and independence",
      "Bayes' theorem",
      "Random variables and probability distributions",
      "Expectation, variance and standard deviation",
      "Sampling distributions and central limit theorem",
      "Estimation, confidence intervals and hypothesis testing",
    ],
  ),

  createChapter(
    "DSBD07",
    "Data Collection, APIs and Data Acquisition",
    [
      "Data acquisition objectives and planning",
      "Primary and secondary data sources",
      "Files, databases and web-based data",
      "Web scraping concepts and ethical considerations",
      "API concepts, requests and responses",
      "JSON and XML data exchange",
      "Data ingestion, validation and provenance",
    ],
  ),

  createChapter(
    "DSBD08",
    "Data Cleaning, Preparation and Transformation",
    [
      "Data quality dimensions and profiling",
      "Missing-value identification and treatment",
      "Noise, outliers and inconsistent records",
      "Data integration and entity resolution",
      "Data transformation and normalization",
      "Discretization and feature construction",
      "Data reduction and preparation pipelines",
    ],
  ),

  createChapter(
    "DSBD09",
    "Data Visualization and Communication",
    [
      "Principles of effective data visualization",
      "Tables, charts and graphical summaries",
      "Univariate, bivariate and multivariate visualization",
      "Distribution, relationship and comparison plots",
      "Visualization for exploratory analysis",
      "Dashboard design and visual storytelling",
      "Communicating findings, limitations and recommendations",
    ],
  ),

  // Part II — Data Mining Concepts and Techniques

  createChapter(
    "DSBD10",
    "Introduction to Data Mining and Knowledge Discovery",
    [
      "Data mining concepts, definitions and scope",
      "Knowledge discovery in databases (KDD) process",
      "Types of data suitable for mining",
      "Types of patterns and mining functionalities",
      "Data mining task primitives and system architecture",
      "Applications, challenges and ethical considerations",
    ],
  ),

  createChapter(
    "DSBD11",
    "Data Preprocessing and Data Reduction",
    [
      "Data quality and preprocessing overview",
      "Data cleaning: missing, noisy and inconsistent data",
      "Data integration and redundancy resolution",
      "Data transformation and normalization",
      "Data reduction strategies and attribute selection",
      "Dimensionality reduction and numerosity reduction",
      "Discretization and concept hierarchy generation",
    ],
  ),

  createChapter(
    "DSBD12",
    "Similarity, Dissimilarity and Data Objects",
    [
      "Data objects, attributes and attribute types",
      "Nominal, binary, ordinal and numeric attributes",
      "Interval-scaled and ratio-scaled data",
      "Proximity measures and distance functions",
      "Euclidean, Manhattan and Minkowski distances",
      "Cosine similarity and correlation",
      "Dissimilarity for mixed and asymmetric data",
    ],
  ),

  createChapter(
    "DSBD13",
    "Frequent Pattern Mining and Association Rules",
    [
      "Frequent itemsets and market-basket analysis",
      "Support, confidence and lift",
      "Association rule generation",
      "Apriori principle and candidate generation",
      "Frequent-pattern growth and FP-trees",
      "Closed and maximal frequent itemsets",
      "Interestingness measures and rule evaluation",
    ],
  ),

  createChapter(
    "DSBD14",
    "Classification and Predictive Modeling",
    [
      "Classification problem and predictive modeling workflow",
      "Training, validation and test datasets",
      "Decision boundaries and model generalization",
      "k-nearest-neighbour classification",
      "Bayesian classification overview",
      "Model evaluation: confusion matrix and derived measures",
      "Cross-validation, overfitting and model selection",
    ],
  ),

  createChapter(
    "DSBD15",
    "Decision Trees, Bayesian Methods and Rule-Based Classification",
    [
      "Decision tree concepts and tree construction",
      "Attribute selection: information gain and gain ratio",
      "Gini index and tree pruning",
      "Bayesian classification and Bayes theorem",
      "Naive Bayes classifier and conditional independence",
      "Rule-based classification and rule generation",
      "Classifier evaluation and comparison",
    ],
  ),

  createChapter(
    "DSBD16",
    "Cluster Analysis and Clustering Algorithms",
    [
      "Cluster analysis concepts and applications",
      "Requirements and types of clustering methods",
      "Partitioning methods and k-means",
      "k-medoids and representative-based clustering",
      "Hierarchical clustering and dendrograms",
      "Density-based clustering concepts",
      "Cluster evaluation and comparison",
    ],
  ),

  createChapter(
    "DSBD17",
    "Outlier Detection and Anomaly Analysis",
    [
      "Outliers, anomalies and noise",
      "Causes and types of outliers",
      "Statistical and distance-based detection",
      "Density-based and clustering-based detection",
      "Outlier detection in high-dimensional data",
      "Evaluation challenges and practical applications",
    ],
  ),

  createChapter(
    "DSBD18",
    "Advanced Data Mining and Complex Data Types",
    [
      "Mining complex and non-traditional data",
      "Mining spatial and spatiotemporal data",
      "Text and web data mining overview",
      "Graph, network and sequence data mining",
      "Stream data mining concepts",
      "Advanced pattern and constraint-based mining",
      "Privacy, scalability and emerging challenges",
    ],
  ),

  // Part III — Data Warehousing and Business Analytics

  createChapter(
    "DSBD19",
    "Data Warehouse Concepts and Architecture",
    [
      "Operational databases and analytical repositories",
      "Data warehouse definition and characteristics",
      "Data warehouse architecture and components",
      "Enterprise warehouse, data marts and staging areas",
      "Three-tier architecture and warehouse schemas",
      "Metadata, data integration and refresh processes",
      "Data warehouse lifecycle and applications",
    ],
  ),

  createChapter(
    "DSBD20",
    "Data Warehouse Modeling: Star and Snowflake Schemas",
    [
      "Dimensional modeling concepts and terminology",
      "Fact tables, dimension tables and measures",
      "Grain, keys and dimensional relationships",
      "Star schema design",
      "Snowflake schema design",
      "Factless fact tables and slowly changing dimensions",
      "Aggregate facts and dimensional model trade-offs",
    ],
  ),

  createChapter(
    "DSBD21",
    "ETL, Data Integration and Data Quality",
    [
      "ETL architecture and workflow",
      "Data extraction from heterogeneous sources",
      "Data transformation and business rules",
      "Data integration and loading strategies",
      "Incremental loading, refresh and update",
      "Data quality dimensions and validation",
      "ETL metadata, monitoring and error handling",
    ],
  ),

  createChapter(
    "DSBD22",
    "Metadata, Data Marts and Warehouse Infrastructure",
    [
      "Metadata concepts, types and repositories",
      "Technical, business and operational metadata",
      "Data mart concepts and classifications",
      "Warehouse storage and physical infrastructure",
      "Indexing, partitioning and storage structures",
      "Parallel processing and performance considerations",
      "Warehouse security, backup and recovery",
    ],
  ),

  createChapter(
    "DSBD23",
    "OLAP, Data Cubes and Multidimensional Analysis",
    [
      "Multidimensional data model and OLAP concepts",
      "Dimensions, measures, hierarchies and cubes",
      "Data cube computation and cuboid lattice",
      "Roll-up, drill-down, slice and dice",
      "Pivot and other OLAP operations",
      "MOLAP, ROLAP and HOLAP",
      "OLAP query processing and analytical applications",
    ],
  ),

  createChapter(
    "DSBD24",
    "Data Warehouse Implementation, Deployment and Maintenance",
    [
      "Warehouse project planning and requirements",
      "Physical design and implementation considerations",
      "Initial data loading and deployment",
      "Testing, pilot operation and user acceptance",
      "Security, access control and governance",
      "Monitoring, maintenance and performance tuning",
      "Growth, upgrades and change management",
    ],
  ),

  // Part IV — Big Data Technologies and Analytics

  createChapter(
    "DSBD25",
    "Introduction to Big Data and Its Ecosystem",
    [
      "Big data concepts and characteristics",
      "Volume, velocity, variety and related dimensions",
      "Structured, semi-structured and unstructured big data",
      "Big data sources and repositories",
      "Big data analytics architecture and ecosystem",
      "Traditional BI and big data analytics",
      "Roles, drivers, use cases and challenges",
    ],
  ),

  createChapter(
    "DSBD26",
    "Distributed Computing and MapReduce",
    [
      "Distributed computing fundamentals",
      "Cluster computing and parallel processing",
      "Distributed storage and computation",
      "MapReduce programming model",
      "Map and reduce functions and data flow",
      "Key-value pairs, partitioning and shuffling",
      "Fault tolerance, scalability and MapReduce applications",
    ],
  ),

  createChapter(
    "DSBD27",
    "Hadoop Ecosystem and Big Data Storage",
    [
      "Hadoop architecture and core components",
      "HDFS architecture, blocks and replication",
      "YARN and resource management",
      "Hadoop MapReduce execution",
      "Hive and SQL-on-Hadoop concepts",
      "Pig, HBase and ecosystem tools",
      "Mahout and analytics in the Hadoop ecosystem",
    ],
  ),

  createChapter(
    "DSBD28",
    "NoSQL Databases and In-Database Analytics",
    [
      "NoSQL motivation and characteristics",
      "Key-value, document, column-family and graph databases",
      "NoSQL data models and query patterns",
      "Consistency, availability and partition tolerance concepts",
      "SQL essentials for analytical workloads",
      "Joins, grouping, set operations and window functions",
      "In-database analytics, UDFs and aggregate functions",
    ],
  ),

  // Part V — Advanced Analytics and Applications

  createChapter(
    "DSBD29",
    "Regression, Time Series and Text Analytics",
    [
      "Regression analysis and predictive relationships",
      "Simple and multiple linear regression",
      "Model assumptions, fitting and interpretation",
      "Regression evaluation and diagnostics",
      "Time series components and patterns",
      "Forecasting methods and model evaluation",
      "Text analytics workflow and text representation",
      "Text preprocessing, feature extraction and classification",
    ],
  ),

  createChapter(
    "DSBD30",
    "End-to-End Data Analytics Projects and Applications",
    [
      "Analytics project lifecycle and problem framing",
      "Business understanding and stakeholder requirements",
      "Data preparation and exploratory analysis",
      "Model planning, selection and building",
      "Model evaluation and result interpretation",
      "Visualization, storytelling and communication",
      "Operationalization, deployment and monitoring",
      "Project deliverables, documentation and lessons learned",
    ],
  ),
];
