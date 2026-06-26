"use client";

import { useState, useMemo } from "react";
import { agents } from "@/content/agents";
import { BsAgentCard, BsPageHero } from "@/components/belitsoft/Cards";
import { categoryLabels, getAgentCategory } from "@/lib/agent-utils";
import type { AgentCategory, Industry } from "@/lib/types";

export default function BelitsoftAgentsPage() {
  const [industry, setIndustry] = useState<Industry | "all">("all");
  const [category, setCategory] = useState<AgentCategory | "all">("all");

  const filtered = useMemo(() => {
    return agents.filter((a) => {
      if (industry !== "all" && a.industry !== industry) return false;
      if (category !== "all" && getAgentCategory(a) !== category) return false;
      return true;
    });
  }, [industry, category]);

  const selectClass =
    "mt-1 block w-full rounded-lg border border-belitsoft-gray-300 px-3 py-2 text-sm focus:border-belitsoft-green focus:outline-none focus:ring-1 focus:ring-belitsoft-green";

  return (
    <>
      <BsPageHero
        title="AI Agents Library"
        description="Catalog of AI agent architectures for enterprise workflows. Each entry includes business context, data sources, technology stack, process flow, decision points, system integrations, and human review stages."
      />

      <section className="bs-section bg-white">
        <div className="bs-container">
          <div className="flex flex-wrap gap-4 rounded-xl bg-belitsoft-gray-50 p-4">
            <div className="min-w-[160px] flex-1">
              <label className="text-xs font-semibold uppercase text-belitsoft-gray-500">Industry</label>
              <select value={industry} onChange={(e) => setIndustry(e.target.value as Industry | "all")} className={selectClass}>
                <option value="all">All Industries</option>
                {["insurance","healthcare","finance","distribution","retail","logistics","education","ecommerce"].map((i) => (
                  <option key={i} value={i}>{i}</option>
                ))}
              </select>
            </div>
            <div className="min-w-[160px] flex-1">
              <label className="text-xs font-semibold uppercase text-belitsoft-gray-500">Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value as AgentCategory | "all")} className={selectClass}>
                <option value="all">All Categories</option>
                {Object.entries(categoryLabels).map(([v, l]) => (
                  <option key={v} value={v}>{l}</option>
                ))}
              </select>
            </div>
          </div>

          <p className="mt-6 text-sm text-belitsoft-gray-500">
            Showing {filtered.length} of {agents.length} agents
          </p>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((agent) => (
              <BsAgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
