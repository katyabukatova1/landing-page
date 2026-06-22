"use client";

import { useState } from "react";
import Link from "next/link";

const dimensions = [
  {
    id: "data",
    label: "Data Infrastructure",
    question: "Can your teams access, query, and trust the data needed for AI agent deployment?",
    options: [
      { label: "Data is siloed; no centralized access", score: 1 },
      { label: "Some data accessible via manual exports", score: 2 },
      { label: "Data warehouse exists but quality is inconsistent", score: 3 },
      { label: "Clean, accessible data with documented lineage", score: 4 },
      { label: "Real-time data pipelines with quality monitoring", score: 5 },
    ],
  },
  {
    id: "ml",
    label: "ML Engineering Capability",
    question: "Does your organization have the engineering capacity to build and operate ML systems?",
    options: [
      { label: "No ML engineering team", score: 1 },
      { label: "Data scientists but no ML engineers", score: 2 },
      { label: "Small ML team focused on analytics", score: 3 },
      { label: "ML engineering team with production experience", score: 4 },
      { label: "MLOps infrastructure with CI/CD for models", score: 5 },
    ],
  },
  {
    id: "governance",
    label: "AI Governance",
    question: "Are AI governance controls operational, not just documented?",
    options: [
      { label: "No AI governance framework", score: 1 },
      { label: "Policies exist but are not enforced", score: 2 },
      { label: "Basic review process for AI projects", score: 3 },
      { label: "Operational controls: monitoring, audit logs, rollback", score: 4 },
      { label: "Full governance with automated compliance checks", score: 5 },
    ],
  },
  {
    id: "usecase",
    label: "Use Case Clarity",
    question: "Can you articulate a specific workflow, measurable outcome, and failure cost for your top AI use case?",
    options: [
      { label: "Exploring AI opportunities broadly", score: 1 },
      { label: "Several ideas but no prioritization", score: 2 },
      { label: "Top use case identified but not validated", score: 3 },
      { label: "Validated use case with ROI estimate", score: 4 },
      { label: "Use case with baseline metrics and success criteria", score: 5 },
    ],
  },
  {
    id: "change",
    label: "Change Management",
    question: "How prepared is your organization to adopt AI agents in existing workflows?",
    options: [
      { label: "No change management plan", score: 1 },
      { label: "Awareness but no stakeholder buy-in", score: 2 },
      { label: "Executive sponsorship but limited team engagement", score: 3 },
      { label: "Co-design approach with end-user involvement", score: 4 },
      { label: "Proven adoption playbook from prior automation", score: 5 },
    ],
  },
  {
    id: "security",
    label: "Security & Compliance",
    question: "Can your security posture support AI agent deployment with sensitive data?",
    options: [
      { label: "No security review process for AI", score: 1 },
      { label: "Basic security policies but no AI-specific controls", score: 2 },
      { label: "Security review for AI projects but slow", score: 3 },
      { label: "AI security framework with data classification", score: 4 },
      { label: "Full compliance: HIPAA/SOC2/GDPR with AI audit trails", score: 5 },
    ],
  },
];

function getMaturityLevel(avg: number) {
  if (avg < 2) return { level: "Exploring", color: "text-red-600", desc: "Foundation building needed before agent deployment." };
  if (avg < 3) return { level: "Developing", color: "text-orange-600", desc: "Some capabilities exist. Start with a focused pilot." };
  if (avg < 4) return { level: "Advancing", color: "text-yellow-600", desc: "Good foundation. Ready for production agent pilots." };
  if (avg < 4.5) return { level: "Mature", color: "text-green-600", desc: "Strong readiness. Scale agents across workflows." };
  return { level: "Leading", color: "text-steel", desc: "Enterprise-ready. Focus on multi-agent orchestration." };
}

export function AIReadinessAssessment() {
  const [scores, setScores] = useState<Record<string, number>>({});

  const answered = Object.keys(scores).length;
  const total = dimensions.length;
  const avgScore =
    answered > 0
      ? Object.values(scores).reduce((a, b) => a + b, 0) / answered
      : 0;
  const maturity = getMaturityLevel(avgScore);

  return (
    <section className="section-padding bg-white" id="assessment">
      <div className="container-content">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="section-title">Evaluate your AI maturity</h2>
            <p className="mt-3 text-slate-600">
              Six dimensions that predict whether an AI agent project succeeds or stalls.
              Based on our assessment of 85 enterprise organizations.
            </p>
            <p className="mt-4 text-sm text-slate-500">
              {answered} of {total} dimensions assessed
            </p>
          </div>

          <div className="space-y-6">
            {dimensions.map((dim) => (
              <div key={dim.id} className="card">
                <h3 className="text-sm font-semibold text-navy">{dim.label}</h3>
                <p className="mt-1 text-xs text-slate-500">{dim.question}</p>
                <div className="mt-3 space-y-1">
                  {dim.options.map((opt) => (
                    <label
                      key={opt.score}
                      className={`flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 text-xs transition-colors ${
                        scores[dim.id] === opt.score
                          ? "bg-steel-50 text-steel-700"
                          : "text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <input
                        type="radio"
                        name={dim.id}
                        className="accent-steel"
                        checked={scores[dim.id] === opt.score}
                        onChange={() =>
                          setScores((prev) => ({ ...prev, [dim.id]: opt.score }))
                        }
                      />
                      {opt.label}
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {answered === total && (
          <div className="mt-10 rounded border border-steel-200 bg-steel-50 p-8 text-center">
            <p className="text-sm text-slate-500">Your AI maturity level</p>
            <p className={`mt-2 text-3xl font-semibold ${maturity.color}`}>
              {maturity.level}
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Score: {avgScore.toFixed(1)} / 5.0 — {maturity.desc}
            </p>
            <Link href="/contact?type=assessment" className="btn-primary mt-6">
              Get a Detailed Assessment Report
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
