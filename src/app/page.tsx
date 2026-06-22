import Link from "next/link";
import { getFeaturedAgents } from "@/content/agents";
import { caseStudies } from "@/content/cases";
import { industries } from "@/content/industries";
import { TrustBar, MetricsBar, CTABlock, Testimonials } from "@/components/Trust";
import { AgentCard, ComparisonSection, MethodologySteps } from "@/components/Sections";
import { AIReadinessAssessment } from "@/components/AIReadinessAssessment";
import { ROICalculator } from "@/components/ROICalculator";
import { AgentDemoSandbox } from "@/components/AgentDemoSandbox";

export default function HomePage() {
  const featuredAgents = getFeaturedAgents().slice(0, 6);
  const featuredCases = caseStudies.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="bg-navy py-20 md:py-28">
        <div className="container-content">
          <div className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-wider text-steel-100">
              Enterprise AI Engineering since 2018
            </p>
            <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight text-white md:text-5xl">
              We build AI Agents for enterprise transformation
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-300">
              Production agents for claims processing, clinical documentation,
              fraud detection, supply chain optimization, and more. Not demos —
              systems that run in your environment with your data, your compliance
              requirements, and your teams in the loop.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/contact?type=demo" className="btn-primary">
                Book a Demo
              </Link>
              <Link
                href="/contact?type=consultation"
                className="inline-flex items-center justify-center rounded border border-slate-500 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-white"
              >
                Talk to an AI Consultant
              </Link>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { label: "AI Agents", value: "Agents, NLP, Automation" },
              { label: "Industries", value: "6 verticals" },
              { label: "Deployments", value: "40+ production" },
              { label: "Approach", value: "Discovery → Scale" },
            ].map((item) => (
              <div key={item.label} className="border-l border-slate-600 pl-4">
                <p className="text-xs uppercase tracking-wider text-slate-400">
                  {item.label}
                </p>
                <p className="mt-1 text-sm font-medium text-white">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TrustBar />

      {/* Key Capabilities */}
      <section className="section-padding">
        <div className="container-content">
          <h2 className="section-title">What we build</h2>
          <p className="section-subtitle">
            Four capability areas. Most enterprise engagements combine at least two.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "AI Agents",
                desc: "Task-specific agents with tool-use, RAG, and workflow orchestration. Human-in-the-loop by design.",
              },
              {
                title: "NLP & Document Intelligence",
                desc: "Extraction, classification, and summarization from unstructured documents at enterprise scale.",
              },
              {
                title: "Process Automation",
                desc: "Workflow engines connecting AI decisions to downstream systems — ERP, CRM, EHR, TMS.",
              },
              {
                title: "Decision Systems",
                desc: "Real-time scoring, risk models, and recommendation engines with sub-100ms inference.",
              },
            ].map((cap) => (
              <div key={cap.title} className="card">
                <h3 className="text-base font-semibold text-navy">{cap.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Coverage */}
      <section className="section-padding bg-slate-50">
        <div className="container-content">
          <h2 className="section-title">Industry coverage</h2>
          <p className="section-subtitle">
            Deep domain expertise — not generic AI applied to your logo.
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
                  {ind.agentIds.length} agents available →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Agents */}
      <section className="section-padding">
        <div className="container-content">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="section-title">Featured AI agents</h2>
              <p className="section-subtitle">
                From our library of 40+ production-ready agent architectures.
              </p>
            </div>
            <Link href="/agents" className="hidden btn-outline sm:inline-flex">
              View All Agents
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredAgents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </div>
      </section>

      <MetricsBar />

      {/* Featured Case Studies */}
      <section className="section-padding bg-slate-50">
        <div className="container-content">
          <h2 className="section-title">Case outcomes</h2>
          <p className="section-subtitle">
            Measured results from production deployments. Client names anonymized.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredCases.map((cs) => (
              <Link key={cs.id} href={`/cases/${cs.slug}`} className="card group">
                <span className="badge-steel capitalize">{cs.industry}</span>
                <h3 className="mt-3 text-base font-semibold text-navy group-hover:text-steel transition-colors">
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
          <div className="mt-8 text-center">
            <Link href="/cases" className="btn-outline">
              All Case Studies
            </Link>
          </div>
        </div>
      </section>

      <MethodologySteps />
      <ComparisonSection />
      <AgentDemoSandbox />
      <AIReadinessAssessment />
      <ROICalculator />
      <Testimonials />
      <CTABlock />
    </>
  );
}
