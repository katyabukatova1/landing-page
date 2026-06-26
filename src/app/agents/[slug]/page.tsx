import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { agents, getAgentBySlug } from "@/content/agents";
import { useCases, getUseCasesByIndustry } from "@/content/use-cases";
import { categoryLabels, getAgentCategory } from "@/lib/agent-utils";
import type { Industry, UseCase } from "@/lib/types";
import { CTABlock } from "@/components/Trust";

export function generateStaticParams() {
  return agents.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const agent = getAgentBySlug(params.slug);
  if (!agent) return { title: "Agent Not Found" };
  return {
    title: agent.name,
    description: agent.description,
  };
}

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
  assisted: "Assisted — agent recommends, human decides",
  "semi-autonomous": "Semi-autonomous — agent acts, human reviews exceptions",
  autonomous: "Autonomous — agent executes within defined guardrails",
};

export default function AgentDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const agent = getAgentBySlug(params.slug);
  if (!agent) notFound();

  const category = getAgentCategory(agent);
  const workflowSteps =
    agent.workflowSteps ?? [
      "Receive and validate input data",
      `${agent.technologies[0] ?? "AI model"} processing`,
      "Apply decision logic with confidence scoring",
      "Route to automated action or human review based on threshold",
      "Execute downstream system integration",
      "Log audit trail",
    ];

  const relatedUseCases = useCases.filter((uc) =>
    uc.relatedAgentIds.includes(agent.id)
  );

  return (
    <>
      <section className="bg-navy py-16">
        <div className="container-content">
          <Link
            href="/agents"
            className="text-sm text-slate-400 hover:text-white"
          >
            ← AI Agents Library
          </Link>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="badge bg-navy-700 text-slate-300">
              {industryLabels[agent.industry]}
            </span>
            <span className="badge bg-navy-700 text-slate-300">
              {categoryLabels[category]}
            </span>
            <span className="badge bg-navy-700 text-slate-300">
              {functionLabels[agent.function]}
            </span>
            <span className="badge bg-navy-700 text-slate-300 capitalize">
              {agent.maturity.replace("-", " ")}
            </span>
          </div>
          <h1 className="mt-4 font-serif text-3xl font-semibold text-white md:text-4xl">
            {agent.name}
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-300">
            {agent.description}
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-content">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-10">
              <div>
                <h2 className="text-lg font-semibold text-navy">Business pains</h2>
                <ul className="mt-4 space-y-2">
                  {agent.businessPains.map((pain) => (
                    <li key={pain} className="flex gap-2 text-sm text-slate-600">
                      <span className="text-steel">—</span>
                      {pain}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-navy">Data sources</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {agent.dataSources}
                </p>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-navy">
                  Agent logic: data → processing → action
                </h2>
                <div className="mt-4 space-y-4 rounded border border-slate-200 bg-slate-50 p-6 text-sm">
                  <div>
                    <span className="font-semibold text-navy">Technologies: </span>
                    <span className="text-slate-600">
                      {agent.technologies.join(", ")}
                    </span>
                  </div>
                  <div>
                    <span className="font-semibold text-navy">Actions: </span>
                    <span className="text-slate-600">{agent.actions}</span>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-navy">Process flow</h2>
                <ol className="mt-4 space-y-3">
                  {workflowSteps.map((step, i) => (
                    <li key={i} className="flex gap-3 text-sm text-slate-600">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-steel-50 text-xs font-medium text-steel">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              {agent.decisionPoints && agent.decisionPoints.length > 0 && (
                <div>
                  <h2 className="text-lg font-semibold text-navy">Decision points</h2>
                  <ul className="mt-4 space-y-2">
                    {agent.decisionPoints.map((point) => (
                      <li key={point} className="text-sm text-slate-600">
                        • {point}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {agent.humanReviewStages && agent.humanReviewStages.length > 0 && (
                <div>
                  <h2 className="text-lg font-semibold text-navy">Human review stages</h2>
                  <ul className="mt-4 space-y-2">
                    {agent.humanReviewStages.map((stage) => (
                      <li key={stage} className="text-sm text-slate-600">
                        • {stage}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h2 className="text-lg font-semibold text-navy">Quality impact</h2>
                <ul className="mt-4 space-y-2">
                  {agent.qualityImpact.map((q) => (
                    <li key={q} className="text-sm text-slate-600">
                      • {q}
                    </li>
                  ))}
                </ul>
              </div>

              {agent.quantityMetrics.length > 0 && (
                <div>
                  <h2 className="text-lg font-semibold text-navy">
                    Expected operational metrics
                  </h2>
                  <p className="mt-2 text-xs text-slate-500">
                    Industry benchmark ranges for reference — not guarantees for any
                    specific deployment.
                  </p>
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 text-left">
                          <th className="pb-2 font-medium text-navy">Metric</th>
                          <th className="pb-2 font-medium text-steel">Typical range</th>
                        </tr>
                      </thead>
                      <tbody>
                        {agent.quantityMetrics.map((m) => (
                          <tr key={m.label} className="border-b border-slate-100">
                            <td className="py-3 text-slate-600">{m.label}</td>
                            <td className="py-3 font-medium text-steel">{m.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {agent.examples.length > 0 && (
                <div>
                  <h2 className="text-lg font-semibold text-navy">
                    Industry reference implementations
                  </h2>
                  <p className="mt-2 text-xs text-slate-500">
                    Publicly known implementations in the industry — not Belitsoft client
                    engagements.
                  </p>
                  <p className="mt-3 text-sm text-slate-600">
                    {agent.examples.join(" · ")}
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="card">
                <h3 className="text-sm font-semibold text-navy">Automation maturity</h3>
                <p className="mt-2 text-sm text-slate-600">
                  {maturityLabels[agent.maturity]}
                </p>
              </div>

              <div className="card">
                <h3 className="text-sm font-semibold text-navy">Inputs</h3>
                <p className="mt-2 text-sm text-slate-600">
                  {agent.inputs ?? agent.dataSources}
                </p>
              </div>

              <div className="card">
                <h3 className="text-sm font-semibold text-navy">Outputs</h3>
                <p className="mt-2 text-sm text-slate-600">
                  {agent.outputs ?? agent.actions}
                </p>
              </div>

              <div className="card">
                <h3 className="text-sm font-semibold text-navy">System integrations</h3>
                {agent.integrations ? (
                  <ul className="mt-2 space-y-1">
                    {agent.integrations.map((sys) => (
                      <li key={sys} className="text-sm text-slate-600">
                        • {sys}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm text-slate-600">
                    Configured per client environment — typically ERP, CRM, EHR, WMS,
                    TMS, or industry-specific platforms.
                  </p>
                )}
              </div>

              <div className="card">
                <h3 className="text-sm font-semibold text-navy">Technology stack</h3>
                <div className="mt-2 flex flex-wrap gap-1">
                  {agent.technologies.map((tech) => (
                    <span key={tech} className="badge bg-slate-100 text-slate-600">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AgentRelatedUseCases
        relatedUseCases={relatedUseCases}
        industry={agent.industry}
      />

      <CTABlock
        title={`Discuss deploying ${agent.name}`}
        subtitle="We assess workflow feasibility, data readiness, and integration requirements during a structured discovery phase."
      />
    </>
  );
}

function AgentRelatedUseCases({
  relatedUseCases,
  industry,
}: {
  relatedUseCases: UseCase[];
  industry: Industry;
}) {
  const industryCases = getUseCasesByIndustry(industry).slice(0, 3);
  const toShow = relatedUseCases.length > 0 ? relatedUseCases : industryCases;
  if (toShow.length === 0) return null;

  return (
    <section className="section-padding bg-slate-50">
      <div className="container-content">
        <h2 className="section-title">Related business scenarios</h2>
        <p className="mt-3 text-sm text-slate-600">
          Use cases where this agent applies in enterprise operations.
        </p>
        <ul className="mt-6 space-y-3">
          {toShow.map((uc) => (
            <li key={uc.id}>
              <Link
                href={`/use-cases/${uc.slug}`}
                className="text-sm font-medium text-steel hover:underline"
              >
                {uc.title} →
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
