import type { IndustryPage } from "@/lib/types";

export const industries: IndustryPage[] = [
  {
    slug: "insurance",
    name: "Insurance",
    headline: "AI Agents for Insurance Operations",
    description:
      "Insurance carriers face a structural mismatch: claim volumes grow while adjuster headcount stays flat. We build agents that handle document-heavy workflows — claims intake, underwriting support, fraud detection — while keeping humans in the loop for decisions that require judgment.",
    seoTitle: "AI Agents for Insurance | Enterprise Claims & Underwriting Automation",
    seoDescription:
      "Deploy AI agents for insurance claims processing, underwriting, fraud detection, and policy administration. Proven implementations with 60–80% cycle time reduction.",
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
    headline: "Healthcare AI Automation That Clinicians Actually Use",
    description:
      "Healthcare AI fails when it adds work instead of removing it. Our agents integrate with existing EHR workflows, require physician sign-off on clinical outputs, and are designed around how care teams actually operate — not how a product demo looks.",
    seoTitle: "Healthcare AI Automation | Clinical Documentation & Decision Support Agents",
    seoDescription:
      "AI agents for clinical documentation, patient triage, revenue cycle management, and care coordination. HIPAA-compliant implementations with measurable physician time savings.",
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
    headline: "Enterprise AI Solutions for Financial Services",
    description:
      "Financial institutions need AI that operates within regulatory constraints — not despite them. We build agents for fraud detection, AML monitoring, KYC automation, and credit underwriting with audit trails, explainability, and sub-100ms inference where it matters.",
    seoTitle: "Enterprise AI Solutions for Finance | Fraud, AML & Underwriting Agents",
    seoDescription:
      "Deploy AI agents for real-time fraud detection, AML compliance monitoring, KYC automation, and loan underwriting. Regulatory-compliant implementations with proven ROI.",
    challenges: [
      "Fraud losses growing faster than rule-based detection can adapt",
      "AML alert volumes overwhelming investigation teams",
      "Customer onboarding slowed by manual KYC processes",
      "Credit decisions inconsistent across underwriter teams",
    ],
    agentIds: ["fin-fraud", "fin-underwriting", "fin-aml", "fin-kyc"],
  },
  {
    slug: "ecommerce",
    name: "E-Commerce & Retail",
    headline: "AI Agents for E-Commerce Growth",
    description:
      "E-commerce margins depend on conversion and retention, not traffic alone. We deploy personalization, search, pricing, and support agents that integrate with your existing commerce stack and improve metrics you can measure in weeks, not quarters.",
    seoTitle: "AI Agents for E-Commerce | Personalization, Search & Dynamic Pricing",
    seoDescription:
      "AI agents for e-commerce personalization, intelligent search, dynamic pricing, and customer support. Proven conversion rate improvements of 15–35%.",
    challenges: [
      "Generic product discovery failing to convert browsers",
      "Search relevance driving lost sales and high bounce rates",
      "Manual pricing updates lagging competitive moves",
      "Support volumes spiking during peak seasons",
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
    headline: "AI Agents for Student Success at Scale",
    description:
      "Universities and EdTech platforms face a scaling problem: more students, same number of advisors and instructors. Our agents extend human capacity — adaptive tutoring, automated grading, retention prediction — without replacing the educator relationship.",
    seoTitle: "AI Agents for Education | Adaptive Tutoring & Student Retention",
    seoDescription:
      "Deploy AI agents for personalized tutoring, automated assessment, student retention prediction, and academic advising. Proven improvements in pass rates and retention.",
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
      "Supply chains generate data faster than operations teams can act on it. We build agents for demand forecasting, route optimization, warehouse coordination, and exception management — integrated with ERP, WMS, and TMS systems you already run.",
    seoTitle: "AI Agents for Logistics | Demand Forecasting & Route Optimization",
    seoDescription:
      "Deploy AI agents for demand forecasting, fleet route optimization, warehouse operations, and supply chain visibility. Proven cost reductions of 10–25% in transportation.",
    challenges: [
      "Demand forecasting accuracy eroding working capital efficiency",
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
];

export function getIndustryBySlug(slug: string): IndustryPage | undefined {
  return industries.find((i) => i.slug === slug);
}
