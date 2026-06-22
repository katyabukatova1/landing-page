"use client";

import { useState } from "react";

const demoSteps = [
  {
    role: "user",
    text: "I need to check the status of claim #CLM-2024-88421. The adjuster was supposed to review it last week.",
  },
  {
    role: "agent",
    text: "I found claim CLM-2024-88421. Status: Under Review — assigned to adjuster J. Martinez on March 12. The claim involves rear-end collision damage ($3,200 estimate). Coverage verified under Policy #POL-77291. Next step: adjuster damage assessment. Estimated completion: 2 business days.",
    meta: "RAG retrieval: policy doc §4.2 | Claims DB | Confidence: 0.94",
  },
  {
    role: "user",
    text: "Can you expedite this? The repair shop is waiting for authorization.",
  },
  {
    role: "agent",
    text: "I've flagged this claim for expedited review based on: (1) repair shop hold exceeding 5 days, (2) damage estimate under $5K threshold for fast-track. Escalation sent to adjuster J. Martinez with priority flag. You'll receive an update within 4 hours.",
    meta: "Workflow trigger: expedite_rule_v3 | Escalation API | Confidence: 0.91",
  },
];

export function AgentDemoSandbox() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const startDemo = () => {
    setStep(0);
    setPlaying(true);
    let current = 0;
    const interval = setInterval(() => {
      current++;
      if (current >= demoSteps.length) {
        clearInterval(interval);
        setPlaying(false);
        return;
      }
      setStep(current);
    }, 2500);
  };

  return (
    <section className="section-padding" id="demo">
      <div className="container-content">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="section-title">Try an AI agent flow</h2>
            <p className="mt-3 text-slate-600">
              Simulated claims support agent showing RAG retrieval, policy
              verification, and workflow escalation. This is a sandbox — not
              connected to live systems.
            </p>
            <button
              onClick={startDemo}
              disabled={playing}
              className="btn-primary mt-6 disabled:opacity-50"
            >
              {playing ? "Running..." : "Start Demo"}
            </button>
            <div className="mt-6 rounded border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Agent Architecture
              </p>
              <pre className="mt-2 text-xs leading-relaxed text-slate-600">
{`User Query → Intent Classification
  → RAG (Policy Docs + Claims DB)
  → LLM Response Generation
  → [Action Required] → Workflow Engine
  → Escalation / Notification`}
              </pre>
            </div>
          </div>

          <div className="rounded border border-slate-200 bg-white">
            <div className="border-b border-slate-200 px-4 py-3">
              <p className="text-sm font-medium text-navy">
                Claims Support Agent
              </p>
              <p className="text-xs text-slate-500">Sandbox environment</p>
            </div>
            <div className="space-y-4 p-4" style={{ minHeight: 360 }}>
              {demoSteps.slice(0, step + 1).map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded px-4 py-2.5 text-sm ${
                      msg.role === "user"
                        ? "bg-navy text-white"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.meta && (
                      <p className="mt-2 border-t border-slate-200 pt-2 text-xs text-slate-500">
                        {msg.meta}
                      </p>
                    )}
                  </div>
                </div>
              ))}
              {playing && step < demoSteps.length - 1 && (
                <div className="flex items-center gap-1 px-4">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-steel" />
                  <span className="h-2 w-2 animate-pulse rounded-full bg-steel" style={{ animationDelay: "0.2s" }} />
                  <span className="h-2 w-2 animate-pulse rounded-full bg-steel" style={{ animationDelay: "0.4s" }} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
