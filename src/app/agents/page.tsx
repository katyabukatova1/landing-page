"use client";

import { useState, useMemo } from "react";
import { agents } from "@/content/agents";
import { AgentCard } from "@/components/Sections";
import { categoryLabels, getAgentCategory } from "@/lib/agent-utils";
import type { AgentCategory, AgentFunction, Industry, MaturityLevel } from "@/lib/types";

const industries: { value: Industry | "all"; label: string }[] = [
  { value: "all", label: "All Industries" },
  { value: "insurance", label: "Insurance" },
  { value: "healthcare", label: "Healthcare" },
  { value: "finance", label: "Finance" },
  { value: "distribution", label: "Distribution" },
  { value: "retail", label: "Retail" },
  { value: "logistics", label: "Logistics" },
  { value: "education", label: "Education" },
  { value: "ecommerce", label: "E-Commerce" },
];

const categories: { value: AgentCategory | "all"; label: string }[] = [
  { value: "all", label: "All Categories" },
  ...Object.entries(categoryLabels).map(([value, label]) => ({
    value: value as AgentCategory,
    label,
  })),
];

const functions: { value: AgentFunction | "all"; label: string }[] = [
  { value: "all", label: "All Functions" },
  { value: "ops", label: "Operations" },
  { value: "sales", label: "Sales" },
  { value: "support", label: "Support" },
  { value: "analytics", label: "Analytics" },
];

const maturities: { value: MaturityLevel | "all"; label: string }[] = [
  { value: "all", label: "All Levels" },
  { value: "assisted", label: "Assisted" },
  { value: "semi-autonomous", label: "Semi-autonomous" },
  { value: "autonomous", label: "Autonomous" },
];

export default function AgentsLibraryPage() {
  const [industry, setIndustry] = useState<Industry | "all">("all");
  const [category, setCategory] = useState<AgentCategory | "all">("all");
  const [func, setFunc] = useState<AgentFunction | "all">("all");
  const [maturity, setMaturity] = useState<MaturityLevel | "all">("all");

  const filtered = useMemo(() => {
    return agents.filter((a) => {
      if (industry !== "all" && a.industry !== industry) return false;
      if (category !== "all" && getAgentCategory(a) !== category) return false;
      if (func !== "all" && a.function !== func) return false;
      if (maturity !== "all" && a.maturity !== maturity) return false;
      return true;
    });
  }, [industry, category, func, maturity]);

  return (
    <>
      <section className="bg-navy py-16">
        <div className="container-content">
          <h1 className="font-serif text-3xl font-semibold text-white md:text-4xl">
            AI Agents Library
          </h1>
          <p className="mt-4 max-w-3xl text-slate-300">
            Catalog of AI agent architectures for enterprise workflows. Each entry
            includes business context, data sources, technology stack, process flow,
            decision points, system integrations, and human review stages. Filter by
            industry, capability category, business function, or automation maturity.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-content">
          <div className="flex flex-wrap gap-4 border-b border-slate-200 pb-6">
            <div>
              <label className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Industry
              </label>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value as Industry | "all")}
                className="mt-1 block rounded border border-slate-300 px-3 py-2 text-sm"
              >
                {industries.map((i) => (
                  <option key={i.value} value={i.value}>
                    {i.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Category
              </label>
              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as AgentCategory | "all")
                }
                className="mt-1 block rounded border border-slate-300 px-3 py-2 text-sm"
              >
                {categories.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Function
              </label>
              <select
                value={func}
                onChange={(e) => setFunc(e.target.value as AgentFunction | "all")}
                className="mt-1 block rounded border border-slate-300 px-3 py-2 text-sm"
              >
                {functions.map((f) => (
                  <option key={f.value} value={f.value}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Maturity
              </label>
              <select
                value={maturity}
                onChange={(e) =>
                  setMaturity(e.target.value as MaturityLevel | "all")
                }
                className="mt-1 block rounded border border-slate-300 px-3 py-2 text-sm"
              >
                {maturities.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="mt-6 text-sm text-slate-500">
            Showing {filtered.length} of {agents.length} agents
          </p>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="mt-10 text-center text-slate-500">
              No agents match your filters.{" "}
              <button
                type="button"
                onClick={() => {
                  setIndustry("all");
                  setCategory("all");
                  setFunc("all");
                  setMaturity("all");
                }}
                className="text-steel underline"
              >
                Reset filters
              </button>
            </p>
          )}
        </div>
      </section>
    </>
  );
}
