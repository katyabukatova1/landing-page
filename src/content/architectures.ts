import type { ArchitecturePattern } from "@/lib/types";

export const architectures: ArchitecturePattern[] = [
  {
    id: "rag-qa",
    name: "RAG-Powered Q&A Agent",
    description:
      "Retrieval-augmented generation agent for enterprise knowledge bases. Grounds LLM responses in verified documents with citation support.",
    components: [
      "Document ingestion pipeline",
      "Chunking & embedding service",
      "Vector store (Pinecone / Weaviate)",
      "Hybrid search (BM25 + semantic)",
      "Re-ranking model",
      "LLM with citation prompt",
      "Confidence scoring",
    ],
    useCases: [
      "Insurance policy Q&A",
      "Clinical guideline lookup",
      "Regulatory compliance queries",
      "Internal IT helpdesk",
    ],
    diagram: `User Query → Query Understanding → Metadata Filter
    → Hybrid Search → Re-ranker → Context Assembly
    → LLM Generation → Citation Extraction → Response`,
  },
  {
    id: "doc-processing",
    name: "Document Processing Pipeline",
    description:
      "Multi-stage document intelligence agent for extraction, classification, and validation of structured data from unstructured documents.",
    components: [
      "Document ingestion (API / email / upload)",
      "OCR & layout analysis",
      "Document classification model",
      "Entity extraction (NER)",
      "Validation rules engine",
      "Human review queue",
      "Downstream system integration",
    ],
    useCases: [
      "Claims document processing",
      "KYC document verification",
      "Medical coding from clinical notes",
      "Invoice processing",
    ],
    diagram: `Document Input → OCR/Layout → Classification
    → Entity Extraction → Validation Rules
    → [Pass] → System Integration
    → [Fail] → Human Review Queue`,
  },
  {
    id: "multi-agent-orch",
    name: "Multi-Agent Orchestration",
    description:
      "Supervisor pattern coordinating multiple specialist agents through a workflow engine with state management and failure recovery.",
    components: [
      "Workflow engine (Temporal)",
      "Supervisor / orchestrator agent",
      "Specialist agents (task-specific)",
      "Inter-agent message bus",
      "State store",
      "Human-in-the-loop gateway",
      "Monitoring & alerting",
    ],
    useCases: [
      "End-to-end claims processing",
      "Loan underwriting workflow",
      "Supply chain exception management",
      "Clinical documentation pipeline",
    ],
    diagram: `Trigger Event → Supervisor Agent
    ├→ Specialist A (classify) → result
    ├→ Specialist B (extract) → result
    ├→ Specialist C (decide) → result
    └→ [Low confidence] → Human Review
    → Final Action → Audit Log`,
  },
  {
    id: "realtime-scoring",
    name: "Real-Time ML Scoring Agent",
    description:
      "Sub-100ms inference agent for real-time decisioning on high-velocity transaction streams. Designed for fraud detection, credit scoring, and dynamic pricing.",
    components: [
      "Event stream (Kafka)",
      "Feature store (real-time + batch)",
      "ML model ensemble",
      "ONNX inference runtime",
      "Decision rules engine",
      "Case management integration",
      "Model monitoring & drift detection",
    ],
    useCases: [
      "Payment fraud detection",
      "Credit scoring at application",
      "Dynamic pricing adjustments",
      "Anomaly detection in IoT streams",
    ],
    diagram: `Transaction Event → Feature Lookup (< 10ms)
    → Model Inference (< 50ms) → Decision Rules
    → [Block / Approve / Review] → Audit Log
    → [Review] → Case Management`,
  },
  {
    id: "conversational-support",
    name: "Conversational Support Agent",
    description:
      "RAG-grounded conversational agent with tool-use capabilities for customer support, handling inquiries across channels with escalation to human agents.",
    components: [
      "Channel adapters (web, chat, voice)",
      "Intent classification",
      "RAG knowledge retrieval",
      "LLM with tool-use",
      "Backend API connectors",
      "Sentiment & escalation detection",
      "Conversation analytics",
    ],
    useCases: [
      "Insurance customer service",
      "E-commerce order support",
      "Logistics shipment tracking",
      "Student admissions support",
    ],
    diagram: `User Message → Intent Classification
    → [FAQ] → RAG Retrieval → LLM Response
    → [Action] → Tool Call → Backend API → Response
    → [Escalation] → Human Agent Handoff`,
  },
  {
    id: "predictive-analytics",
    name: "Predictive Analytics Agent",
    description:
      "Batch and near-real-time predictive agent for forecasting, risk scoring, and anomaly detection with automated alerting and recommended actions.",
    components: [
      "Data pipeline (batch + streaming)",
      "Feature engineering",
      "ML model training pipeline",
      "Prediction serving API",
      "Alert & notification engine",
      "Dashboard & reporting",
      "Automated retraining",
    ],
    useCases: [
      "Demand forecasting",
      "Student retention prediction",
      "Equipment failure prediction",
      "Churn risk scoring",
    ],
    diagram: `Historical Data → Feature Engineering
    → Model Training → Prediction Service
    → Risk Score / Forecast → Alert Engine
    → [Threshold exceeded] → Recommended Action`,
  },
];
