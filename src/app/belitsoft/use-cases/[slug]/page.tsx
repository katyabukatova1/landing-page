import { notFound } from "next/navigation";
import { getUseCaseBySlug, useCases } from "@/content/use-cases";
import { agents } from "@/content/agents";
import { BsAgentCard, BsCTA, BsPageHero } from "@/components/belitsoft/Cards";

export function generateStaticParams() {
  return useCases.map((u) => ({ slug: u.slug }));
}

export default function BelitsoftUseCaseDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const useCase = getUseCaseBySlug(params.slug);
  if (!useCase) notFound();

  const relatedAgents = agents.filter((a) => useCase.relatedAgentIds.includes(a.id));

  return (
    <>
      <BsPageHero
        breadcrumb={{ label: "AI Use Cases", href: "/use-cases" }}
        title={useCase.title}
        description={useCase.businessProblem}
      />

      <section className="bs-section bg-white">
        <div className="bs-container">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-8">
              {[
                { title: "Scenario", text: useCase.scenario },
                { title: "Current process", text: useCase.currentProcess },
                { title: "Desired outcome", text: useCase.desiredOutcome },
              ].map((block) => (
                <div key={block.title}>
                  <h2 className="text-xl font-bold text-belitsoft-dark">{block.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-belitsoft-gray-600">{block.text}</p>
                </div>
              ))}
            </div>
            <div className="bs-card border-l-4 border-l-belitsoft-green">
              <h3 className="font-bold text-belitsoft-dark">Affected functions</h3>
              <ul className="mt-3 space-y-2">
                {useCase.affectedFunctions.map((fn) => (
                  <li key={fn} className="text-sm text-belitsoft-gray-600">• {fn}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {relatedAgents.length > 0 && (
        <section className="bs-section bg-belitsoft-gray-50">
          <div className="bs-container">
            <h2 className="bs-title-sm">Related AI agents</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedAgents.map((agent) => (
                <BsAgentCard key={agent.id} agent={agent} />
              ))}
            </div>
          </div>
        </section>
      )}

      <BsCTA title="Discuss this use case for your organization" />
    </>
  );
}
