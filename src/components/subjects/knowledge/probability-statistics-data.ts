export type KnowledgeSection = {
  number: string;
  title: string;
};

export type KnowledgeChapter = {
  number: string;
  title: string;
  sections: KnowledgeSection[];
};

export const probabilityStatisticsChapters: KnowledgeChapter[] = [
  {
    number: "0",
    title: "An Outline of Our Study",
    sections: [
      { number: "0.1", title: "Understanding Probability & Statistics and Their Applications" },
      { number: "0.2", title: "Relationship Between Probability, Statistics, Data and Inference" },
      { number: "0.3", title: "Mathematical Prerequisites: Algebra, Functions, Summation and Basic Calculus" },
      { number: "0.4", title: "Probability & Statistics Learning Roadmap and Problem-Solving Method" },
      { number: "0.5", title: "Using Miller & Freund and Sheldon Ross: Reading, Examples and Exercises" },
    ],
  },
  {
    number: "1",
    title: "Introduction to Statistics and Data Analysis",
    sections: [
      { number: "1.1", title: "Meaning, Scope and Role of Statistics" },
      { number: "1.2", title: "Statistical Inference, Samples and Populations" },
      { number: "1.3", title: "Sampling Procedures and Collection of Data" },
      { number: "1.4", title: "Measures of Location: Sample Mean and Median" },
      { number: "1.5", title: "Measures of Variability and Spread" },
      { number: "1.LMR", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "2",
    title: "Combinatorial Analysis and Counting Techniques",
    sections: [
      { number: "2.1", title: "Introduction to Combinatorial Analysis" },
      { number: "2.2", title: "Basic Principle of Counting" },
      { number: "2.3", title: "Permutations and Arrangements" },
      { number: "2.4", title: "Combinations and Selection Problems" },
      { number: "2.5", title: "Multinomial Coefficients and Integer Solutions of Equations" },
      { number: "2.LMR", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "3",
    title: "Foundations and Axioms of Probability",
    sections: [
      { number: "3.1", title: "Random Experiments, Outcomes and Sample Spaces" },
      { number: "3.2", title: "Events and Operations on Events" },
      { number: "3.3", title: "Axioms of Probability and Their Consequences" },
      { number: "3.4", title: "Equally Likely Outcomes and Classical Probability" },
      { number: "3.5", title: "Probability as a Continuous Set Function and Measure of Belief" },
      { number: "3.LMR", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "4",
    title: "Conditional Probability and Independence",
    sections: [
      { number: "4.1", title: "Conditional Probability and Its Interpretation" },
      { number: "4.2", title: "Multiplication Rule and Product Rule" },
      { number: "4.3", title: "Independent Events and Mutual Independence" },
      { number: "4.4", title: "Bayes’ Formula and Bayes’ Rule" },
      { number: "4.5", title: "Applications of Conditioning and Probability-Based Reasoning" },
      { number: "4.LMR", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "5",
    title: "Random Variables and Discrete Probability Distributions",
    sections: [
      { number: "5.1", title: "Concept and Definition of a Random Variable" },
      { number: "5.2", title: "Discrete Random Variables and Probability Mass Functions" },
      { number: "5.3", title: "Distribution Functions and Cumulative Distribution Functions" },
      { number: "5.4", title: "Bernoulli and Binomial Random Variables" },
      { number: "5.5", title: "Poisson, Geometric, Negative Binomial and Hypergeometric Random Variables" },
      { number: "5.LMR", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "6",
    title: "Continuous Random Variables and Probability Distributions",
    sections: [
      { number: "6.1", title: "Continuous Random Variables and Probability Density Functions" },
      { number: "6.2", title: "Distribution Functions of Continuous Random Variables" },
      { number: "6.3", title: "Expectation and Variance of Continuous Random Variables" },
      { number: "6.4", title: "Uniform, Normal and Exponential Random Variables" },
      { number: "6.5", title: "Gamma, Weibull, Cauchy, Beta and Pareto Distributions" },
      { number: "6.LMR", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "7",
    title: "Jointly Distributed Random Variables",
    sections: [
      { number: "7.1", title: "Joint Probability Distributions and Joint Distribution Functions" },
      { number: "7.2", title: "Marginal Distributions and Independence of Random Variables" },
      { number: "7.3", title: "Sums of Independent Random Variables" },
      { number: "7.4", title: "Conditional Distributions: Discrete and Continuous Cases" },
      { number: "7.5", title: "Order Statistics, Exchangeable Random Variables and Functions of Random Variables" },
      { number: "7.LMR", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "8",
    title: "Mathematical Expectation, Variance and Moments",
    sections: [
      { number: "8.1", title: "Mean and Expected Value of a Random Variable" },
      { number: "8.2", title: "Expectation of a Function and Sums of Random Variables" },
      { number: "8.3", title: "Variance and Covariance of Random Variables" },
      { number: "8.4", title: "Moments, Correlation and Variance of Linear Combinations" },
      { number: "8.5", title: "Conditional Expectation, Conditional Variance and Prediction" },
      { number: "8.LMR", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "9",
    title: "Special Discrete Distributions and Their Applications",
    sections: [
      { number: "9.1", title: "Introduction and Motivation for Discrete Probability Distributions" },
      { number: "9.2", title: "Binomial and Multinomial Distributions" },
      { number: "9.3", title: "Hypergeometric Distribution" },
      { number: "9.4", title: "Negative Binomial and Geometric Distributions" },
      { number: "9.5", title: "Poisson Distribution and Poisson Process" },
      { number: "9.LMR", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "10",
    title: "Special Continuous Distributions and Their Applications",
    sections: [
      { number: "10.1", title: "Continuous Uniform Distribution" },
      { number: "10.2", title: "Normal Distribution and Areas under the Normal Curve" },
      { number: "10.3", title: "Applications of the Normal Distribution and Normal Approximation to the Binomial" },
      { number: "10.4", title: "Gamma and Exponential Distributions" },
      { number: "10.5", title: "Chi-Squared, Beta, Lognormal and Weibull Distributions" },
      { number: "10.LMR", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "11",
    title: "Functions of Random Variables and Generating Functions",
    sections: [
      { number: "11.1", title: "Introduction to Functions and Transformations of Random Variables" },
      { number: "11.2", title: "Distribution of a Function of a Random Variable" },
      { number: "11.3", title: "Moments and Moment-Generating Functions" },
      { number: "11.4", title: "Joint Moment-Generating Functions" },
      { number: "11.5", title: "Properties and Applications of Generating Functions" },
      { number: "11.LMR", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "12",
    title: "Probability Inequalities, Limit Theorems and Sampling Distributions",
    sections: [
      { number: "12.1", title: "Chebyshev’s Inequality and Probability Bounds" },
      { number: "12.2", title: "Weak Law of Large Numbers and Strong Law of Large Numbers" },
      { number: "12.3", title: "Central Limit Theorem and Normal Approximation" },
      { number: "12.4", title: "Fundamental Sampling Distributions and Important Statistics" },
      { number: "12.5", title: "Sampling Distributions of Means and Variances; t- and F-Distributions" },
      { number: "12.LMR", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "13",
    title: "Statistical Estimation and Confidence Intervals",
    sections: [
      { number: "13.1", title: "Statistical Inference and Classical Methods of Estimation" },
      { number: "13.2", title: "Point Estimation and Estimating a Population Mean" },
      { number: "13.3", title: "Standard Error, Prediction Intervals and Tolerance Limits" },
      { number: "13.4", title: "One-Sample and Two-Sample Estimation of Means and Proportions" },
      { number: "13.5", title: "Estimation of Variances, Ratios of Variances and Maximum Likelihood Estimation" },
      { number: "13.LMR", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "14",
    title: "Testing of Statistical Hypotheses",
    sections: [
      { number: "14.1", title: "Statistical Hypotheses and General Concepts of Hypothesis Testing" },
      { number: "14.2", title: "Testing a Statistical Hypothesis and Decision-Making Procedure" },
      { number: "14.3", title: "P-Values and Their Use in Statistical Decisions" },
      { number: "14.4", title: "One-Sample and Two-Sample Tests for Means and Proportions" },
      { number: "14.5", title: "Tests Concerning Variances, Goodness of Fit, Independence and Homogeneity" },
      { number: "14.LMR", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "15",
    title: "Simple Linear Regression and Correlation",
    sections: [
      { number: "15.1", title: "Introduction to Linear Regression and the Regression Model" },
      { number: "15.2", title: "Least Squares Method and the Fitted Regression Model" },
      { number: "15.3", title: "Properties and Inference Concerning Regression Coefficients" },
      { number: "15.4", title: "Prediction, Choice of Regression Model and Analysis-of-Variance Approach" },
      { number: "15.5", title: "Regression Diagnostics, Data Transformations and Correlation" },
      { number: "15.LMR", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "16",
    title: "Multiple Linear Regression and Nonlinear Regression Models",
    sections: [
      { number: "16.1", title: "Introduction to Multiple Linear Regression" },
      { number: "16.2", title: "Estimation of Regression Coefficients and Matrix-Based Regression" },
      { number: "16.3", title: "Inference in Multiple Linear Regression" },
      { number: "16.4", title: "Model Selection, Indicator Variables and Sequential Methods" },
      { number: "16.5", title: "Residual Analysis, Cross Validation and Nonlinear Regression Models" },
      { number: "16.LMR", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "17",
    title: "One-Factor Experiments and Analysis of Variance",
    sections: [
      { number: "17.1", title: "Introduction to Experimental Design and Analysis of Variance" },
      { number: "17.2", title: "One-Way Analysis of Variance and Completely Randomized Design" },
      { number: "17.3", title: "Tests for Equality of Several Variances and Multiple Comparisons" },
      { number: "17.4", title: "Comparing Treatments in Blocks and Randomized Complete Block Designs" },
      { number: "17.5", title: "Graphical Methods, Model Checking and Random Effects Models" },
      { number: "17.LMR", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "18",
    title: "Factorial Experiments and Design of Experiments",
    sections: [
      { number: "18.1", title: "Introduction to Factorial Experiments" },
      { number: "18.2", title: "Interaction in Two-Factor Experiments" },
      { number: "18.3", title: "Two-Factor and Three-Factor Analysis of Variance" },
      { number: "18.4", title: "2^k Factorial Experiments and Calculation of Effects" },
      { number: "18.5", title: "Fractional Factorial Designs, Screening Designs and Response Surface Methodology" },
      { number: "18.LMR", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "19",
    title: "Nonparametric Statistics",
    sections: [
      { number: "19.1", title: "Introduction to Nonparametric Tests" },
      { number: "19.2", title: "Signed-Rank Test" },
      { number: "19.3", title: "Wilcoxon Rank-Sum Test" },
      { number: "19.4", title: "Kruskal-Wallis Test and Runs Test" },
      { number: "19.5", title: "Tolerance Limits and Rank Correlation Coefficient" },
      { number: "19.LMR", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "20",
    title: "Statistical Quality Control",
    sections: [
      { number: "20.1", title: "Introduction to Statistical Quality Control" },
      { number: "20.2", title: "Nature and Determination of Control Limits" },
      { number: "20.3", title: "Purposes and Interpretation of Control Charts" },
      { number: "20.4", title: "Control Charts for Variables and Attributes" },
      { number: "20.5", title: "Cumulative Sum (CUSUM) Control Charts" },
      { number: "20.LMR", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "21",
    title: "Bayesian Statistics",
    sections: [
      { number: "21.1", title: "Introduction to Bayesian Concepts" },
      { number: "21.2", title: "Bayesian Inference" },
      { number: "21.3", title: "Bayes Estimates Using a Decision Theory Framework" },
      { number: "21.4", title: "Prior Information, Observed Evidence and Posterior Reasoning" },
      { number: "21.5", title: "Applications and Interpretation of Bayesian Estimation" },
      { number: "21.LMR", title: "Chapter Last-Minute Revision" },
    ],
  },
  {
    number: "22",
    title: "Additional Topics in Probability, Stochastic Processes and Simulation",
    sections: [
      { number: "22.1", title: "Poisson Process" },
      { number: "22.2", title: "Markov Chains" },
      { number: "22.3", title: "Surprise, Uncertainty and Entropy" },
      { number: "22.4", title: "Coding Theory and Entropy" },
      { number: "22.5", title: "Simulation of Continuous and Discrete Random Variables; Variance Reduction Techniques" },
      { number: "22.LMR", title: "Chapter Last-Minute Revision" },
    ],
  },
];
