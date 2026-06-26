import type { Metadata } from "next";
import { useCases } from "@/content/use-cases";
import { UseCaseCard } from "@/components/Sections";
import { CTABlock } from "@/components/Trust";

export const metadata: Metadata = {
  title: "AI Use Cases by Industry",
  description:
    "Enterprise business problems and operational scenarios organized by industry. Each use case describes the workflow pain, affected teams, and desired outcome.",
};

const industryGroups = [
  { key: "insurance", label: "Insurance" },
  { key: "healthcare", label: "Healthcare" },
  { key: "finance", label: "Financial Services" },
  { key: "distribution", label: "Distribution & FMCG" },
  { key: "retail", label: "Retail" },
  { key: "logistics", label: "Logistics & Supply Chain" },
  { key: "education", label: "Education" },
  { key: "ecommerce", label: "E-Commerce" },
  { key: "manufacturing", label: "Manufacturing" },
] as const;

export default function UseCasesPage() {
  return (
    <>
      <section className="bg-navy py-16">
        <div className="container-content">
          <h1 className="font-serif text-3xl font-semibold text-white md:text-4xl">
            AI Use Cases
          </h1>
          <p className="mt-4 max-w-3xl text-slate-300">
            Business problems and operational scenarios where AI agents deliver value.
            Each entry describes the workflow challenge, affected teams, current process,
            and target outcome — organized by industry. Related AI agent solutions are
            linked from each use case detail page.
          </p>
        </div>
      </section>

      {industryGroups.map((group) => {
        const groupCases = useCases.filter((u) => u.industry === group.key);
        if (groupCases.length === 0) return null;

        return (
          <section key={group.key} className="section-padding border-b border-slate-100">
            <div className="container-content">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="section-title">{group.label}</h2>
                  <p className="mt-2 text-sm text-slate-500">
                    {groupCases.length} business scenario{groupCases.length > 1 ? "s" : ""}
                  </p>
                </div>
                <a
                  href={`#${group.key}`}
                  className="hidden text-sm text-steel sm:inline"
                >
                  ↓
                </a>
              </div>
              <div id={group.key} className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {groupCases.map((uc) => (
                  <UseCaseCard key={uc.id} useCase={uc} />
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
