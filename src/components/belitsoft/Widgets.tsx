"use client";

import Link from "next/link";
import { useState } from "react";
import { bs } from "@/lib/belitsoft-paths";

const dimensions = [
  {
    id: "workflow",
    label: "Workflow clarity",
    question: "Do you have a specific process where manual steps create bottlenecks?",
    lowMsg: "Many clients start here. We help identify and prioritize the highest-impact workflow during discovery.",
    highMsg: "Strong starting point. A defined workflow lets us move quickly to a scoped pilot.",
  },
  {
    id: "data",
    label: "Data access",
    question: "Can your teams access the data this workflow depends on?",
    lowMsg: "Data gaps are common and solvable. We audit sources and design integration paths as part of the engagement.",
    highMsg: "Accessible data accelerates prototyping. We validate quality before building.",
  },
  {
    id: "systems",
    label: "System integration",
    question: "Are the systems this workflow touches reachable via API or export?",
    lowMsg: "Legacy integration is a core part of our work — ERP, EHR, WMS, and custom systems.",
    highMsg: "Existing integrations reduce implementation risk. We map connection points in week one.",
  },
  {
    id: "stakeholders",
    label: "Stakeholder alignment",
    question: "Is there a process owner willing to co-design the solution with your team?",
    lowMsg: "We facilitate stakeholder workshops to build alignment before development starts.",
    highMsg: "Engaged process owners are the strongest predictor of successful adoption.",
  },
  {
    id: "compliance",
    label: "Compliance context",
    question: "Are there regulatory or audit requirements for this workflow?",
    lowMsg: "Regulated environments are our standard context. Human review gates and audit trails are built in.",
    highMsg: "Clear compliance requirements help us design the right automation boundaries from day one.",
  },
];

export function BsReadinessWidget() {
  const [scores, setScores] = useState<Record<string, number>>({});

  const answered = Object.keys(scores).length;
  const total = dimensions.length;
  const avgScore =
    answered > 0
      ? Object.values(scores).reduce((a, b) => a + b, 0) / answered
      : 0;

  let readiness = "Ready to explore";
  if (avgScore >= 2.5 && avgScore < 3.5) readiness = "Ready for a pilot";
  if (avgScore >= 3.5) readiness = "Ready to move fast";

  return (
    <section className="bs-section bg-white" id="assessment">
      <div className="bs-container max-w-4xl">
        <div className="text-center">
          <h2 className="bs-title-sm">Where to start with AI agents</h2>
          <p className="mt-3 text-belitsoft-gray-600">
            A short self-check to identify your best starting point. There are no wrong
            answers — we help close gaps during discovery.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {dimensions.map((dim) => {
            const score = scores[dim.id];
            const feedback =
              score !== undefined ? (score >= 3 ? dim.highMsg : dim.lowMsg) : null;

            return (
              <div key={dim.id} className="bs-card !shadow-none border border-belitsoft-gray-200">
                <h3 className="font-bold text-belitsoft-dark">{dim.label}</h3>
                <p className="mt-1 text-xs text-belitsoft-gray-500">{dim.question}</p>
                <div className="mt-3 flex gap-2">
                  {[
                    { label: "Not yet", score: 1 },
                    { label: "Partially", score: 2 },
                    { label: "Yes", score: 3 },
                  ].map((opt) => (
                    <button
                      key={opt.score}
                      type="button"
                      onClick={() => setScores((prev) => ({ ...prev, [dim.id]: opt.score }))}
                      className={`flex-1 rounded-lg border px-2 py-2 text-xs font-medium transition-colors ${
                        scores[dim.id] === opt.score
                          ? "border-belitsoft-green bg-belitsoft-green-50 text-belitsoft-green-700"
                          : "border-belitsoft-gray-200 text-belitsoft-gray-600 hover:border-belitsoft-green"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                {feedback && (
                  <p className="mt-3 text-xs leading-relaxed text-belitsoft-green-700">
                    {feedback}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {answered === total && (
          <div className="mt-8 rounded-2xl border-2 border-belitsoft-green bg-belitsoft-green-50 p-8 text-center">
            <p className="text-sm text-belitsoft-gray-600">Recommended next step</p>
            <p className="mt-1 text-2xl font-bold text-belitsoft-dark">{readiness}</p>
            <p className="mt-2 text-sm text-belitsoft-gray-600">
              Most engagements start with a single workflow and expand from validated results.
            </p>
            <Link href={bs("/contact?type=consultation")} className="bs-btn-primary mt-4">
              Schedule a Consultation
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export function BsROIWidget() {
  const [teamSize, setTeamSize] = useState(20);
  const [processHours, setProcessHours] = useState(10);
  const [automationRate, setAutomationRate] = useState(15);

  const totalManualHours = teamSize * processHours * 48;
  const potentiallyAutomatable = totalManualHours * (automationRate / 100);
  const realisticSavings = potentiallyAutomatable * 0.5;
  const hoursPerWeek = Math.round(realisticSavings / 48);

  let impactLabel = "Modest";
  if (hoursPerWeek >= 80) impactLabel = "Significant";
  else if (hoursPerWeek >= 30) impactLabel = "Moderate";

  return (
    <section className="bs-section bg-belitsoft-gray-50" id="roi-calculator">
      <div className="bs-container">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="bs-title-sm">Estimate time reallocation potential</h2>
            <p className="mt-3 text-sm text-belitsoft-gray-600">
              Rough indicator — not a financial projection. Actual results depend on
              workflow design and implementation scope.
            </p>
            <div className="mt-8 space-y-6">
              {[
                { label: "People in workflow", value: teamSize, set: setTeamSize, min: 5, max: 100 },
                { label: "Hours/week on repetitive tasks", value: processHours, set: setProcessHours, min: 3, max: 25 },
                { label: "Tasks suitable for automation (%)", value: automationRate, set: setAutomationRate, min: 5, max: 30 },
              ].map((s) => (
                <div key={s.label}>
                  <label className="text-sm font-semibold text-belitsoft-dark">
                    {s.label}: {s.value}
                  </label>
                  <input
                    type="range"
                    min={s.min}
                    max={s.max}
                    value={s.value}
                    onChange={(e) => s.set(Number(e.target.value))}
                    className="mt-2 w-full accent-belitsoft-green"
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="bs-card border-2 border-belitsoft-green-100">
            <h3 className="text-lg font-bold text-belitsoft-dark">Indicative impact</h3>
            <div className="mt-6 space-y-4">
              <div className="flex justify-between border-b border-belitsoft-gray-200 pb-3">
                <span className="text-sm text-belitsoft-gray-600">Capacity potentially freed</span>
                <span className="text-2xl font-bold text-belitsoft-green">~{hoursPerWeek} hrs/week</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-belitsoft-gray-600">Impact level</span>
                <span className="font-bold text-belitsoft-dark">{impactLabel}</span>
              </div>
            </div>
            <Link href={bs("/contact?type=consultation")} className="bs-btn-primary mt-6 w-full text-center">
              Discuss Your Workflow
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
