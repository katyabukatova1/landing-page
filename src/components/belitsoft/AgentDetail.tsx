import Link from "next/link";
import { notFound } from "next/navigation";
import { getAgentBySlug, agents } from "@/content/agents";
import { useCases, getUseCasesByIndustry } from "@/content/use-cases";
import { categoryLabels, getAgentCategory } from "@/lib/agent-utils";
import { bs } from "@/lib/belitsoft-paths";
import { BsCTA } from "./Cards";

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

const maturityLabels: Record<string, string> = {
  assisted: "Assisted — agent recommends, human decides",
  "semi-autonomous": "Semi-autonomous — agent acts, human reviews exceptions",
  autonomous: "Autonomous — agent executes within defined guardrails",
};

export function BelitsoftAgentDetail({ slug }: { slug: string }) {
  const agent = getAgentBySlug(slug);
  if (!agent) notFound();

  const category = getAgentCategory(agent);
  const workflowSteps =
    agent.workflowSteps ?? [
      "Receive and validate input data",
      `${agent.technologies[0] ?? "AI model"} processing`,
      "Apply decision logic with confidence scoring",
      "Route to automated action or human review",
      "Execute downstream system integration",
      "Log audit trail",
    ];

  const relatedUseCases = useCases.filter((uc) =>
    uc.relatedAgentIds.includes(agent.id)
  );
  const fallbackCases = getUseCasesByIndustry(agent.industry).slice(0, 3);
  const scenarios = relatedUseCases.length > 0 ? relatedUseCases : fallbackCases;

  return (
    <>
      <section className="border-b-4 border-belitsoft-green bg-belitsoft-gray-50">
        <div className="bs-container py-12 md:py-16">
          <Link href={bs("/agents")} className="text-sm font-medium text-belitsoft-green hover:underline">
            ← AI Agents Library
          </Link>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="bs-badge-primary">{industryLabels[agent.industry]}</span>
            <span className="bs-badge-gray">{categoryLabels[category]}</span>
            <span className="bs-badge-gray capitalize">{agent.maturity.replace("-", " ")}</span>
          </div>
          <h1 className="mt-4 bs-title">{agent.name}</h1>
          <p className="mt-4 max-w-3xl text-lg text-belitsoft-gray-600">{agent.description}</p>
        </div>
      </section>

      <section className="bs-section bg-white">
        <div className="bs-container">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-10">
              <BsBlock title="Business pains" items={agent.businessPains} />
              <div>
                <h2 className="text-xl font-bold text-belitsoft-dark">Data sources</h2>
                <p className="mt-3 text-sm leading-relaxed text-belitsoft-gray-600">{agent.dataSources}</p>
              </div>
              <div className="rounded-xl bg-belitsoft-green-50 p-6">
                <h2 className="text-xl font-bold text-belitsoft-dark">Agent logic</h2>
                <p className="mt-3 text-sm text-belitsoft-gray-700">
                  <strong>Technologies:</strong> {agent.technologies.join(", ")}
                </p>
                <p className="mt-3 text-sm text-belitsoft-gray-700">
                  <strong>Actions:</strong> {agent.actions}
                </p>
              </div>
              <div>
                <h2 className="text-xl font-bold text-belitsoft-dark">Process flow</h2>
                <ol className="mt-4 space-y-3">
                  {workflowSteps.map((step, i) => (
                    <li key={i} className="flex gap-3 text-sm text-belitsoft-gray-600">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-belitsoft-green text-xs font-bold text-white">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
              {agent.decisionPoints && <BsBlock title="Decision points" items={agent.decisionPoints} />}
              {agent.humanReviewStages && <BsBlock title="Human review stages" items={agent.humanReviewStages} />}
              <BsBlock title="Quality impact" items={agent.qualityImpact} />
              {agent.quantityMetrics.length > 0 && (
                <div>
                  <h2 className="text-xl font-bold text-belitsoft-dark">Expected operational metrics</h2>
                  <p className="mt-1 text-xs text-belitsoft-gray-500">Industry benchmark ranges — not deployment guarantees.</p>
                  <div className="mt-4 overflow-x-auto rounded-xl border border-belitsoft-gray-200">
                    <table className="w-full text-sm">
                      <thead className="bg-belitsoft-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left font-semibold text-belitsoft-dark">Metric</th>
                          <th className="px-4 py-3 text-left font-semibold text-belitsoft-green">Typical range</th>
                        </tr>
                      </thead>
                      <tbody>
                        {agent.quantityMetrics.map((m) => (
                          <tr key={m.label} className="border-t border-belitsoft-gray-200">
                            <td className="px-4 py-3 text-belitsoft-gray-600">{m.label}</td>
                            <td className="px-4 py-3 font-semibold text-belitsoft-green">{m.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
              {agent.examples.length > 0 && (
                <div>
                  <h2 className="text-xl font-bold text-belitsoft-dark">Industry reference implementations</h2>
                  <p className="mt-1 text-xs text-belitsoft-gray-500">Publicly known industry examples — not Belitsoft client engagements.</p>
                  <p className="mt-3 text-sm text-belitsoft-gray-600">{agent.examples.join(" · ")}</p>
                </div>
              )}
            </div>

            <div className="space-y-5">
              <SidebarCard title="Automation maturity" content={maturityLabels[agent.maturity]} />
              <SidebarCard title="Inputs" content={agent.inputs ?? agent.dataSources} />
              <SidebarCard title="Outputs" content={agent.outputs ?? agent.actions} />
              <div className="bs-card">
                <h3 className="font-bold text-belitsoft-dark">System integrations</h3>
                {agent.integrations ? (
                  <ul className="mt-3 space-y-1">
                    {agent.integrations.map((s) => (
                      <li key={s} className="text-sm text-belitsoft-gray-600">• {s}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm text-belitsoft-gray-600">Configured per client environment.</p>
                )}
              </div>
              <div className="bs-card">
                <h3 className="font-bold text-belitsoft-dark">Technology stack</h3>
                <div className="mt-3 flex flex-wrap gap-1">
                  {agent.technologies.map((t) => (
                    <span key={t} className="bs-badge-gray">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {scenarios.length > 0 && (
        <section className="bs-section bg-belitsoft-gray-50">
          <div className="bs-container">
            <h2 className="bs-title-sm">Related business scenarios</h2>
            <ul className="mt-6 space-y-3">
              {scenarios.map((uc) => (
                <li key={uc.id}>
                  <Link href={bs(`/use-cases/${uc.slug}`)} className="font-semibold text-belitsoft-green hover:underline">
                    {uc.title} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <BsCTA title={`Discuss deploying ${agent.name}`} />
    </>
  );
}

function BsBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="text-xl font-bold text-belitsoft-dark">{title}</h2>
      <ul className="mt-4 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm text-belitsoft-gray-600">
            <span className="font-bold text-belitsoft-green">→</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function SidebarCard({ title, content }: { title: string; content: string }) {
  return (
    <div className="bs-card border-l-4 border-l-belitsoft-green">
      <h3 className="font-bold text-belitsoft-dark">{title}</h3>
      <p className="mt-2 text-sm text-belitsoft-gray-600">{content}</p>
    </div>
  );
}

export function belitsoftAgentSlugs() {
  return agents.map((a) => ({ slug: a.slug }));
}
