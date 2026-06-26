import Link from "next/link";

const steps = [
  {
    num: "01",
    title: "Discovery",
    desc: "Map how work happens today. Interview process owners, document current-state workflows, and identify pain points with quantifiable operational impact.",
  },
  {
    num: "02",
    title: "Business Process Analysis",
    desc: "Decompose workflows into discrete steps. Identify decision points, handoffs, exception paths, and where manual effort concentrates.",
  },
  {
    num: "03",
    title: "AI Opportunity Assessment",
    desc: "Evaluate which process steps are suitable for AI automation versus those requiring human judgment. Define success criteria per use case.",
  },
  {
    num: "04",
    title: "Data Evaluation",
    desc: "Audit data sources for quality, accessibility, lineage, and compliance. Identify gaps that must be resolved before agent development.",
  },
  {
    num: "05",
    title: "Prototype Development",
    desc: "Build a working prototype against a representative data sample. Validate core agent logic before committing to full implementation.",
  },
  {
    num: "06",
    title: "Pilot Implementation",
    desc: "Deploy to a controlled user group within a single workflow segment. Monitor performance against baseline metrics.",
  },
  {
    num: "07",
    title: "Validation",
    desc: "Measure agent performance against predefined success criteria. Compare outputs to human baseline on accuracy, consistency, and throughput.",
  },
  {
    num: "08",
    title: "Scaling",
    desc: "Expand agent coverage to additional workflow segments, user groups, or business units based on validated pilot results.",
  },
  {
    num: "09",
    title: "Continuous Optimization",
    desc: "Monitor model performance, detect drift, incorporate user feedback, and iterate on agent behavior as business conditions change.",
  },
];

export function MethodologySteps() {
  return (
    <section className="section-padding bg-slate-50">
      <div className="container-content">
        <h2 className="section-title">How we build AI systems</h2>
        <p className="mt-3 text-slate-600">
          Nine-phase methodology from discovery through continuous optimization.
          Phases are adjusted for complexity — not skipped for speed.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => (
            <div key={step.num} className="card">
              <span className="text-xl font-bold text-steel-100">{step.num}</span>
              <h3 className="mt-1 text-base font-semibold text-navy">{step.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{step.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/methodology" className="btn-outline">
            Full Methodology Details
          </Link>
        </div>
      </div>
    </section>
  );
}
