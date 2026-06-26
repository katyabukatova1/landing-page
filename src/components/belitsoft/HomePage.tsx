import Link from "next/link";
import { getFeaturedAgents, agents } from "@/content/agents";
import { useCases } from "@/content/use-cases";
import { industries } from "@/content/industries";
import { bs } from "@/lib/belitsoft-paths";
import {
  BsAgentCard,
  BsCTA,
  BsFeaturedAgentCard,
  BsNumberedCard,
  BsUseCaseCard,
} from "./Cards";
import { BsReadinessWidget, BsROIWidget } from "./Widgets";

const categories = [
  { title: "Document Intelligence", desc: "Extract and validate data from claims forms, medical records, contracts, and invoices." },
  { title: "Conversational & Support", desc: "Policy-grounded assistants for customer service and internal operations." },
  { title: "Decision Scoring & Risk", desc: "Risk assessment, fraud detection, credit scoring, and pricing optimization." },
  { title: "Forecasting & Optimization", desc: "Demand sensing, replenishment planning, and route optimization." },
  { title: "Computer Vision", desc: "Shelf monitoring, damage assessment, and visual inspection pipelines." },
  { title: "Orchestration & Integration", desc: "Multi-agent coordination across ERP, WMS, TMS, EHR, and CRM." },
  { title: "Compliance & Risk", desc: "AML monitoring, supplier risk, and regulatory audit support." },
  { title: "Knowledge Retrieval & RAG", desc: "Grounded answers from policy documents and enterprise knowledge bases." },
  { title: "Speech & Voice Intelligence", desc: "Transcription, intent detection, and voice-driven workflow triggers." },
  { title: "Personalization", desc: "Customer segmentation, product affinity, and offer selection." },
  { title: "Workflow Automation", desc: "Task routing, approval chains, and downstream system actions." },
  { title: "Predictive Analytics", desc: "Retention, demand, and equipment failure forecasting." },
];

const methodologySteps = [
  { num: "01", title: "Discovery", desc: "Map current workflows and identify pain points." },
  { num: "02", title: "Process Analysis", desc: "Decompose workflows into steps and decision points." },
  { num: "03", title: "AI Assessment", desc: "Evaluate automation suitability and success criteria." },
  { num: "04", title: "Data Evaluation", desc: "Audit data quality, access, and compliance." },
  { num: "05", title: "Prototype", desc: "Build and validate against representative data." },
  { num: "06", title: "Pilot", desc: "Deploy to controlled user group." },
  { num: "07", title: "Validation", desc: "Measure against predefined success criteria." },
  { num: "08", title: "Scaling", desc: "Expand to additional segments and teams." },
  { num: "09", title: "Optimization", desc: "Monitor, retrain, and iterate continuously." },
];

