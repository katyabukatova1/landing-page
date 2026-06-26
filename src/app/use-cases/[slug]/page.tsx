import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useCases, getUseCaseBySlug } from "@/content/use-cases";
import { agents } from "@/content/agents";
import { AgentCard } from "@/components/Sections";
import { CTABlock } from "@/components/Trust";

export function generateStaticParams() {
  return useCases.map((u) => ({ slug: u.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const useCase = getUseCaseBySlug(params.slug);
  if (!useCase) return { title: "Use Case Not Found" };
  return {
    title: useCase.title,
    description: useCase.businessProblem,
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

export default function UseCaseDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const useCase = getUseCaseBySlug(params.slug);
  if (!useCase) notFound();

  const relatedAgents = agents.filter((a) =>
    useCase.relatedAgentIds.includes(a.id)
  );

  return (
    <>
      <section className="bg-navy py-16">
        <div className="container-content">
          <Link
            href="/use-cases"
            className="text-sm text-slate-400 hover:text-white"
          >
            ← AI Use Cases
          </Link>
          <span className="mt-4 inline-block badge bg-navy-700 text-slate-300">
            {industryLabels[useCase.industry]}
          </span>
          <h1 className="mt-4 font-serif text-3xl font-semibold text-white md:text-4xl">
            {useCase.title}
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-300">
            {useCase.businessProblem}
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-content">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-lg font-semibold text-navy">Scenario</h2>
                <p className="mt-3 text-sm text-slate-600">{useCase.scenario}</p>
              </div>
              <div>
                <h2 className="text-lg font-semibold text-navy">Current process</h2>
                <p className="mt-3 text-sm text-slate-600">{useCase.currentProcess}</p>
              </div>
              <div>
                <h2 className="text-lg font-semibold text-navy">Desired outcome</h2>
                <p className="mt-3 text-sm text-slate-600">{useCase.desiredOutcome}</p>
              </div>
            </div>
            <div>
              <div className="card">
                <h3 className="text-sm font-semibold text-navy">Affected functions</h3>
                <ul className="mt-3 space-y-2">
                  {useCase.affectedFunctions.map((fn) => (
                    <li key={fn} className="text-sm text-slate-600">
                      • {fn}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {relatedAgents.length > 0 && (
        <section className="section-padding bg-slate-50">
          <div className="container-content">
            <h2 className="section-title">Related AI agents</h2>
            <p className="section-subtitle">
              Executable solutions that implement workflows for this business scenario.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedAgents.map((agent) => (
                <AgentCard key={agent.id} agent={agent} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABlock
        title="Discuss this use case for your organization"
        subtitle="We assess workflow feasibility, data readiness, and integration requirements during a structured discovery phase."
      />
    </>
  );
}
