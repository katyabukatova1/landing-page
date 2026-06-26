import { BsPageHero, BsCTA } from "@/components/belitsoft/Cards";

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

export default function BelitsoftMethodologyPage() {
  return (
    <>
      <BsPageHero
        title="How we build AI systems end-to-end"
        description="Four phases from discovery through scale. Every engagement follows this sequence — adjusted for complexity, not skipped for speed."
      />

      <section className="bs-section bg-white">
        <div className="bs-container space-y-10">
          {phases.map((phase, i) => (
            <div key={phase.title} className="bs-card grid gap-6 md:grid-cols-3">
              <div>
                <span className="text-3xl font-bold text-belitsoft-green">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-2 text-xl font-bold text-belitsoft-dark">{phase.title}</h2>
                <p className="mt-1 text-sm font-semibold text-belitsoft-green">{phase.duration}</p>
              </div>
              <div className="md:col-span-2">
                <ul className="space-y-2">
                  {phase.activities.map((a) => (
                    <li key={a} className="flex gap-2 text-sm text-belitsoft-gray-600">
                      <span className="font-bold text-belitsoft-green">→</span>
                      {a}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 rounded-lg bg-belitsoft-green-50 p-3 text-sm text-belitsoft-gray-700">
                  <strong>Deliverable:</strong> {phase.deliverable}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <BsCTA />
    </>
  );
}
