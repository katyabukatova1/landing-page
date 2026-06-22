"use client";

import { useState } from "react";
import Link from "next/link";

export function ROICalculator() {
  const [teamSize, setTeamSize] = useState(50);
  const [avgSalary, setAvgSalary] = useState(75000);
  const [automationRate, setAutomationRate] = useState(35);
  const [processHours, setProcessHours] = useState(30);

  const annualLaborCost = teamSize * avgSalary;
  const automatableHours = processHours * (automationRate / 100);
  const hoursPerYear = automatableHours * teamSize * 48;
  const annualSavings = (hoursPerYear / 2080) * avgSalary;
  const implementationCost = teamSize * 1200;
  const paybackMonths = Math.ceil((implementationCost / annualSavings) * 12);

  return (
    <section className="section-padding bg-slate-50" id="roi-calculator">
      <div className="container-content">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="section-title">Estimate automation savings</h2>
            <p className="mt-3 text-slate-600">
              Rough model for back-office workflow automation. Adjust inputs
              to match your team. For a precise analysis, request an assessment.
            </p>

            <div className="mt-8 space-y-6">
              <div>
                <label className="text-sm font-medium text-navy">
                  Team size: {teamSize}
                </label>
                <input
                  type="range"
                  min={10}
                  max={500}
                  value={teamSize}
                  onChange={(e) => setTeamSize(Number(e.target.value))}
                  className="mt-2 w-full accent-steel"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-navy">
                  Average fully-loaded salary: ${avgSalary.toLocaleString()}
                </label>
                <input
                  type="range"
                  min={40000}
                  max={150000}
                  step={5000}
                  value={avgSalary}
                  onChange={(e) => setAvgSalary(Number(e.target.value))}
                  className="mt-2 w-full accent-steel"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-navy">
                  Hours/week on automatable tasks: {processHours}h
                </label>
                <input
                  type="range"
                  min={5}
                  max={40}
                  value={processHours}
                  onChange={(e) => setProcessHours(Number(e.target.value))}
                  className="mt-2 w-full accent-steel"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-navy">
                  Expected automation rate: {automationRate}%
                </label>
                <input
                  type="range"
                  min={10}
                  max={80}
                  value={automationRate}
                  onChange={(e) => setAutomationRate(Number(e.target.value))}
                  className="mt-2 w-full accent-steel"
                />
              </div>
            </div>
          </div>

          <div className="card bg-white">
            <h3 className="text-lg font-semibold text-navy">Projected annual impact</h3>
            <div className="mt-6 space-y-4">
              <div className="flex justify-between border-b border-slate-100 pb-3">
                <span className="text-sm text-slate-600">Current annual labor cost</span>
                <span className="font-medium text-navy">
                  ${annualLaborCost.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-3">
                <span className="text-sm text-slate-600">Estimated annual savings</span>
                <span className="text-xl font-semibold text-steel">
                  ${Math.round(annualSavings).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-3">
                <span className="text-sm text-slate-600">Est. implementation cost</span>
                <span className="font-medium text-navy">
                  ${implementationCost.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600">Estimated payback period</span>
                <span className="font-medium text-navy">
                  {paybackMonths > 0 ? `${paybackMonths} months` : "—"}
                </span>
              </div>
            </div>
            <p className="mt-6 text-xs text-slate-500">
              Model assumes 48 working weeks/year. Does not include infrastructure
              or ongoing model maintenance costs. Actual results vary by workflow complexity.
            </p>
            <Link href="/contact?type=assessment" className="btn-primary mt-6 w-full text-center">
              Request Detailed ROI Analysis
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
