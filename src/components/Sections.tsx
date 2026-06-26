import Link from "next/link";
import type { Agent } from "@/lib/types";
import type { UseCase } from "@/lib/types";
import { categoryLabels, getAgentCategory } from "@/lib/agent-utils";

const industryLabels: Record<string, string> = {
  insurance: "Insurance",
  healthcare: "Healthcare",
  finance: "Finance",
  ecommerce: "E-Commerce",
  education: "Education",
  logistics: "Logistics",
  distribution: "Distribution",
  retail: "Retail",
  manufacturing: "Manufacturing",
};

const functionLabels: Record<string, string> = {
  ops: "Operations",
  sales: "Sales",
  support: "Support",
  analytics: "Analytics",
};

const maturityLabels: Record<string, string> = {
  assisted: "Assisted",
  "semi-autonomous": "Semi-autonomous",
  autonomous: "Autonomous",
};

export function UseCaseCard({ useCase }: { useCase: UseCase }) {
  return (
    <Link href={`/use-cases/${useCase.slug}`} className="card block group">
      <span className="badge-steel">{industryLabels[useCase.industry]}</span>
      <h3 className="mt-3 text-base font-semibold text-navy group-hover:text-steel transition-colors">
        {useCase.title}
      </h3>
      <p className="mt-2 text-sm text-slate-600 line-clamp-3">
        {useCase.businessProblem}
      </p>
      <div className="mt-3 flex flex-wrap gap-1">
        {useCase.affectedFunctions.slice(0, 3).map((fn) => (
          <span key={fn} className="badge bg-slate-100 text-slate-600">
            {fn}
          </span>
        ))}
      </div>
      {useCase.relatedAgentIds.length > 0 && (
        <p className="mt-3 text-xs font-medium text-steel">
          {useCase.relatedAgentIds.length} related agent
          {useCase.relatedAgentIds.length > 1 ? "s" : ""} →
        </p>
      )}
    </Link>
  );
}

export function AgentCard({ agent }: { agent: Agent }) {
  const category = getAgentCategory(agent);
  return (
    <Link href={`/agents/${agent.slug}`} className="card block group">
      <div className="flex flex-wrap gap-2">
        <span className="badge-steel">{industryLabels[agent.industry]}</span>
        <span className="badge-navy">{categoryLabels[category]}</span>
        <span className="badge bg-slate-100 text-slate-600">
          {maturityLabels[agent.maturity]}
        </span>
        <span className="badge bg-slate-100 text-slate-600">
          {functionLabels[agent.function]}
        </span>
      </div>
      <h3 className="mt-3 text-base font-semibold text-navy group-hover:text-steel transition-colors">
        {agent.name}
      </h3>
      <p className="mt-2 text-sm text-slate-600 line-clamp-3">
        {agent.description}
      </p>
      {agent.technologies.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1">
          {agent.technologies.slice(0, 3).map((tech) => (
            <span key={tech} className="text-xs text-slate-500">
              {tech}
              {agent.technologies.indexOf(tech) < Math.min(2, agent.technologies.length - 1)
                ? " ·"
                : ""}
            </span>
          ))}
        </div>
      )}
      {agent.integrations && agent.integrations.length > 0 && (
        <p className="mt-2 text-xs text-slate-500">
          Integrates: {agent.integrations.slice(0, 3).join(", ")}
        </p>
      )}
    </Link>
  );
}

export function FeaturedAgentCard({ agent }: { agent: Agent }) {
  const category = getAgentCategory(agent);
  return (
    <Link href={`/agents/${agent.slug}`} className="card block group">
      <div className="flex flex-wrap gap-2">
        <span className="badge-steel">{industryLabels[agent.industry]}</span>
        <span className="badge-navy">{categoryLabels[category]}</span>
        <span className="badge bg-slate-100 text-slate-600">
          {maturityLabels[agent.maturity]}
        </span>
      </div>
      <h3 className="mt-3 text-base font-semibold text-navy group-hover:text-steel transition-colors">
        {agent.name}
      </h3>
      <p className="mt-2 text-sm text-slate-600 line-clamp-3">
        {agent.description}
      </p>
      <div className="mt-3 flex flex-wrap gap-1">
        {agent.technologies.slice(0, 4).map((tech) => (
          <span key={tech} className="badge bg-slate-100 text-slate-600">
            {tech}
          </span>
        ))}
      </div>
      {agent.inputs && (
        <p className="mt-3 text-xs text-slate-500">
          <span className="font-medium text-slate-600">Inputs:</span>{" "}
          {agent.inputs.length > 80 ? `${agent.inputs.slice(0, 80)}…` : agent.inputs}
        </p>
      )}
      {agent.humanReviewStages && agent.humanReviewStages.length > 0 && (
        <p className="mt-2 text-xs text-slate-500">
          Human review at {agent.humanReviewStages.length} stage
          {agent.humanReviewStages.length > 1 ? "s" : ""}
        </p>
      )}
    </Link>
  );
}

