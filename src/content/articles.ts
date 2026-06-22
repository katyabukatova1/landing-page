import type { Article } from "@/lib/types";

export const articles: Article[] = [
  {
    slug: "how-we-build-ai-agents",
    title: "How We Build Production AI Agents (Not Demos)",
    category: "architecture",
    excerpt:
      "Most AI agent projects fail between prototype and production. Here is the engineering approach we use across 40+ enterprise deployments — from orchestration patterns to the human-in-the-loop decisions that actually matter.",
    readTime: "12 min",
    publishedAt: "2026-03-15",
    author: "Elena Vasquez, Principal AI Architect",
    content: [
      "The gap between an AI demo and a production agent is wider than most teams expect. Demos work because someone curated the inputs. Production agents face malformed documents, API timeouts, policy edge cases, and users who don't follow the happy path.",
      "Our agent architecture follows a consistent pattern across industries: an ingestion layer, a reasoning layer (LLM + tools), an orchestration layer (workflow engine), and a human-in-the-loop gate for decisions below a confidence threshold. The specific models and tools change; the pattern doesn't.",
      "Orchestration is where most projects stall. We use Temporal or similar workflow engines because agent logic is inherently stateful and failure-prone. A claims agent that crashes mid-processing needs to resume from the last completed step, not restart. This is workflow engineering, not prompt engineering.",
      "RAG is overused and under-implemented. Retrieval-augmented generation works when your knowledge base is structured, chunked appropriately, and evaluated against real queries. Dumping PDFs into a vector store and hoping for the best produces confident-sounding wrong answers — worse than no AI at all.",
      "Human-in-the-loop is not a fallback. It is a design choice. We define confidence thresholds per decision type, not globally. A coverage verification agent might auto-approve at 95% confidence but route everything below 80% to a human. The threshold depends on the cost of a wrong decision.",
      "Evaluation infrastructure is non-negotiable. Every agent we deploy has an offline evaluation suite: curated test cases, accuracy metrics per decision type, latency benchmarks, and a regression gate before model updates go to production. Without this, you are flying blind after launch.",
    ],
  },
  {
    slug: "rag-architecture-patterns",
    title: "RAG Architecture Patterns for Enterprise Knowledge Bases",
    category: "architecture",
    excerpt:
      "A practical breakdown of retrieval-augmented generation patterns we have deployed across insurance policy systems, clinical guidelines, and regulatory document corpora.",
    readTime: "10 min",
    publishedAt: "2026-02-28",
    author: "Marcus Chen, ML Engineering Lead",
    content: [
      "RAG is the most requested capability in enterprise AI projects. It is also the most commonly misimplemented. The failure mode is consistent: teams ingest documents, embed them, retrieve top-k chunks, and stuff them into a prompt. Accuracy is mediocre. Hallucinations persist. Users lose trust.",
      "The fix is usually in the ingestion pipeline, not the LLM. Policy documents need section-level parsing, not page-level chunking. Clinical guidelines need hierarchical retrieval — find the condition first, then the relevant subsection. Regulatory text needs metadata tagging (jurisdiction, effective date, superseded status).",
      "We use a three-tier retrieval pattern for most enterprise deployments: metadata filtering (narrow the corpus), semantic search (find relevant chunks), and re-ranking (score chunks against the specific query). Each tier reduces noise. Skipping any tier increases hallucination risk.",
      "Citation requirements change user trust dramatically. When an agent answers a policy coverage question, showing the specific policy section it referenced — with a link to the source document — increases user acceptance by 40–60% in our deployments. People trust answers they can verify.",
      "Hybrid search (keyword + semantic) outperforms pure vector search for enterprise corpora with specific terminology. Insurance policies, medical codes, and legal clauses contain terms that embedding models handle poorly. BM25 + vector fusion is our default.",
    ],
  },
  {
    slug: "ai-readiness-benchmark-2026",
    title: "Enterprise AI Readiness Benchmark 2026",
    category: "benchmark",
    excerpt:
      "Results from our assessment of 85 enterprise organizations across six industries. Where teams overestimate readiness, and where the real blockers hide.",
    readTime: "8 min",
    publishedAt: "2026-01-20",
    author: "Research Team",
    content: [
      "We assessed 85 enterprise organizations on six dimensions: data infrastructure, ML engineering capability, governance frameworks, use case clarity, change management readiness, and security posture. The average composite score was 2.4 out of 5 — lower than most CTOs estimated.",
      "The largest gap between perception and reality was data infrastructure. 72% of organizations rated their data readiness as 'good' or 'excellent.' Our assessment scored 41% as actually ready for production AI agent deployment. The blocker is usually not data volume — it is data access, quality, and lineage.",
      "Governance frameworks exist on paper at 68% of organizations but are operational at only 23%. Teams have AI ethics committees and responsible AI policies but lack the operational controls: model monitoring, drift detection, audit logging, and rollback procedures.",
      "Use case clarity was the strongest predictor of project success. Organizations that could articulate a specific workflow, measurable outcome, and failure cost before starting scored 2.1 points higher on deployment success than those starting with 'explore AI opportunities.'",
      "Change management readiness correlated with adoption more than technical sophistication. Agents deployed with co-design sessions, pilot user groups, and feedback loops reached 3× higher adoption than those deployed with training webinars alone.",
    ],
  },
  {
    slug: "insurance-ai-agents-roi",
    title: "Insurance AI Agents: ROI Analysis from 6 Production Deployments",
    category: "whitepaper",
    excerpt:
      "Hard numbers from claims processing, underwriting, and fraud detection agents deployed at regional and national insurers over the past 18 months.",
    readTime: "15 min",
    publishedAt: "2026-02-10",
    author: "Elena Vasquez, Principal AI Architect",
    content: [
      "This whitepaper summarizes ROI data from six production AI agent deployments at insurance organizations ranging from regional carriers (50K claims/year) to national insurers (2M+ claims/year). All figures are from client-reported metrics, anonymized.",
      "Claims processing agents delivered the fastest ROI: average payback period of 7 months across four deployments. Primary value drivers were straight-through processing of low-complexity claims (25–40% of volume) and adjuster time reallocation to complex cases.",
      "Underwriting agents showed slower ROI (14-month average payback) but higher strategic value. Risk assessment consistency improved 20–35% across underwriter teams. The business case is less about headcount reduction and more about portfolio quality.",
      "Fraud detection agents had the highest variance in ROI. Two deployments achieved 30%+ reduction in fraud losses within 6 months. One deployment struggled for 12 months due to poor training data labeling — a reminder that data quality gates everything.",
      "Common cost drivers across all deployments: integration with legacy policy administration systems (20–30% of project budget), change management and adjuster training (15–20%), and ongoing model monitoring infrastructure (10–15% annual).",
    ],
  },
  {
    slug: "multi-agent-orchestration",
    title: "Multi-Agent Orchestration: When One Agent Isn't Enough",
    category: "article",
    excerpt:
      "Complex enterprise workflows require multiple specialized agents coordinated through an orchestration layer. Patterns we use for claims processing, supply chain management, and clinical workflows.",
    readTime: "11 min",
    publishedAt: "2026-03-01",
    author: "Marcus Chen, ML Engineering Lead",
    content: [
      "Single-agent architectures work for focused tasks: answer a customer question, classify a document, score a transaction. They break down when the workflow requires sequential reasoning across domains — which describes most enterprise processes.",
      "A claims processing workflow involves at least four specialized capabilities: document classification, damage assessment, coverage verification, and settlement recommendation. Each requires different models, different data sources, and different confidence thresholds. One monolithic agent handles none of them well.",
      "Our multi-agent pattern uses a supervisor agent (orchestrator) that delegates to specialist agents, collects their outputs, and makes routing decisions. The supervisor is typically a rules engine with LLM-assisted exception handling, not an LLM making all decisions.",
      "Agent-to-agent communication needs structured interfaces, not free-text messages. We define JSON schemas for inter-agent data exchange. A damage assessment agent returns {severity, confidence, repair_estimate_range, photo_analysis[]} — not a paragraph describing the damage.",
      "Failure handling in multi-agent systems requires circuit breakers. If the coverage verification agent times out, the orchestrator routes to a human adjuster with whatever partial results exist. It does not retry indefinitely or pass incomplete data downstream.",
    ],
  },
  {
    slug: "healthcare-ai-compliance",
    title: "Building HIPAA-Compliant AI Agents: A Practical Guide",
    category: "whitepaper",
    excerpt:
      "Technical and organizational controls required for deploying AI agents in healthcare environments. Based on our experience across 8 health system implementations.",
    readTime: "14 min",
    publishedAt: "2026-01-08",
    author: "Dr. Sarah Kim, Healthcare AI Practice Lead",
    content: [
      "Healthcare AI compliance is not a checkbox exercise. HIPAA, state privacy laws, FDA guidance on clinical decision support, and institutional IRB requirements create a layered compliance landscape that shapes architecture decisions from day one.",
      "Data handling is the primary architectural constraint. PHI cannot flow to third-party LLM APIs without a Business Associate Agreement and documented data processing controls. We default to Azure OpenAI or self-hosted models for healthcare deployments — not because cloud APIs are inherently non-compliant, but because audit documentation is simpler.",
      "Ambient clinical documentation agents require explicit patient consent workflows that vary by state. Some states require verbal consent at the start of each encounter; others allow blanket consent at registration. The agent architecture must support configurable consent capture.",
      "Clinical decision support agents must clearly communicate that outputs are recommendations, not diagnoses. UI design matters: we use 'suggested considerations' framing, not 'diagnosis' labels. FDA enforcement discretion applies to certain CDS tools, but the line is moving.",
      "Audit logging for healthcare AI agents must capture: input data references (not raw PHI in logs), model version, confidence scores, human override decisions, and timestamps. This is not optional — it is the evidence base for compliance reviews and malpractice defense.",
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
