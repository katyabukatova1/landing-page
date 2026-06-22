import type { CaseStudy } from "@/lib/types";

export const caseStudies: CaseStudy[] = [
  {
    id: "case-ins-claims",
    slug: "regional-insurer-claims-automation",
    title: "Regional Insurer Cuts Claims Cycle from 18 Days to 4",
    industry: "insurance",
    agentId: "ins-claims",
    clientType: "Top-10 regional P&C insurer (anonymized)",
    background:
      "A mid-market property and casualty insurer processing 120,000 claims annually across auto and home lines. The claims organization had grown headcount 40% over three years while cycle times remained flat. Leadership wanted automation without sacrificing adjuster judgment on complex cases.",
    challenge:
      "First Notice of Loss intake was manual across five channels. Document classification ran through a shared services team with a 3-day backlog. Simple auto claims — clear liability, damage under $5K — still required full adjuster review. Adjusters spent 60% of time on data entry rather than decision-making.",
    solution:
      "We deployed a multi-stage claims agent: document intelligence for FNOL packet classification, computer vision for damage assessment on standard auto claims, and an LLM-based coverage verification layer grounded in policy documents via RAG. Complex cases route to adjusters with pre-populated summaries. Straight-through processing handles an estimated 35% of low-complexity claims.",
    architecture: [
      "Ingestion layer: API connectors to FNOL portals, email, and mobile app",
      "Document Intelligence: OCR + classification model for 14 document types",
      "Damage Assessment: CV model trained on 50K historical claim photos",
      "Coverage Agent: RAG over policy corpus with citation requirements",
      "Decision Orchestrator: rules engine + ML confidence scoring",
      "Human-in-the-loop: adjuster workbench for cases below confidence threshold",
    ],
    implementationSteps: [
      "Week 1–4: Claims process mapping with operations team, data audit across 3 years of historical claims",
      "Week 5–8: Document classification pilot on 5,000 archived claims, accuracy benchmarking",
      "Week 9–14: Damage assessment model training and adjuster feedback loop",
      "Week 15–18: Coverage RAG agent with policy SME validation",
      "Week 19–22: Integration with claims management system, parallel run",
      "Week 23–26: Phased rollout by claim type, monitoring dashboard live",
    ],
    results: [
      { metric: "Average claims cycle time", value: "4.2 days", context: "down from 18 days" },
      { metric: "Straight-through processing rate", value: "35%", context: "of auto claims under $5K" },
      { metric: "Adjuster time on data entry", value: "↓ 72%", context: "reallocated to complex cases" },
      { metric: "Customer NPS (claims)", value: "+18 points", context: "6 months post-launch" },
      { metric: "Operating cost per claim", value: "↓ 41%", context: "fully loaded" },
    ],
    techStack: [
      "Azure Document Intelligence",
      "Custom CV models (PyTorch)",
      "GPT-4 via Azure OpenAI",
      "Pinecone (vector store)",
      "Temporal (workflow orchestration)",
      "Guidewire ClaimCenter integration",
    ],
    lessonsLearned: [
      "Adjuster buy-in required co-design sessions, not just demos. We ran weekly feedback sessions for 8 weeks.",
      "Confidence thresholds needed per claim type — a single global threshold caused too many false escalations.",
      "Policy RAG required structured policy metadata, not just raw PDF ingestion. Parsing added 3 weeks but improved accuracy 23%.",
    ],
    automationLevel: "semi-autonomous",
  },
  {
    id: "case-hc-docs",
    slug: "health-system-clinical-documentation",
    title: "12-Hospital System Recovers 2.5 Hours of Physician Time Daily",
    industry: "healthcare",
    agentId: "hc-docs",
    clientType: "Multi-state health system, 12 hospitals (anonymized)",
    background:
      "A regional health system with 3,200 employed physicians across primary care, specialty, and hospital medicine. Documentation burden was the top driver of physician burnout in internal surveys. The system had tried medical scribe programs but costs scaled linearly with volume.",
    challenge:
      "Physicians spent an average of 2.8 hours daily on EHR documentation outside patient visits. Note quality varied significantly across providers. Coding accuracy suffered from incomplete documentation, creating revenue leakage estimated at $14M annually.",
    solution:
      "Ambient clinical documentation agent capturing physician-patient conversations, generating structured SOAP notes with ICD-10 code suggestions. Integration with Epic via FHIR. Physicians review and sign — nothing enters the record without explicit approval.",
    architecture: [
      "Ambient capture: HIPAA-compliant audio processing in exam rooms",
      "Medical Speech-to-Text: domain-tuned ASR model",
      "Note Generation: LLM with clinical prompt templates per specialty",
      "Coding Suggestion: NLP entity extraction → ICD-10 mapping",
      "EHR Integration: FHIR R4 write-back to Epic",
      "Quality Monitor: note completeness scoring and compliance checks",
    ],
    implementationSteps: [
      "Month 1: Specialty workflow analysis across 4 pilot departments",
      "Month 2: ASR model fine-tuning on 200 hours of de-identified encounters",
      "Month 3: Note generation templates validated by clinical documentation specialists",
      "Month 4: Epic FHIR integration and pilot with 40 physicians",
      "Month 5–6: Expanded rollout to 400 physicians, specialty template additions",
      "Month 7–9: System-wide deployment with continuous model improvement",
    ],
    results: [
      { metric: "Documentation time per physician", value: "↓ 68%", context: "2.8 hrs → 0.9 hrs daily" },
      { metric: "Note completeness score", value: "↑ 34%", context: "measured by CDI team" },
      { metric: "Coding accuracy", value: "↑ 22%", context: "first-pass coding" },
      { metric: "Physician burnout score", value: "↓ 28%", context: "annual wellness survey" },
      { metric: "Estimated revenue recovery", value: "$9.2M", context: "year one from improved coding" },
    ],
    techStack: [
      "Custom Medical ASR",
      "Azure OpenAI (GPT-4)",
      "Epic FHIR R4",
      "HIPAA-compliant cloud infrastructure",
      "Clinical NLP pipeline",
      "Real-time note quality scoring",
    ],
    lessonsLearned: [
      "Specialty-specific templates were non-negotiable — a single template for all specialties failed in cardiology pilot.",
      "Physician trust required showing the AI's reasoning, not just the output. We added a 'source transcript' panel.",
      "Ambient capture consent workflow needed legal review per state. Added 2 weeks to timeline.",
    ],
    automationLevel: "assisted",
  },
  {
    id: "case-log-route",
    slug: "logistics-fleet-route-optimization",
    title: "National Distributor Saves $4.2M in Annual Transportation Costs",
    industry: "logistics",
    agentId: "log-route",
    clientType: "National B2B distributor, 340 delivery vehicles (anonymized)",
    background:
      "A distributor serving 8,000 retail locations with a fleet of 340 vehicles across 12 distribution centers. Route planning was done manually by dispatchers using legacy TMS software. Fuel costs had risen 34% over two years while delivery SLAs tightened.",
    challenge:
      "Dispatchers planned routes each evening for next-day delivery — a 4-hour process for the largest DC. Routes didn't adapt to real-time traffic or order changes. Vehicle utilization averaged 62%. On-time delivery rate was 84%, below the 95% SLA target.",
    solution:
      "Real-time route optimization agent integrating with TMS, telematics, and order management. Dynamic re-routing on traffic disruptions and late orders. Load planning optimization to improve vehicle utilization.",
    architecture: [
      "Data Integration: TMS, GPS telematics, weather API, traffic feeds",
      "Route Optimization Engine: OR-Tools + reinforcement learning for dynamic routing",
      "Load Planning: bin-packing optimization for vehicle capacity",
      "Real-time Re-routing: event-driven architecture for disruption handling",
      "Dispatcher Dashboard: override capability with impact preview",
      "Driver Mobile App: turn-by-turn with delivery sequence updates",
    ],
    implementationSteps: [
      "Phase 1 (6 weeks): Data integration and historical route analysis across 3 DCs",
      "Phase 2 (8 weeks): Optimization engine development and backtesting on 6 months of data",
      "Phase 3 (4 weeks): Pilot at highest-volume DC with 45 vehicles",
      "Phase 4 (6 weeks): Real-time re-routing and driver app integration",
      "Phase 5 (8 weeks): Rollout to remaining 9 DCs with dispatcher training",
    ],
    results: [
      { metric: "Transportation costs", value: "↓ $4.2M/year", context: "fuel + labor + maintenance" },
      { metric: "Vehicle utilization", value: "↑ to 81%", context: "from 62%" },
      { metric: "On-time delivery", value: "96.3%", context: "from 84%" },
      { metric: "Miles per delivery", value: "↓ 22%", context: "route efficiency" },
      { metric: "Dispatcher planning time", value: "↓ 85%", context: "automated overnight planning" },
    ],
    techStack: [
      "Google OR-Tools",
      "Custom RL routing model",
      "Apache Kafka (event streaming)",
      "HERE Maps API",
      "Custom TMS integration layer",
      "React Native driver app",
    ],
    lessonsLearned: [
      "Dispatcher trust was the adoption bottleneck. Showing 'before vs. after' route comparisons daily for 2 weeks converted skeptics.",
      "Driver app UX mattered more than algorithm sophistication. Simplified UI increased compliance from 71% to 94%.",
      "Weather integration added 8% additional savings in winter months — underestimated initially.",
    ],
    automationLevel: "autonomous",
  },
  {
    id: "case-fin-fraud",
    slug: "payment-processor-fraud-detection",
    title: "Payment Processor Reduces Fraud Losses by $12M Annually",
    industry: "finance",
    agentId: "fin-fraud",
    clientType: "Mid-size payment processor, 2.1B transactions/year (anonymized)",
    background:
      "A payment processor handling 2.1 billion transactions annually across card-present and card-not-present channels. Fraud losses had grown 18% year-over-year while false positive rates frustrated merchants and increased support costs.",
    challenge:
      "Rule-based fraud detection generated 340,000 alerts monthly with a 94% false positive rate. Investigation team of 45 analysts couldn't keep pace. New fraud patterns took 2–3 weeks to encode as rules. Real-time decisioning latency was 280ms — too slow for high-velocity CNP transactions.",
    solution:
      "Real-time ML fraud scoring agent with graph analytics for network-level fraud detection. Ensemble model combining transaction features, behavioral signals, and merchant network patterns. Sub-50ms inference at 25,000 TPS.",
    architecture: [
      "Stream Ingestion: Kafka pipeline for real-time transaction events",
      "Feature Store: real-time + batch features with 200ms freshness SLA",
      "ML Ensemble: gradient boosting + graph neural network for network fraud",
      "Inference Service: ONNX runtime, auto-scaling, p99 < 50ms",
      "Case Management: automated triage with analyst workbench for escalations",
      "Model Retraining: weekly automated retraining on labeled fraud cases",
    ],
    implementationSteps: [
      "Month 1–2: Feature engineering from 18 months of transaction data, fraud label audit",
      "Month 3–4: Model development and offline evaluation (precision/recall at operating points)",
      "Month 5: Shadow mode deployment — scoring alongside rules engine, no blocking",
      "Month 6: A/B test on 10% of CNP traffic with merchant communication plan",
      "Month 7–8: Full production rollout with graduated blocking thresholds",
      "Ongoing: Weekly model retraining, quarterly fraud pattern review with risk team",
    ],
    results: [
      { metric: "Fraud losses", value: "↓ $12M/year", context: "net fraud prevented" },
      { metric: "False positive rate", value: "↓ from 94% to 38%", context: "alert precision" },
      { metric: "Inference latency", value: "42ms p99", context: "from 280ms" },
      { metric: "New pattern detection", value: "3 days", context: "from 2–3 weeks" },
      { metric: "Analyst productivity", value: "↑ 3.2×", context: "cases resolved per analyst" },
    ],
    techStack: [
      "Apache Kafka",
      "Feast (feature store)",
      "XGBoost + Graph Neural Network",
      "ONNX Runtime",
      "Kubernetes (auto-scaling)",
      "Custom case management integration",
    ],
    lessonsLearned: [
      "Shadow mode for 6 weeks was essential — premature blocking would have damaged merchant relationships.",
      "Graph features (shared devices, IP clusters) contributed 40% of model lift but required careful privacy review.",
      "Merchant communication about new fraud checks prevented support ticket spikes during rollout.",
    ],
    automationLevel: "autonomous",
  },
  {
    id: "case-edu-tutor",
    slug: "university-adaptive-tutoring",
    title: "Public University Improves STEM Pass Rates by 19%",
    industry: "education",
    agentId: "edu-tutor",
    clientType: "Public university, 28,000 students (anonymized)",
    background:
      "A state university with high enrollment in gateway STEM courses (calculus, chemistry, physics) where failure rates exceeded 35%. Tutoring center served 800 students weekly — less than 5% of those who needed help. Faculty couldn't provide individualized support at scale.",
    challenge:
      "One-size-fits-all instruction left knowledge gaps undetected until midterms. Students who failed gateway courses were 3× more likely to leave the university. Tutoring wait times averaged 5 days during exam periods.",
    solution:
      "Adaptive tutoring agent integrated with Canvas LMS, providing 24/7 personalized support. Identifies knowledge gaps from homework and quiz performance, generates targeted practice problems, and escalates to human tutors when the agent detects persistent struggle.",
    architecture: [
      "LMS Integration: Canvas API for grades, assignments, and activity data",
      "Student Model: knowledge graph mapping concept mastery per student",
      "Tutoring Agent: LLM with RAG over course materials and worked examples",
      "Adaptive Engine: difficulty adjustment based on performance signals",
      "Escalation Logic: flags students with 3+ failed attempts to human tutors",
      "Analytics Dashboard: instructor view of class-wide knowledge gaps",
    ],
    implementationSteps: [
      "Semester 1: Pilot in Calculus I with 200 students, content ingestion from 3 textbook chapters",
      "Semester 1 mid: Instructor feedback loop, prompt refinement for math notation",
      "Semester 2: Expansion to Chemistry I and Physics I, 1,200 students total",
      "Semester 3: Full gateway course coverage, integration with tutoring center workflow",
      "Semester 4: Institutional assessment, ROI analysis, scaling plan",
    ],
    results: [
      { metric: "Gateway course pass rate", value: "↑ 19%", context: "across 3 STEM courses" },
      { metric: "Student engagement", value: "↑ 47%", context: "LMS activity metrics" },
      { metric: "Tutoring center reach", value: "5× increase", context: "students served per week" },
      { metric: "First-year retention", value: "↑ 8%", context: "STEM majors" },
      { metric: "Instructor grading time", value: "↓ 25%", context: "automated practice feedback" },
    ],
    techStack: [
      "Canvas LMS API",
      "GPT-4 via Azure OpenAI",
      "Pinecone (course content vectors)",
      "Custom knowledge graph (Neo4j)",
      "Adaptive learning engine",
      "React tutoring interface",
    ],
    lessonsLearned: [
      "Math notation rendering was a UX blocker — invested 3 weeks in LaTeX display before student adoption improved.",
      "Instructor dashboard showing class-wide gaps drove faculty engagement more than student-facing metrics.",
      "Escalation to human tutors needed clear handoff context — students hated repeating their problem.",
    ],
    automationLevel: "semi-autonomous",
  },
  {
    id: "case-ecom-personalization",
    slug: "retailer-personalization-engine",
    title: "Fashion Retailer Increases Online Revenue 23% with Personalization Agent",
    industry: "ecommerce",
    agentId: "ecom-personalization",
    clientType: "Mid-size fashion retailer, $180M online revenue (anonymized)",
    background:
      "A fashion retailer with strong brand recognition but lagging e-commerce conversion. Product recommendations were rule-based (bestsellers, category affinity). Personalization was limited to email campaigns, not the on-site experience.",
    challenge:
      "Online conversion rate was 1.8% vs. 3.2% industry benchmark. 68% of sessions ended without viewing more than 3 products. Email personalization drove clicks but on-site experience was generic. A/B testing infrastructure existed but was underutilized.",
    solution:
      "Real-time personalization agent combining collaborative filtering, session-based recommendations, and contextual signals (device, time, referral source). Deployed across homepage, product pages, cart, and checkout.",
    architecture: [
      "Event Stream: real-time clickstream via Segment → Kafka",
      "Feature Pipeline: session features, user history, product embeddings",
      "Recommendation Models: collaborative filtering + session-based transformer",
      "Serving Layer: sub-100ms inference via Redis-cached predictions",
      "A/B Testing: multi-armed bandit for continuous optimization",
      "Personalization API: headless integration across web and mobile",
    ],
    implementationSteps: [
      "Week 1–3: Clickstream audit, product catalog enrichment, baseline metrics",
      "Week 4–6: Model training on 12 months of interaction data",
      "Week 7–8: Homepage and product page personalization pilot (10% traffic)",
      "Week 9–10: Cart and checkout recommendations, mobile app integration",
      "Week 11–12: Full rollout with bandit optimization for placement and algorithm selection",
    ],
    results: [
      { metric: "Online conversion rate", value: "2.4%", context: "from 1.8% (+33% relative)" },
      { metric: "Revenue per session", value: "↑ 23%", context: "attributed to personalization" },
      { metric: "Average order value", value: "↑ 14%", context: "cross-sell recommendations" },
      { metric: "Products viewed per session", value: "↑ 41%", context: "discovery improvement" },
      { metric: "Recommendation click-through", value: "8.2%", context: "vs. 2.1% for rule-based" },
    ],
    techStack: [
      "Apache Kafka",
      "Collaborative filtering (LightFM)",
      "Session transformer model",
      "Redis (prediction cache)",
      "Segment (event pipeline)",
      "Headless commerce API",
    ],
    lessonsLearned: [
      "Cold-start handling for new users required a 'popular in category' fallback — pure ML failed for 40% of sessions.",
      "Mobile and desktop needed separate models — session patterns differed significantly.",
      "Bandit testing outperformed fixed A/B tests for algorithm selection within 2 weeks.",
    ],
    automationLevel: "semi-autonomous",
  },
];

export function getCaseBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}

export function getCasesByIndustry(industry: string): CaseStudy[] {
  return caseStudies.filter((c) => c.industry === industry);
}