export function AgentCategoriesOverview() {
  const categories = [
    {
      title: "Document Intelligence",
      desc: "Extract, classify, and validate data from claims forms, medical records, contracts, invoices, and correspondence at enterprise scale.",
      scenarios: ["Claims document processing", "Clinical note generation", "KYC document verification", "Invoice reconciliation"],
    },
    {
      title: "Conversational & Support",
      desc: "Policy-grounded assistants for customer service, internal operations, and employee self-service with escalation to human agents.",
      scenarios: ["Claims status inquiries", "Student advising support", "Order and return handling", "Supplier communication"],
    },
    {
      title: "Decision Scoring & Risk",
      desc: "Real-time risk assessment, fraud detection, credit scoring, and pricing optimization with explainable outputs.",
      scenarios: ["Underwriting decisions", "AML alert triage", "Fraud network detection", "Dynamic pricing"],
    },
    {
      title: "Forecasting & Optimization",
      desc: "Demand sensing, replenishment planning, route optimization, and resource allocation with scenario simulation.",
      scenarios: ["SKU-level demand forecasting", "Fleet route planning", "Fresh category ordering", "Assortment optimization"],
    },
    {
      title: "Computer Vision",
      desc: "Visual inspection, shelf monitoring, damage assessment, and loss prevention using edge and cloud CV pipelines.",
      scenarios: ["Shelf gap detection", "Claims damage photos", "Planogram compliance", "Shrinkage monitoring"],
    },
    {
      title: "Orchestration & Integration",
      desc: "Multi-agent coordination across ERP, WMS, TMS, EHR, and CRM with defined human approval gates.",
      scenarios: ["Supply chain control tower", "Cross-system workflow automation", "Store operations tasking", "End-to-end process orchestration"],
    },
    {
      title: "Compliance & Risk",
      desc: "Regulatory monitoring, audit trail generation, supplier risk assessment, and policy enforcement automation.",
      scenarios: ["AML transaction monitoring", "Supplier disruption alerts", "Regulatory reporting support", "Policy compliance checks"],
    },
    {
      title: "Knowledge Retrieval & RAG",
      desc: "Grounded answers from policy documents, knowledge bases, and enterprise repositories with source attribution.",
      scenarios: ["Policy Q&A for contact centers", "Internal IT helpdesk", "Regulatory document search", "Product catalog queries"],
    },
    {
      title: "Speech & Voice Intelligence",
      desc: "Transcription, intent detection, and voice-driven workflow triggers for call centers and field operations.",
      scenarios: ["Call center transcription", "Voice-driven data entry", "Meeting capture for clinical notes", "IVR deflection"],
    },
    {
      title: "Personalization & Recommendations",
      desc: "Customer segmentation, product affinity scoring, and offer selection across digital and in-store channels.",
      scenarios: ["E-commerce product recommendations", "Loyalty offer targeting", "Cross-sell in insurance", "Course recommendations"],
    },
    {
      title: "Workflow Automation",
      desc: "Rule-based and AI-driven task routing, approval chains, and downstream system actions with state management.",
      scenarios: ["Claims escalation routing", "Invoice approval workflows", "Onboarding task orchestration", "Exception handling queues"],
    },
    {
      title: "Predictive Analytics",
      desc: "Forward-looking models for retention, demand, equipment failure, and portfolio risk with explainable drivers.",
      scenarios: ["Student dropout prediction", "Equipment failure forecasting", "Churn modeling", "Portfolio loss prediction"],
    },
  ];

  return (
    <section className="section-padding bg-slate-50">
      <div className="container-content">
        <h2 className="section-title">AI agent categories</h2>
        <p className="mt-3 text-slate-600">
          Enterprise AI agents grouped by primary capability. Most implementations
          combine agents from multiple categories within a single workflow.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <div key={cat.title} className="card">
              <h3 className="text-base font-semibold text-navy">{cat.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{cat.desc}</p>
              <ul className="mt-3 space-y-1">
                {cat.scenarios.map((s) => (
                  <li key={s} className="text-xs text-slate-500">
                    • {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/agents" className="btn-outline">
            Browse Agent Library
          </Link>
        </div>
      </div>
    </section>
  );
}

export function ComparisonSection() {
  const rows = [
    {
      process: "Insurance claims intake",
      manual:
        "Adjuster manually reviews documents, re-keys data, verifies coverage against policy PDFs. Complex claims queue for days.",
      agent:
        "Agent extracts claim data, validates coverage, assesses damage from photos. Low-complexity claims route for straight-through processing; exceptions go to adjuster workbench with pre-populated context.",
    },
    {
      process: "Clinical documentation",
      manual:
        "Physician documents encounters after hours. Notes vary in completeness. Coding team reviews for billing accuracy separately.",
      agent:
        "Ambient capture generates structured draft notes during encounter. Physician reviews and signs before EHR entry. Coding suggestions flagged for coder validation.",
    },
    {
      process: "AML alert investigation",
      manual:
        "Analyst reviews rule-generated alerts, manually traces transaction chains across systems, documents findings for compliance review.",
      agent:
        "Graph analysis scores alert priority and surfaces related entities. Analyst receives pre-built case file with transaction timeline. SAR drafting assisted with audit trail.",
    },
    {
      process: "Distribution replenishment",
      manual:
        "Planners review stock reports weekly, create POs in ERP, respond to store stockout calls ad hoc.",
      agent:
        "Continuous stock monitoring triggers replenishment orders. Planner queries status via conversational interface. Budget-threshold orders require approval before submission.",
    },
    {
      process: "Retail shelf availability",
      manual:
        "Staff walk aisles on scheduled rounds. Out-of-stocks logged manually and communicated to replenishment with delay.",
      agent:
        "Computer vision detects shelf gaps. Restocking tasks pushed to staff mobile app. Demand signal feeds distribution replenishment agent automatically.",
    },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-content">
        <h2 className="section-title">Manual process vs. AI agent</h2>
        <p className="section-subtitle">
          How enterprise workflows change when AI agents handle structured,
          repeatable steps — with humans retained at decision points that require judgment.
        </p>
        <div className="mt-8 space-y-6">
          {rows.map((row) => (
            <div key={row.process} className="card">
              <h3 className="text-sm font-semibold text-navy">{row.process}</h3>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Current manual process
                  </p>
                  <p className="mt-2 text-sm text-slate-600">{row.manual}</p>
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-steel">
                    With AI agent
                  </p>
                  <p className="mt-2 text-sm text-slate-600">{row.agent}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export { MethodologySteps } from "./MethodologySteps";