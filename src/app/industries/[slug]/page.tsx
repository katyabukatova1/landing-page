import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { industries, getIndustryBySlug } from "@/content/industries";
import { agents } from "@/content/agents";
import { getCasesByIndustry } from "@/content/cases";
import { AgentCard } from "@/components/Sections";
import { CTABlock } from "@/components/Trust";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const industry = getIndustryBySlug(params.slug);
  if (!industry) return { title: "Industry Not Found" };
  return {
    title: industry.seoTitle,
    description: industry.seoDescription,
  };
}

export default function IndustryPage({
  params,
}: {
  params: { slug: string };
}) {
  const industry = getIndustryBySlug(params.slug);
  if (!industry) notFound();

  const industryAgents = agents.filter((a) =>
    industry.agentIds.includes(a.id)
  );
  const industryCases = getCasesByIndustry(industry.slug);

  return (
    <>
      <section className="bg-navy py-16">
        <div className="container-content">
          <Link href="/use-cases" className="text-sm text-slate-400 hover:text-white">
            ← AI Use Cases
          </Link>
          <h1 className="mt-4 font-serif text-3xl font-semibold text-white md:text-4xl">
            {industry.headline}
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-300">
            {industry.description}
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-content">
          <h2 className="text-lg font-semibold text-navy">
            Industry Challenges
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {industry.challenges.map((c) => (
              <li key={c} className="flex gap-2 text-sm text-slate-600">
                <span className="text-steel">—</span>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-padding bg-slate-50">
        <div className="container-content">
          <h2 className="section-title">AI Agents for {industry.name}</h2>
          {industryAgents.length > 0 ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {industryAgents.map((agent) => (
                <AgentCard key={agent.id} agent={agent} />
              ))}
            </div>
          ) : (
            <p className="mt-6 text-sm text-slate-600">
              Agent catalog for this industry is being expanded. Contact us to
              discuss relevant use cases.
            </p>
          )}
        </div>
      </section>

      {industryCases.length > 0 && (
        <section className="section-padding">
          <div className="container-content">
            <h2 className="section-title">Case Studies</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {industryCases.map((cs) => (
                <Link
                  key={cs.id}
                  href={`/cases/${cs.slug}`}
                  className="card group"
                >
                  <h3 className="text-base font-semibold text-navy group-hover:text-steel transition-colors">
                    {cs.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-2">
                    {cs.background}
                  </p>
                  {cs.results[0] && (
                    <p className="mt-3 text-sm font-medium text-steel">
                      {cs.results[0].metric}: {cs.results[0].value}
                    </p>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABlock
        title={`Discuss AI agents for ${industry.name}`}
        subtitle="We'll map your workflows, identify the highest-ROI automation targets, and deliver a feasibility assessment in 2 weeks."
      />
    </>
  );
}