export function BelitsoftHomePage() {
  const featuredAgents = getFeaturedAgents().slice(0, 6);
  const exampleScenarios = useCases.slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-white">
        <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-belitsoft-green-50 to-transparent" />
        <div className="bs-container relative py-16 md:py-24">
          <p className="text-sm font-semibold uppercase tracking-widest text-belitsoft-green">
            Enterprise AI Engineering since 2022
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-belitsoft-dark md:text-5xl lg:text-[3.25rem]">
            AI agents for enterprise workflow automation
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-belitsoft-gray-600">
            Belitsoft builds production AI systems for document processing, decision support,
            supply chain optimization, and customer operations — deployed in your environment
            with your data and compliance requirements.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link href={bs("/contact?type=demo")} className="bs-btn-primary">
              Book a Demo →
            </Link>
            <Link href={bs("/contact?type=consultation")} className="bs-btn-link-green">
              Contact our team →
            </Link>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-3">
            {[
              { num: "1", title: "Start with a focused pilot", desc: "Validate one workflow on real data before scaling." },
              { num: "2", title: "Your teams stay in control", desc: "Human review at defined decision points with audit trails." },
              { num: "3", title: "Integrates with what you run", desc: "ERP, CRM, EHR, WMS — your cloud or on-premise." },
            ].map((item) => (
              <BsNumberedCard key={item.num} number={item.num} title={item.title} description={item.desc} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-belitsoft-gray-200 bg-belitsoft-slate-50">
        <div className="bs-container grid grid-cols-2 gap-8 py-10 md:grid-cols-4">
          {[
            { value: "2004", label: "Software development since" },
            { value: "9+", label: "Industry verticals" },
            { value: String(agents.length), label: "AI agent architectures in library" },
            { value: "Pilot", label: "First — scale second approach" },
          ].map((stat) => (
            <div key={stat.label} className="text-center md:text-left">
              <p className="text-3xl font-bold text-belitsoft-green md:text-4xl">{stat.value}</p>
              <p className="mt-1 text-sm text-belitsoft-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bs-section bg-white">
        <div className="bs-container">
          <h2 className="bs-title text-center">AI agent categories</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-belitsoft-gray-600">
            Enterprise AI agents grouped by primary capability. Most implementations
            combine agents from multiple categories within a single workflow.
          </p>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat, i) => (
              <BsNumberedCard
                key={cat.title}
                number={String(i + 1)}
                title={cat.title}
                description={cat.desc}
              />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href={bs("/agents")} className="bs-btn-outline">
              Browse Agent Library →
            </Link>
          </div>
        </div>
      </section>

      <section className="bs-section bg-belitsoft-gray-50">
        <div className="bs-container">
          <h2 className="bs-title">Industry coverage</h2>
          <p className="mt-3 text-belitsoft-gray-600">
            Insurance, healthcare, financial services, distribution, retail, logistics,
            education, e-commerce, and manufacturing.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => (
              <Link key={ind.slug} href={bs(`/industries/${ind.slug}`)} className="bs-card bs-card-arc group block">
                <h3 className="font-bold text-belitsoft-dark group-hover:text-belitsoft-green transition-colors">
                  {ind.name}
                </h3>
                <p className="mt-2 text-sm text-belitsoft-gray-600 line-clamp-2">{ind.description}</p>
                <span className="mt-4 inline-block text-sm font-semibold uppercase tracking-wide text-belitsoft-green">
                  Read more →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bs-section bg-white">
        <div className="bs-container">
          <h2 className="bs-title">Featured AI agents</h2>
          <p className="mt-3 text-belitsoft-gray-600">
            Executable solutions with defined inputs, outputs, decision points, and human review stages.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredAgents.map((agent) => (
              <BsFeaturedAgentCard key={agent.id} agent={agent} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href={bs("/agents")} className="bs-btn-outline">
              View All Agents →
            </Link>
          </div>
        </div>
      </section>

      <section className="bs-section bg-belitsoft-gray-50">
        <div className="bs-container">
          <h2 className="bs-title">Example business scenarios</h2>
          <p className="mt-3 text-belitsoft-gray-600">
            Illustrative enterprise problems — not client case studies. Each links to related AI agents.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {exampleScenarios.map((uc) => (
              <BsUseCaseCard key={uc.id} useCase={uc} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href={bs("/use-cases")} className="bs-btn-outline">
              All Use Cases →
            </Link>
          </div>
        </div>
      </section>

      <section className="bs-section bg-white">
        <div className="bs-container">
          <h2 className="bs-title text-center">How we build AI systems</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-belitsoft-gray-600">
            Nine-phase methodology from discovery through continuous optimization.
          </p>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {methodologySteps.map((step) => (
              <div key={step.num} className="flex gap-4 border-b border-belitsoft-gray-200 pb-5">
                <span className="text-lg font-bold text-belitsoft-gray-400">{step.num}</span>
                <div>
                  <h3 className="font-bold text-belitsoft-dark">{step.title}</h3>
                  <p className="mt-1 text-sm text-belitsoft-gray-600">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href={bs("/methodology")} className="bs-btn-primary">
              Full Methodology Details →
            </Link>
          </div>
        </div>
      </section>

      <BsReadinessWidget />
      <BsROIWidget />
      <BsCTA />
    </>
  );
}
