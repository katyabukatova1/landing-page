export type Industry =
  | "insurance"
  | "healthcare"
  | "finance"
  | "ecommerce"
  | "education"
  | "logistics"
  | "retail";

export type AgentFunction = "ops" | "sales" | "support" | "analytics";

export type MaturityLevel = "assisted" | "semi-autonomous" | "autonomous";

export interface Agent {
  id: string;
  slug: string;
  name: string;
  industry: Industry;
  function: AgentFunction;
  maturity: MaturityLevel;
  description: string;
  businessPains: string[];
  dataSources: string;
  technologies: string[];
  actions: string;
  qualityImpact: string[];
  quantityMetrics: { label: string; value: string }[];
  examples: string[];
  featured?: boolean;
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  industry: Industry;
  agentId: string;
  clientType: string;
  background: string;
  challenge: string;
  solution: string;
  architecture: string[];
  implementationSteps: string[];
  results: { metric: string; value: string; context: string }[];
  techStack: string[];
  lessonsLearned: string[];
  automationLevel: MaturityLevel;
}

export interface IndustryPage {
  slug: Industry;
  name: string;
  headline: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  challenges: string[];
  agentIds: string[];
}

export interface Article {
  slug: string;
  title: string;
  category: "article" | "whitepaper" | "benchmark" | "architecture";
  excerpt: string;
  readTime: string;
  publishedAt: string;
  author: string;
  content: string[];
}

export interface ArchitecturePattern {
  id: string;
  name: string;
  description: string;
  components: string[];
  useCases: string[];
  diagram: string;
}
