import Link from "next/link";
import type { Agent } from "@/lib/types";

const industryLabels: Record<string, string> = {
  insurance: "Insurance",
  healthcare: "Healthcare",
  finance: "Finance",
  ecommerce: "E-Commerce",
  education: "Education",
  logistics: "Logistics",
  retail: "Retail",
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

export function AgentCard({ agent }: { agent: Agent }) {
  return (
    <Link href={`/agents/${agent.slug}`} className="card block group">
      <div className="flex flex-wrap gap-2">
        <span className="badge-steel">{industryLabels[agent.industry]}</span>
        <span className="badge-navy">{functionLabels[agent.function]}</span>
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
      {agent.quantityMetrics.length > 0 && (
        <p className="mt-3 text-xs font-medium text-steel">
          {agent.quantityMetrics[0].label}: {agent.quantityMetrics[0].value}
        </p>
      )}
    </Link>
  );
}

export function ComparisonSection() {
  const rows = [
    {
      process: "Claims intake & classification",
      manual: "3–5 days, 2 FTEs per 100 claims",
      agent: "4 hours, automated with human review for exceptions",
    },
    {
      process: "Clinical note documentation",
      manual: "2.8 hrs/day per physician",
      agent: "0.9 hrs/day with physician sign-off",
    },
    {
      process: "Fraud alert investigation",
      manual: "94% false positive rate, 45 analysts",
      agent: "38% false positive rate, 3.2× analyst productivity",
    },
    {
      process: "Route planning (340 vehicles)",
      manual: "4 hours nightly, 62% utilization",
      agent: "Automated overnight, 81% utilization",
    },
    {
      process: "Student at-risk identification",
      manual: "Reactive, end-of-semester",
      agent: "Proactive, continuous monitoring with advisor alerts",
    },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-content">
        <h2 className="section-title">Manual process vs. AI agent</h2>
        <p className="section-subtitle">
          Side-by-side comparison from production deployments. Numbers are
          client-reported, anonymized.
        </p>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-navy text-left">
                <th className="pb-3 pr-4 font-semibold text-navy">Process</th>
                <th className="pb-3 pr-4 font-semibold text-slate-500">Manual</th>
                <th className="pb-3 font-semibold text-steel">AI Agent</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.process} className="border-b border-slate-100">
                  <td className="py-4 pr-4 font-medium text-navy">{row.process}</td>
                  <td className="py-4 pr-4 text-slate-500">{row.manual}</td>
                  <td className="py-4 text-steel-700">{row.agent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function MethodologySteps() {
  const steps = [
    {
      num: "01",
      title: "Discovery",
      desc: "Map how work happens today. Interview process owners, audit data sources, quantify failure costs. Deliverable: prioritized use case backlog with ROI estimates.",
    },
    {
      num: "02",
      title: "Design",
      desc: "Define agent architecture: which models, which data, which confidence thresholds, where humans stay in the loop. Deliverable: technical design document with evaluation criteria.",
    },
    {
      num: "03",
      title: "Build",
      desc: "Iterative development with weekly demos to process owners. Offline evaluation suite before any production traffic. Deliverable: agent passing regression gate.",
    },
    {
      num: "04",
      title: "Scale",
      desc: "Phased rollout by workflow segment. Monitoring dashboards, model drift detection, feedback loops with end users. Deliverable: production agent with operational runbook.",
    },
  ];

  return (
    <section className="section-padding bg-slate-50">
      <div className="container-content">
        <h2 className="section-title">How we build AI systems</h2>
        <p className="section-subtitle">
          Four phases. Every engagement follows this sequence — adjusted for
          complexity, not skipped for speed.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div key={step.num} className="card">
              <span className="text-2xl font-bold text-steel-100">{step.num}</span>
              <h3 className="mt-2 text-lg font-semibold text-navy">{step.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{step.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/methodology" className="btn-outline">
            Full Methodology Details
          </Link>
        </div>
      </div>
    </section>
  );
}
