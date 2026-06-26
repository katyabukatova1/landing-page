"use client";

import { useState } from "react";
import Link from "next/link";

const workflows = [
  {
    id: "replenishment",
    title: "Autonomous replenishment",
    industry: "Distribution",
    description:
      "Planner queries stock status and approves exception orders. Agent monitors inventory continuously and generates POs within defined thresholds.",
    steps: [
      {
        stage: "Trigger",
        detail: "Stock level for SKU #4821 at Warehouse B drops below reorder point",
      },
      {
        stage: "Agent action",
        detail: "Calculates optimal order quantity based on lead time, sales velocity, and promotion calendar",
      },
      {
        stage: "Decision point",
        detail: "Order value $12,400 — below $25K auto-approval threshold",
      },
      {
        stage: "System integration",
        detail: "PO submitted to ERP. Confirmation sent to WMS for inbound planning",
      },
      {
        stage: "Human review",
        detail: "Planner receives notification. Can query agent via chat: 'Why did we order 800 units of SKU 4821?'",
      },
    ],
  },
  {
    id: "claims",
    title: "Insurance claims triage",
    industry: "Insurance",
    description:
      "FNOL submission processed through document extraction, coverage verification, and complexity scoring. Simple claims route for straight-through processing.",
    steps: [
      {
        stage: "Input",
        detail: "Claim form, damage photos, policy number, repair estimate ($2,800)",
      },
      {
        stage: "Agent action",
        detail: "Extracts claim data, verifies coverage against policy terms, assesses damage from photos",
      },
      {
        stage: "Decision point",
        detail: "Complexity score: low. Estimate under fast-track threshold. No prior claims on policy.",
      },
      {
        stage: "Routing",
        detail: "Recommended: straight-through processing. Adjuster workbench pre-populated if exception flagged.",
      },
      {
        stage: "Human review",
        detail: "Adjuster reviews only if confidence below threshold or damage assessment exceeds limit",
      },
    ],
  },
  {
    id: "shelf",
    title: "Retail shelf restocking",
    industry: "Retail",
    description:
      "Computer vision detects shelf gap. Restocking task assigned to store staff. Demand signal feeds distribution replenishment.",
    steps: [
      {
        stage: "Detection",
        detail: "CV model identifies empty shelf position in Aisle 7, Category: Beverages",
      },
      {
        stage: "Agent action",
        detail: "Cross-references backroom inventory. Confirms 24 units available in storage",
      },
      {
        stage: "Task assignment",
        detail: "Restock task pushed to nearest available staff member via mobile app",
      },
      {
        stage: "System integration",
        detail: "POS sales data and shelf status feed distribution replenishment agent",
      },
      {
        stage: "Human review",
        detail: "Staff confirms restock completion. Planogram exception flagged if layout mismatch detected",
      },
    ],
  },
];

export function AgentDemoSandbox() {
  const [active, setActive] = useState(workflows[0].id);
  const workflow = workflows.find((w) => w.id === active)!;

  return (
    <section className="section-padding" id="demo">
      <div className="container-content">
        <h2 className="section-title">Enterprise workflow examples</h2>
        <p className="section-subtitle">
          Illustrative process flows showing how AI agents operate within enterprise
          systems — with defined decision points, integrations, and human review stages.
          Not connected to live systems.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {workflows.map((w) => (
            <button
              key={w.id}
              type="button"
              onClick={() => setActive(w.id)}
              className={`rounded border px-4 py-2 text-sm transition-colors ${
                active === w.id
                  ? "border-steel bg-steel-50 text-steel-700"
                  : "border-slate-200 text-slate-600 hover:border-slate-300"
              }`}
            >
              {w.title}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <div className="card">
              <span className="badge-steel">{workflow.industry}</span>
              <h3 className="mt-3 text-base font-semibold text-navy">
                {workflow.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600">{workflow.description}</p>
              <Link href="/agents" className="mt-4 inline-block text-sm text-steel underline">
                View related agents →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="space-y-3">
              {workflow.steps.map((step, i) => (
                <div key={i} className="flex gap-4 rounded border border-slate-200 bg-white p-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-medium text-white">
                    {i + 1}
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-steel">
                      {step.stage}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
