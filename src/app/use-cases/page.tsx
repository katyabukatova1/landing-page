import type { Metadata } from "next";
import Link from "next/link";
import { agents } from "@/content/agents";
import { AgentCard } from "@/components/Sections";
import { CTABlock } from "@/components/Trust";

export const metadata: Metadata = {
  title: "AI Use Cases by Industry",
  description:
    "AI agent use cases across insurance, healthcare, finance, logistics, education, and e-commerce. Business problems, architectures, and measured outcomes.",
};

const industryGroups = [
  { key: "insurance", label: "Insurance" },
  { key: "healthcare", label: "Healthcare" },
  { key: "finance", label: "Financial Services" },
  { key: "logistics", label: "Logistics & Supply Chain" },
  { key: "education", label: "Education" },
  { key: "ecommerce", label: "E-Commerce & Retail" },
] as const;

export default function UseCasesPage() {
  return (
    <>
      <section className="bg-navy py-16">
        <div className="container-content">
          <h1 className="font-serif text-3xl font-semibold text-white md:text-4xl">
            AI Use Cases
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            AI agent implementations organized by industry and business function.
            Each use case includes the business problem, agent architecture,
            technology stack, and measured business impact.
          </p>
        </div>
      </section>

      {industryGroups.map((group) => {
        const groupAgents = agents.filter((a) => a.industry === group.key);
        if (groupAgents.length === 0) return null;

        return (
          <section key={group.key} className="section-padding border-b border-slate-100">
            <div className="container-content">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="section-title">{group.label}</h2>
                  <p className="mt-2 text-sm text-slate-500">
                    {groupAgents.length} agent use cases
                  </p>
                </div>
                <Link
                  href={`/industries/${group.key}`}
                  className="btn-outline text-sm"
                >
                  Industry Overview →
                </Link>
              </div>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {groupAgents.map((agent) => (
                  <AgentCard key={agent.id} agent={agent} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <CTABlock />
    </>
  );
}
