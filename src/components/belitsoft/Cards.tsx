import Link from "next/link";
import type { Agent } from "@/lib/types";
import type { UseCase } from "@/lib/types";
import { categoryLabels, getAgentCategory } from "@/lib/agent-utils";
import { bs } from "@/lib/belitsoft-paths";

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
  assisted: "Assisted",
  "semi-autonomous": "Semi-autonomous",
  autonomous: "Autonomous",
};

export function BsUseCaseCard({ useCase }: { useCase: UseCase }) {
  return (
    <Link href={bs(`/use-cases/${useCase.slug}`)} className="bs-card bs-card-arc group block h-full">
      <span className="bs-badge-primary">{industryLabels[useCase.industry]}</span>
      <h3 className="mt-4 text-lg font-bold text-belitsoft-dark group-hover:text-belitsoft-green transition-colors">
        {useCase.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-belitsoft-gray-600 line-clamp-3">
        {useCase.businessProblem}
      </p>
      <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-belitsoft-green">
        Read more →
      </p>
    </Link>
  );
}

export function BsAgentCard({ agent }: { agent: Agent }) {
  const category = getAgentCategory(agent);
  return (
    <Link href={bs(`/agents/${agent.slug}`)} className="bs-card bs-card-arc group block h-full">
      <div className="flex flex-wrap gap-2">
        <span className="bs-badge-primary">{industryLabels[agent.industry]}</span>
        <span className="bs-badge-gray">{categoryLabels[category]}</span>
      </div>
      <h3 className="mt-4 text-lg font-bold text-belitsoft-dark group-hover:text-belitsoft-green transition-colors">
        {agent.name}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-belitsoft-gray-600 line-clamp-3">
        {agent.description}
      </p>
      <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-belitsoft-green">
        View agent →
      </p>
    </Link>
  );
}

export function BsFeaturedAgentCard({ agent }: { agent: Agent }) {
  const category = getAgentCategory(agent);
  return (
    <Link href={bs(`/agents/${agent.slug}`)} className="bs-card bs-card-arc group block h-full">
      <div className="flex flex-wrap gap-2">
        <span className="bs-badge-primary">{industryLabels[agent.industry]}</span>
        <span className="bs-badge-gray">{maturityLabels[agent.maturity]}</span>
        <span className="bs-badge-gray">{categoryLabels[category]}</span>
      </div>
      <h3 className="mt-4 text-lg font-bold text-belitsoft-dark group-hover:text-belitsoft-green transition-colors">
        {agent.name}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-belitsoft-gray-600 line-clamp-3">
        {agent.description}
      </p>
      <div className="mt-3 flex flex-wrap gap-1">
        {agent.technologies.slice(0, 3).map((tech) => (
          <span key={tech} className="bs-badge-gray">{tech}</span>
        ))}
      </div>
    </Link>
  );
}

export function BsNumberedCard({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="bs-card bs-card-arc h-full">
      <span className="bs-card-num">{number}</span>
      <h3 className="mt-4 font-bold text-belitsoft-dark">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-belitsoft-gray-600">{description}</p>
    </div>
  );
}

export function BsCTA({
  title = "Ready to scope your first AI agent?",
  subtitle = "We start with a discovery phase — mapping your workflows, assessing data readiness, and identifying feasible automation targets.",
  buttonLabel = "Consult experts",
}: {
  title?: string;
  subtitle?: string;
  buttonLabel?: string;
}) {
  return (
    <section className="bs-section">
      <div className="bs-container">
        <div className="bs-cta-banner">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-2xl font-bold text-white md:text-3xl">{title}</h2>
            <p className="mt-4 text-white/90">{subtitle}</p>
            <Link
              href={bs("/contact?type=consultation")}
              className="bs-btn-primary mt-8 !bg-belitsoft-red hover:!bg-belitsoft-red-600"
            >
              {buttonLabel} →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BsPageHero({
  title,
  description,
  breadcrumb,
}: {
  title: string;
  description: string;
  breadcrumb?: { label: string; href: string };
}) {
  return (
    <section className="border-b border-belitsoft-gray-200 bg-belitsoft-gray-50">
      <div className="bs-container py-12 md:py-16">
        {breadcrumb && (
          <Link href={bs(breadcrumb.href)} className="bs-link-plain text-sm !font-medium">
            ← {breadcrumb.label}
          </Link>
        )}
        <h1 className={`bs-title ${breadcrumb ? "mt-4" : ""}`}>{title}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-belitsoft-gray-600">
          {description}
        </p>
      </div>
    </section>
  );
}
