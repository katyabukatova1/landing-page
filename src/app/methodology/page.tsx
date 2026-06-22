import type { Metadata } from "next";
import Link from "next/link";
import { CTABlock } from "@/components/Trust";

export const metadata: Metadata = {
  title: "AI Agent Development Methodology",
  description:
    "End-to-end methodology for building production AI agents: Discovery, Design, Build, Scale. Evaluation infrastructure, human-in-the-loop, and MLOps.",
};

const phases = [
  {
    title: "Discovery",
    duration: "2 weeks",
    activities: [
      "Process mapping with domain experts and operations teams",
      "Data source audit: availability, quality, access controls",
      "Failure cost quantification for manual process errors",
      "Use case prioritization with ROI estimates",
      "Technical feasibility assessment",
    ],
    deliverable: "Prioritized use case backlog with ROI model and feasibility report",
  },
  {
    title: "Design",
    duration: "2–3 weeks",
    activities: [
      "Agent architecture selection (single vs. multi-agent)",
      "Model selection and evaluation criteria definition",
      "Confidence threshold mapping per decision type",
      "Human-in-the-loop gate design",
      "Integration architecture with existing systems",
      "Security and compliance review",
    ],
    deliverable: "Technical design document with architecture diagrams and evaluation plan",
  },
  {
    title: "Build",
    duration: "6–12 weeks",
    activities: [
      "Iterative development with weekly stakeholder demos",
      "Offline evaluation suite construction",
      "Integration with downstream systems (ERP, CRM, EHR, TMS)",
      "Workflow orchestration implementation",
      "Regression gate establishment before production",
      "Pilot user group onboarding",
    ],
    deliverable: "Agent passing evaluation regression gate, ready for phased rollout",
  },
  {
    title: "Scale",
    duration: "Ongoing",
    activities: [
      "Phased rollout by workflow segment or geography",
      "Production monitoring dashboards",
      "Model drift detection and automated alerting",
      "Weekly/monthly model retraining pipeline",
      "End-user feedback collection and incorporation",
      "Expansion to adjacent workflows",
    ],
    deliverable: "Production agent with operational runbook and expansion roadmap",
  },
];

export default function MethodologyPage() {
  return (
    <>
      <section className="bg-navy py-16">
        <div className="container-content">
          <h1 className="font-serif text-3xl font-semibold text-white md:text-4xl">
            How we build AI systems end-to-end
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            Four phases. Every engagement follows this sequence — adjusted for
            complexity, not skipped for speed. The most common failure mode we
            see: teams that skip Discovery and Design to start building faster.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-content space-y-12">
          {phases.map((phase, i) => (
            <div key={phase.title} className="grid gap-6 md:grid-cols-3">
              <div>
                <span className="text-3xl font-bold text-steel-100">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-2 text-xl font-semibold text-navy">
                  {phase.title}
                </h2>
                <p className="mt-1 text-sm text-steel">{phase.duration}</p>
              </div>
              <div className="md:col-span-2">
                <ul className="space-y-2">
                  {phase.activities.map((a) => (
                    <li key={a} className="text-sm text-slate-600 flex gap-2">
                      <span className="text-steel">→</span>
                      {a}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 rounded border border-steel-200 bg-steel-50 p-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-steel">
                    Deliverable
                  </p>
                  <p className="mt-1 text-sm text-navy">{phase.deliverable}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-padding bg-slate-50">
        <div className="container-content">
          <h2 className="section-title">Evaluation infrastructure</h2>
          <p className="section-subtitle">
            Every agent we deploy ships with an offline evaluation suite.
            No exceptions.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Curated test cases",
                desc: "Domain expert-validated inputs covering normal, edge, and adversarial cases.",
              },
              {
                title: "Accuracy metrics",
                desc: "Per-decision-type precision, recall, and F1 with operating point analysis.",
              },
              {
                title: "Regression gate",
                desc: "No model update reaches production without passing the full evaluation suite.",
              },
            ].map((item) => (
              <div key={item.title} className="card">
                <h3 className="text-base font-semibold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/architecture" className="btn-outline">
              Architecture Gallery
            </Link>
          </div>
        </div>
      </section>

      <CTABlock />
    </>
  );
}
