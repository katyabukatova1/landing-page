"use client";

import { useState } from "react";
import Link from "next/link";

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

function getReadinessLabel(avg: number) {
  if (avg < 2.5) return "Ready to explore";
  if (avg < 3.5) return "Ready for a pilot";
  return "Ready to move fast";
}

export function AIReadinessAssessment() {
  const [scores, setScores] = useState<Record<string, number>>({});

  const answered = Object.keys(scores).length;
  const total = dimensions.length;
  const avgScore =
    answered > 0
      ? Object.values(scores).reduce((a, b) => a + b, 0) / answered
      : 0;
  const readiness = getReadinessLabel(avgScore);
  const progress = Math.round((answered / total) * 100);

  return (
    <section className="section-padding bg-white" id="assessment">
      <div className="container-content max-w-4xl">
        <div className="text-center">
          <h2 className="section-title">Where to start with AI agents</h2>
          <p className="mt-2 text-sm text-slate-600">
            A short self-check to identify your best starting point. There are no wrong
            answers — most enterprise clients begin with one or two gaps we help close
            during discovery.
          </p>
          <div className="mx-auto mt-4 h-1.5 max-w-md overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full bg-steel transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-slate-500">
            {answered} of {total} questions answered
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {dimensions.map((dim) => {
            const score = scores[dim.id];
            const feedback =
              score !== undefined
                ? score >= 3
                  ? dim.highMsg
                  : dim.lowMsg
                : null;

            return (
              <div key={dim.id} className="rounded border border-slate-200 p-4">
                <h3 className="text-sm font-semibold text-navy">{dim.label}</h3>
                <p className="mt-1 text-xs text-slate-500">{dim.question}</p>
                <div className="mt-3 flex gap-2">
                  {[
                    { label: "Not yet", score: 1 },
                    { label: "Partially", score: 2 },
                    { label: "Yes", score: 3 },
                  ].map((opt) => (
                    <button
                      key={opt.score}
                      type="button"
                      onClick={() =>
                        setScores((prev) => ({ ...prev, [dim.id]: opt.score }))
                      }
                      className={`flex-1 rounded border px-2 py-2 text-xs transition-colors ${
                        scores[dim.id] === opt.score
                          ? "border-steel bg-steel-50 text-steel-700"
                          : "border-slate-200 text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                {feedback && (
                  <p className="mt-3 text-xs leading-relaxed text-steel-700">
                    {feedback}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {answered === total && (
          <div className="mt-8 rounded border border-steel-200 bg-steel-50 p-6 text-center">
            <p className="text-xs text-slate-500">Recommended next step</p>
            <p className="mt-1 text-2xl font-semibold text-navy">{readiness}</p>
            <p className="mt-2 text-sm text-slate-600">
              Regardless of where you score today, a structured discovery phase
              defines the fastest path to a working pilot. Most engagements start
              with a single workflow and expand from validated results.
            </p>
            <Link href="/contact?type=consultation" className="btn-primary mt-4">
              Schedule a Consultation
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
