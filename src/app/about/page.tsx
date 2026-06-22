import type { Metadata } from "next";
import Link from "next/link";
import { CTABlock } from "@/components/Trust";

export const metadata: Metadata = {
  title: "About Meridian AI Engineering",
  description:
    "Enterprise AI engineering company since 2018. 120 engineers, 40+ production AI agents, 6 industries. Our methodology, team, and security approach.",
};

const team = [
  {
    name: "Elena Vasquez",
    role: "Principal AI Architect",
    focus: "Multi-agent orchestration, insurance & healthcare",
  },
  {
    name: "Marcus Chen",
    role: "ML Engineering Lead",
    focus: "RAG systems, real-time inference, MLOps",
  },
  {
    name: "Dr. Sarah Kim",
    role: "Healthcare AI Practice Lead",
    focus: "HIPAA-compliant clinical AI, EHR integration",
  },
  {
    name: "James Okonkwo",
    role: "VP Engineering",
    focus: "Enterprise integration, workflow engines, security",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy py-16">
        <div className="container-content">
          <h1 className="font-serif text-3xl font-semibold text-white md:text-4xl">
            About Meridian AI Engineering
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            We are an AI engineering company — not a consultancy that hands you
            a strategy deck, and not a product vendor selling a platform.
            We build production AI agents that run in your environment.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-content max-w-prose">
          <h2 className="text-lg font-semibold text-navy">What we do</h2>
          <p className="mt-3 prose-consulting">
            Founded in 2018, Meridian started as an ML engineering team helping
            financial services companies move models from Jupyter notebooks to
            production. As LLMs and agent architectures matured, we shifted focus
            to building task-specific AI agents — systems that ingest documents,
            reason over enterprise data, and trigger actions in downstream systems.
          </p>
          <p className="mt-4 prose-consulting">
            Today we have 120 engineers across New York, London, and Warsaw.
            We have deployed 40+ production AI agents across six industries.
            Our average client engagement lasts 18 months — not because projects
            take that long, but because successful pilots expand into additional
            workflows.
          </p>
        </div>
      </section>

      <section className="section-padding bg-slate-50">
        <div className="container-content">
          <h2 className="section-title">Leadership team</h2>
          <p className="section-subtitle">
            Senior practitioners who still write code and review architecture decisions.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div key={member.name} className="card">
                <div className="h-12 w-12 rounded-full bg-steel-100 flex items-center justify-center text-steel font-semibold">
                  {member.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <h3 className="mt-4 text-base font-semibold text-navy">
                  {member.name}
                </h3>
                <p className="text-sm text-steel">{member.role}</p>
                <p className="mt-2 text-sm text-slate-600">{member.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-content">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-lg font-semibold text-navy">
                Engineering approach
              </h2>
              <ul className="mt-4 space-y-3">
                {[
                  "Offline evaluation suites before any production traffic",
                  "Confidence thresholds defined per decision type, not globally",
                  "Workflow engines (Temporal) for stateful, failure-prone agent logic",
                  "Structured inter-agent interfaces — JSON schemas, not free-text",
                  "Weekly model retraining with regression gates",
                ].map((item) => (
                  <li key={item} className="text-sm text-slate-600 flex gap-2">
                    <span className="text-steel">→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-navy">
                Security & compliance
              </h2>
              <ul className="mt-4 space-y-3">
                {[
                  "ISO 27001 certified, SOC 2 Type II audited",
                  "GDPR-ready data processing with documented controls",
                  "HIPAA-compliant deployments for healthcare clients",
                  "On-premise and VPC deployment options",
                  "Full audit logging for AI decisions and human overrides",
                ].map((item) => (
                  <li key={item} className="text-sm text-slate-600 flex gap-2">
                    <span className="text-steel">→</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex gap-3">
                <span className="badge-steel">ISO 27001</span>
                <span className="badge-steel">SOC 2</span>
                <span className="badge-steel">GDPR Ready</span>
                <span className="badge-steel">HIPAA</span>
              </div>
            </div>
          </div>
          <div className="mt-10 text-center">
            <Link href="/methodology" className="btn-outline">
              Our Methodology
            </Link>
          </div>
        </div>
      </section>

      <CTABlock />
    </>
  );
}
