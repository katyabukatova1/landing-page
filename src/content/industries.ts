import type { IndustryPage } from "@/lib/types";

export const industries: IndustryPage[] = [
  {
    slug: "insurance",
    name: "Insurance",
    headline: "AI Agents for Insurance Operations",
    description:
      "Agents for document-heavy insurance workflows — claims intake, underwriting support, fraud detection, and policy administration — with human review at decision points that require judgment.",
    seoTitle: "AI Agents for Insurance | Claims & Underwriting Automation",
    seoDescription:
      "AI agents for insurance claims processing, underwriting, fraud detection, and policy administration. Human-in-the-loop design for regulated environments.",
    challenges: [
      "Claims backlogs growing faster than adjuster capacity",
      "Underwriting inconsistency across regions and product lines",
      "Fraud detection generating too many false positives",
      "Policy administration trapped in manual data entry",
    ],
    agentIds: [
      "ins-claims",
      "ins-underwriting",
      "ins-fraud",
      "ins-cs",
      "ins-policy",
      "ins-pricing",
      "ins-sales",
    ],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    headline: "Healthcare AI Automation for Clinical Workflows",
    description:
      "Agents integrated with EHR workflows, requiring physician sign-off on clinical outputs. Designed around how care teams operate — not generic chatbot interfaces.",
    seoTitle: "Healthcare AI Automation | Clinical Documentation & Decision Support",
    seoDescription:
      "AI agents for clinical documentation, patient triage, revenue cycle management, and care coordination. HIPAA-aware implementations with physician review gates.",
    challenges: [
      "Physician documentation burden driving burnout",
      "Revenue leakage from coding and billing errors",
      "ED overcrowding from inappropriate triage routing",
      "Chronic disease management lacking proactive intervention",
    ],
    agentIds: [
      "hc-docs",
      "hc-engagement",
      "hc-coding",
      "hc-cds",
      "hc-triage",
      "hc-chronic",
      "hc-ops",
    ],
  },
  {
    slug: "finance",
    name: "Financial Services",
    headline: "Enterprise AI for Financial Services",
    description:
      "Agents for fraud detection, AML monitoring, KYC automation, and credit underwriting with audit trails, explainability, and compliance-aware architecture.",
    seoTitle: "Enterprise AI for Finance | Fraud, AML & Underwriting Agents",
    seoDescription:
      "AI agents for fraud detection, AML compliance monitoring, KYC automation, and loan underwriting. Regulatory-aware design with audit trails.",
    challenges: [
      "Fraud patterns evolving faster than rule-based detection",
      "AML alert volumes overwhelming investigation teams",
      "Customer onboarding slowed by manual KYC processes",
      "Credit decisions inconsistent across underwriter teams",
    ],
    agentIds: ["fin-fraud", "fin-underwriting", "fin-aml", "fin-kyc"],
  },
  {
    slug: "distribution",
    name: "Distribution & FMCG",
    headline: "AI Agents for Distribution Operations",
    description:
      "Agents for autonomous replenishment, supply chain visibility, supplier risk monitoring, and returns processing — integrated with ERP and WMS systems.",
    seoTitle: "AI Agents for Distribution | Replenishment & Supply Chain",
    seoDescription:
      "AI agents for demand forecasting, autonomous replenishment, supply chain control tower, and supplier risk management in distribution operations.",
    challenges: [
      "Manual replenishment unable to keep pace with store-level demand",
      "Supply chain decisions happening in functional silos",
      "Supplier disruptions identified too late",
      "Returns and claims processing creating operational bottlenecks",
    ],
    agentIds: [
      "dist-replenishment",
      "dist-control-tower",
      "dist-supplier-risk",
      "dist-returns",
      "log-forecast",
    ],
  },
  {
    slug: "retail",
    name: "Retail",
    headline: "AI Agents for Retail Operations",
    description:
      "Agents for shelf monitoring, dynamic pricing, fresh category optimization, store operations, loss prevention, and personalized recommendations.",
    seoTitle: "AI Agents for Retail | Shelf Intelligence & Dynamic Pricing",
    seoDescription:
      "AI agents for shelf intelligence, dynamic pricing, perishables optimization, store operations, and personalized recommendations in retail.",
    challenges: [
      "Out-of-stocks on shelf despite warehouse inventory",
      "Pricing and promotions unable to respond to market changes quickly",
      "Fresh category waste eroding margin",
      "Staff task allocation not aligned with store demand patterns",
    ],
    agentIds: [
      "retail-shelf-intelligence",
      "retail-dynamic-pricing",
      "retail-fresh-perishables",
      "retail-store-ops",
      "retail-loss-prevention",
      "retail-personalization",
      "retail-category-mgmt",
    ],
  },
  {
    slug: "ecommerce",
    name: "E-Commerce",
    headline: "AI Agents for E-Commerce Operations",
    description:
      "Agents for personalization, intelligent search, customer support, and pricing — integrated with existing commerce platforms and order management systems.",
    seoTitle: "AI Agents for E-Commerce | Personalization & Support",
    seoDescription:
      "AI agents for e-commerce personalization, intelligent search, dynamic pricing, and customer support automation.",
    challenges: [
      "Generic product discovery failing to convert browsers",
      "Search relevance driving lost sales",
      "Support volumes spiking during peak seasons",
      "Manual pricing updates lagging competitive moves",
    ],
    agentIds: [
      "ecom-personalization",
      "ecom-support",
      "ecom-pricing",
      "ecom-search",
    ],
  },
  {
    slug: "education",
    name: "Education",
    headline: "AI Agents for Student Success",
    description:
      "Agents that extend advisor and instructor capacity — adaptive tutoring, automated grading, retention prediction — without replacing educator relationships.",
    seoTitle: "AI Agents for Education | Tutoring & Student Retention",
    seoDescription:
      "AI agents for personalized tutoring, automated assessment, student retention prediction, and academic advising support.",
    challenges: [
      "Gateway course failure rates driving attrition",
      "Advisor-to-student ratios making proactive support impossible",
      "Instructor time consumed by grading instead of teaching",
      "Course development cycles too slow for market demands",
    ],
    agentIds: [
      "edu-tutor",
      "edu-grading",
      "edu-retention",
      "edu-advisor",
      "edu-curriculum",
      "edu-content",
      "edu-admissions",
    ],
  },
  {
    slug: "logistics",
    name: "Logistics & Supply Chain",
    headline: "AI Agents for Supply Chain Operations",
    description:
      "Agents for demand forecasting, route optimization, warehouse coordination, and exception management — integrated with ERP, WMS, and TMS systems.",
    seoTitle: "AI Agents for Logistics | Forecasting & Route Optimization",
    seoDescription:
      "AI agents for demand forecasting, fleet route optimization, warehouse operations, and supply chain visibility.",
    challenges: [
      "Demand forecasting accuracy affecting working capital",
      "Manual route planning unable to adapt to real-time disruptions",
      "Warehouse productivity gaps from suboptimal task allocation",
      "Shipment visibility gaps causing SLA violations",
    ],
    agentIds: [
      "log-forecast",
      "log-route",
      "log-warehouse",
      "log-visibility",
      "log-procurement",
      "log-cs",
      "log-control-tower",
    ],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    headline: "AI Agents for Manufacturing Operations",
    description:
      "Industry coverage expanding. Initial focus on predictive maintenance, quality inspection, and production planning agents. Additional use cases to be added.",
    seoTitle: "AI Agents for Manufacturing | Predictive Maintenance",
    seoDescription:
      "AI agents for predictive maintenance, quality inspection, and production planning in manufacturing environments.",
    challenges: [
      "Unplanned equipment downtime disrupting production schedules",
      "Quality inspection relying on manual sampling",
      "Production planning not reflecting real-time supply constraints",
      "Maintenance schedules based on fixed intervals rather than condition",
    ],
    agentIds: [],
  },
];

export function getIndustryBySlug(slug: string): IndustryPage | undefined {
  return industries.find((i) => i.slug === slug);
}
