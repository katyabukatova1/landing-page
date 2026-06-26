import { useCases } from "@/content/use-cases";
import { BsPageHero, BsUseCaseCard, BsCTA } from "@/components/belitsoft/Cards";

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

export default function BelitsoftUseCasesPage() {
  return (
    <>
      <BsPageHero
        title="AI Use Cases"
        description="Business problems and operational scenarios where AI agents deliver value. Each entry describes the workflow challenge, affected teams, current process, and target outcome — organized by industry."
      />

      {industryGroups.map((group) => {
        const groupCases = useCases.filter((u) => u.industry === group.key);
        if (groupCases.length === 0) return null;

        return (
          <section key={group.key} className="bs-section border-b border-belitsoft-gray-200 even:bg-belitsoft-gray-50">
            <div className="bs-container">
              <h2 className="bs-title-sm">{group.label}</h2>
              <p className="mt-2 text-sm text-belitsoft-gray-500">
                {groupCases.length} business scenario{groupCases.length > 1 ? "s" : ""}
              </p>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {groupCases.map((uc) => (
                  <BsUseCaseCard key={uc.id} useCase={uc} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <BsCTA />
    </>
  );
}
