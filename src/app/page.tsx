import Link from "next/link";
import { getFeaturedAgents } from "@/content/agents";
import { useCases } from "@/content/use-cases";
import { industries } from "@/content/industries";
import { CTABlock } from "@/components/Trust";
import {
  FeaturedAgentCard,
  UseCaseCard,
  ComparisonSection,
  MethodologySteps,
  AgentCategoriesOverview,
} from "@/components/Sections";
import { AIReadinessAssessment } from "@/components/AIReadinessAssessment";
import { ROICalculator } from "@/components/ROICalculator";

export default function HomePage() {
  const featuredAgents = getFeaturedAgents().slice(0, 6);
  const exampleScenarios = useCases.slice(0, 3);

  return (
    <>
      <section className="bg-navy py-20 md:py-28">
        <div className="container-content">
          <div className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-wider text-steel-100">
              Enterprise AI Engineering since 2022
            </p>
            <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight text-white md:text-5xl">
              AI agents for enterprise workflow automation
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-300">
              Belitsoft builds production AI systems for document processing,
              decision support, supply chain optimization, and customer operations.
              Agents run in your environment — with your data, compliance requirements,
              and teams in the loop at defined decision points.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/contact?type=demo" className="btn-primary">
                Book a Demo
              </Link>
              <Link
                href="/contact?type=consultation"
                className="inline-flex items-center justify-center rounded border border-slate-500 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-white"
              >
                Talk to a Consultant
              </Link>
            </div>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Start with a focused pilot",
                desc: "Validate one workflow on real data before scaling. No platform lock-in, no big-bang rollout.",
              },
              {
                title: "Your teams stay in control",
                desc: "Human review at defined decision points. Audit trails for every automated action and override.",
              },
              {
                title: "Integrates with what you run",
                desc: "Agents connect to ERP, CRM, EHR, WMS, and TMS through APIs — deployed in your cloud or on-premise.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded border border-slate-600/60 bg-navy-700/30 p-5"
              >
                <h2 className="text-sm font-semibold text-white">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AgentCategoriesOverview />

      <section className="section-padding bg-slate-50">
        <div className="container-content">
          <h2 className="section-title">Industry coverage</h2>
          <p className="mt-3 text-slate-600">
            Explicit industry focus areas across insurance, healthcare, financial services,
            distribution, retail, logistics, education, e-commerce, and manufacturing.
            Additional verticals will be added as domain content is finalized.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="card group"
              >
                <h3 className="text-base font-semibold text-navy group-hover:text-steel transition-colors">
                  {ind.name}
                </h3>
                <p className="mt-2 text-sm text-slate-600 line-clamp-2">
                  {ind.description}
                </p>
                <p className="mt-3 text-xs font-medium text-steel">
                  View industry details →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-content">
          <h2 className="section-title">Featured AI agents</h2>
          <p className="mt-3 text-slate-600">
            Executable solutions that implement enterprise workflows. Each agent
            defines inputs, outputs, decision points, and human review stages.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredAgents.map((agent) => (
              <FeaturedAgentCard key={agent.id} agent={agent} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/agents" className="btn-outline">
              View All Agents
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-50">
        <div className="container-content">
          <h2 className="section-title">Example business scenarios</h2>
          <p className="mt-3 text-slate-600">
            Common enterprise problems we address. These are illustrative scenarios —
            not client case studies. Each scenario links to related AI agent solutions.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {exampleScenarios.map((uc) => (
              <UseCaseCard key={uc.id} useCase={uc} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/use-cases" className="btn-outline">
              All Use Cases
            </Link>
          </div>
        </div>
      </section>

      <MethodologySteps />
      <ComparisonSection />
      <AIReadinessAssessment />
      <ROICalculator />
      <CTABlock />
    </>
  );
}
