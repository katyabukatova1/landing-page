"use client";

import { useState } from "react";
import Link from "next/link";

export function ROICalculator() {
  const [teamSize, setTeamSize] = useState(20);
  const [processHours, setProcessHours] = useState(10);
  const [automationRate, setAutomationRate] = useState(15);

  const totalManualHours = teamSize * processHours * 48;
  const potentiallyAutomatable = totalManualHours * (automationRate / 100);
  const realisticSavings = potentiallyAutomatable * 0.5;
  const hoursPerWeek = Math.round(realisticSavings / 48);

  let impactLabel = "Modest";
  let impactDesc =
    "Typical for a first pilot on one workflow segment. Validates approach before broader rollout.";
  if (hoursPerWeek >= 80) {
    impactLabel = "Significant";
    impactDesc =
      "Indicates a high-volume, repetitive workflow — strong candidate for agent automation with human review on exceptions.";
  } else if (hoursPerWeek >= 30) {
    impactLabel = "Moderate";
    impactDesc =
      "Meaningful capacity freed for higher-value work. Exact impact depends on workflow complexity and data quality.";
  }

  return (
    <section className="section-padding bg-slate-50" id="roi-calculator">
      <div className="container-content">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="section-title">Estimate time reallocation potential</h2>
            <p className="mt-3 text-sm text-slate-600">
              Rough indicator of how much manual effort could be redirected from
              repetitive tasks. This is not a financial projection — actual results
              depend on workflow design, exception rates, and implementation scope.
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <label className="text-sm font-medium text-navy">
                  People involved in this workflow: {teamSize}
                </label>
                <input
                  type="range"
                  min={5}
                  max={100}
                  value={teamSize}
                  onChange={(e) => setTeamSize(Number(e.target.value))}
                  className="mt-1 w-full accent-steel"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-navy">
                  Hours/week on repetitive tasks: {processHours}h
                </label>
                <input
                  type="range"
                  min={3}
                  max={25}
                  value={processHours}
                  onChange={(e) => setProcessHours(Number(e.target.value))}
                  className="mt-1 w-full accent-steel"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-navy">
                  Share of tasks suitable for automation: {automationRate}%
                </label>
                <input
                  type="range"
                  min={5}
                  max={30}
                  value={automationRate}
                  onChange={(e) => setAutomationRate(Number(e.target.value))}
                  className="mt-1 w-full accent-steel"
                />
                <p className="mt-1 text-xs text-slate-500">
                  Enterprise workflows typically retain human review at 50–70% of decision points.
                </p>
              </div>
            </div>
          </div>

          <div className="card bg-white">
            <h3 className="text-base font-semibold text-navy">Indicative impact</h3>
            <p className="mt-1 text-xs text-slate-500">Illustrative estimate only</p>
            <div className="mt-5 space-y-4">
              <div className="flex justify-between border-b border-slate-100 pb-3">
                <span className="text-sm text-slate-600">Capacity potentially freed</span>
                <span className="text-lg font-semibold text-steel">
                  ~{hoursPerWeek} hrs/week
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-3">
                <span className="text-sm text-slate-600">Impact level</span>
                <span className="font-medium text-navy">{impactLabel}</span>
              </div>
              <p className="text-sm text-slate-600">{impactDesc}</p>
            </div>
            <p className="mt-5 text-xs leading-relaxed text-slate-500">
              Calculation applies a 50% realism factor to account for exception handling,
              human review stages, and partial automation. Does not include implementation
              timeline or cost. A scoped discovery phase produces workflow-specific estimates.
            </p>
            <Link
              href="/contact?type=consultation"
              className="btn-primary mt-5 w-full text-center"
            >
              Discuss Your Workflow
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
