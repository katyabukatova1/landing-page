import type { Agent, AgentCategory } from "@/lib/types";

export const categoryLabels: Record<AgentCategory, string> = {
  "document-intelligence": "Document Intelligence",
  conversational: "Conversational & Support",
  "decision-scoring": "Decision Scoring",
  "forecasting-optimization": "Forecasting & Optimization",
  "computer-vision": "Computer Vision",
  orchestration: "Orchestration & Integration",
  "compliance-risk": "Compliance & Risk",
};

const categoryById: Record<string, AgentCategory> = {
  "ins-claims": "document-intelligence",
  "ins-policy": "document-intelligence",
  "ins-underwriting": "decision-scoring",
  "ins-fraud": "compliance-risk",
  "ins-pricing": "decision-scoring",
  "ins-cs": "conversational",
  "ins-sales": "conversational",
  "hc-docs": "document-intelligence",
  "hc-coding": "document-intelligence",
  "hc-triage": "decision-scoring",
  "hc-engagement": "conversational",
  "hc-cds": "decision-scoring",
  "hc-chronic": "orchestration",
  "hc-ops": "orchestration",
  "fin-fraud": "compliance-risk",
  "fin-aml": "compliance-risk",
  "fin-kyc": "document-intelligence",
  "fin-underwriting": "decision-scoring",
  "log-forecast": "forecasting-optimization",
  "log-route": "forecasting-optimization",
  "log-warehouse": "orchestration",
  "log-visibility": "orchestration",
  "log-procurement": "forecasting-optimization",
  "log-cs": "conversational",
  "log-control-tower": "orchestration",
  "edu-tutor": "conversational",
  "edu-grading": "document-intelligence",
  "edu-retention": "decision-scoring",
  "edu-advisor": "conversational",
  "edu-curriculum": "orchestration",
  "edu-content": "document-intelligence",
  "edu-admissions": "conversational",
  "ecom-personalization": "decision-scoring",
  "ecom-support": "conversational",
  "ecom-pricing": "decision-scoring",
  "ecom-search": "decision-scoring",
};

export function getAgentCategory(agent: Agent): AgentCategory {
  return agent.category ?? categoryById[agent.id] ?? "orchestration";
}

export function getAgentsByCategory(agents: Agent[]): Record<AgentCategory, Agent[]> {
  const grouped = {} as Record<AgentCategory, Agent[]>;
  for (const agent of agents) {
    const cat = getAgentCategory(agent);
    if (!grouped[cat]) grouped[cat] = [];
    grouped[cat].push(agent);
  }
  return grouped;
}
