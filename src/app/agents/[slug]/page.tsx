import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { agents, getAgentBySlug } from "@/content/agents";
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

export default function AgentDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const agent = getAgentBySlug(params.slug);
  if (!agent) notFound();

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
            <span className="badge bg-navy-700 text-slate-300 capitalize">
              {agent.industry}
            </span>
            <span className="badge bg-navy-700 text-slate-300 capitalize">
              {agent.function}
            </span>
            <span className="badge bg-navy-700 text-slate-300 capitalize">
              {agent.maturity}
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
                <h2 className="text-lg font-semibold text-navy">Business Pains</h2>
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
                <h2 className="text-lg font-semibold text-navy">
                  Process: Data → Agent → Action
                </h2>
                <div className="mt-4 space-y-4 rounded border border-slate-200 bg-slate-50 p-6 text-sm">
                  <div>
                    <span className="font-semibold text-navy">Data: </span>
                    <span className="text-slate-600">{agent.dataSources}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-navy">Agent: </span>
                    <span className="text-slate-600">
                      {agent.technologies.join(", ")}
                    </span>
                  </div>
                  <div>
                    <span className="font-semibold text-navy">Action: </span>
                    <span className="text-slate-600">{agent.actions}</span>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-navy">
                  Agent Logic Flow
                </h2>
                <pre className="mt-4 overflow-x-auto rounded border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
{`Input → Data Validation → Feature Extraction
  → ${agent.technologies[0]} Processing
  → Decision / Recommendation
  → [Confidence ≥ threshold] → Automated Action
  → [Confidence < threshold] → Human Review
  → Audit Log → Downstream System`}
                </pre>
              </div>
            </div>

            <div className="space-y-6">
              <div className="card">
                <h3 className="text-sm font-semibold text-navy">
                  Business Impact
                </h3>
                <div className="mt-4 space-y-3">
                  {agent.quantityMetrics.map((m) => (
                    <div key={m.label} className="flex justify-between text-sm">
                      <span className="text-slate-600">{m.label}</span>
                      <span className="font-medium text-steel">{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3 className="text-sm font-semibold text-navy">
                  Quality Improvements
                </h3>
                <ul className="mt-3 space-y-2">
                  {agent.qualityImpact.map((q) => (
                    <li key={q} className="text-sm text-slate-600">
                      • {q}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card">
                <h3 className="text-sm font-semibold text-navy">References</h3>
                <p className="mt-2 text-sm text-slate-600">
                  {agent.examples.join(", ")}
                </p>
              </div>

              <div className="card">
                <h3 className="text-sm font-semibold text-navy">
                  Automation Level
                </h3>
                <p className="mt-2 text-sm capitalize text-slate-600">
                  {agent.maturity}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABlock
        title={`Interested in deploying a ${agent.name}?`}
        subtitle="We start with a 2-week discovery sprint to validate feasibility and estimate ROI for your specific environment."
      />
    </>
  );
}
