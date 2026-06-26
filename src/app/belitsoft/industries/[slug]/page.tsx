import Link from "next/link";
import { notFound } from "next/navigation";
import { industries, getIndustryBySlug } from "@/content/industries";
import { agents } from "@/content/agents";
import { useCases } from "@/content/use-cases";
import { bs } from "@/lib/belitsoft-paths";
import { BsAgentCard, BsCTA, BsPageHero, BsUseCaseCard } from "@/components/belitsoft/Cards";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export default function BelitsoftIndustryPage({ params }: { params: { slug: string } }) {
  const industry = getIndustryBySlug(params.slug);
  if (!industry) notFound();

  const industryAgents = agents.filter((a) => industry.agentIds.includes(a.id));
  const industryUseCases = useCases.filter((u) => u.industry === industry.slug);

  return (
    <>
      <BsPageHero
        breadcrumb={{ label: "Use Cases", href: "/use-cases" }}
        title={industry.headline}
        description={industry.description}
      />

      <section className="bs-section bg-white">
        <div className="bs-container">
          <h2 className="text-xl font-bold text-belitsoft-dark">Industry challenges</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {industry.challenges.map((c) => (
              <li key={c} className="flex gap-2 text-sm text-belitsoft-gray-600">
                <span className="font-bold text-belitsoft-green">→</span>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {industryUseCases.length > 0 && (
        <section className="bs-section bg-belitsoft-gray-50">
          <div className="bs-container">
            <h2 className="bs-title-sm">Business scenarios</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {industryUseCases.map((uc) => (
                <BsUseCaseCard key={uc.id} useCase={uc} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bs-section bg-white">
        <div className="bs-container">
          <h2 className="bs-title-sm">AI agents for {industry.name}</h2>
          {industryAgents.length > 0 ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {industryAgents.map((agent) => (
                <BsAgentCard key={agent.id} agent={agent} />
              ))}
            </div>
          ) : (
            <p className="mt-6 text-sm text-belitsoft-gray-600">
              Agent catalog for this industry is being expanded.{" "}
              <Link href={bs("/contact")} className="text-belitsoft-green underline">Contact us</Link> to discuss relevant use cases.
            </p>
          )}
        </div>
      </section>

      <BsCTA title={`Discuss AI agents for ${industry.name}`} />
    </>
  );
}
