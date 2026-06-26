import type { UseCase } from "@/lib/types";

export const additionalUseCases: UseCase[] = [
  {
    id: "uc-ins-cs",
    slug: "insurance-contact-center-volume",
    title: "Contact centers cannot handle policyholder inquiry volume",
    industry: "insurance",
    businessProblem:
      "Policyholders call and chat about policy details, claim status, and renewals. Contact center teams answer the same questions repeatedly. After-hours coverage requires expensive staffing or leaves customers waiting.",
    scenario:
      "P&C carrier with 400K policyholders. Contact center handles 12,000 inquiries weekly, 45% related to claim status or policy coverage questions.",
    affectedFunctions: ["Customer service", "Claims", "Policy administration"],
    currentProcess:
      "Agents look up policy and claim records in CRM, read coverage documents, and compose responses. Peak periods create hold times exceeding 15 minutes.",
    desiredOutcome:
      "Automated resolution of standard inquiries with policy-grounded answers. Escalation to human agents with full context for complex cases.",
    relatedAgentIds: ["ins-cs"],
  },
  {
    id: "uc-ins-policy",
    slug: "insurance-policy-administration-backlog",
    title: "Policy changes and renewals create administrative backlog",
    industry: "insurance",
    businessProblem:
      "Policy creation, renewal, endorsement, and cancellation require manual data entry across multiple systems. Errors in policy records create downstream claims and billing issues.",
    scenario:
      "Commercial lines operation processing 3,000 policy changes monthly. Average turnaround for endorsements is 5 business days.",
    affectedFunctions: ["Policy administration", "Operations", "Compliance"],
    currentProcess:
      "Change requests arrive via email, portal, or fax. Administrators re-key data into policy admin system and validate against compliance rules manually.",
    desiredOutcome:
      "Automated policy lifecycle processing with document validation. Exception routing for non-standard changes. Consistent compliance checks on every transaction.",
    relatedAgentIds: ["ins-policy"],
  },
  {
    id: "uc-ins-pricing",
    slug: "insurance-pricing-model-inaccuracy",
    title: "Pricing models do not reflect current risk profiles",
    industry: "insurance",
    businessProblem:
      "Actuarial models lag behind market changes. Underpricing leads to portfolio losses; overpricing loses competitive quotes. Manual rate adjustments cannot keep pace with regional risk shifts.",
    scenario:
      "Auto insurance portfolio in three states. Loss ratios diverging from pricing assumptions after weather events and driving pattern changes.",
    affectedFunctions: ["Actuarial", "Underwriting", "Product management"],
    currentProcess:
      "Quarterly rate review cycles with actuarial team adjusting base rates. Regional underwriters apply discretionary discounts without systematic tracking.",
    desiredOutcome:
      "Dynamic risk scoring incorporating telematics, weather, and claims trends. Explainable pricing recommendations with portfolio impact analysis.",
    relatedAgentIds: ["ins-pricing", "ins-underwriting"],
  },
  {
    id: "uc-ins-sales",
    slug: "insurance-quote-generation-slow",
    title: "Quote generation takes too long to win new business",
    industry: "insurance",
    businessProblem:
      "Sales agents gather customer information manually and wait for underwriting review before presenting quotes. Prospects receive faster responses from digital-native competitors.",
    scenario:
      "Independent agent network submitting 800 quote requests weekly. Average quote turnaround is 48 hours for standard personal lines.",
    affectedFunctions: ["Sales", "Underwriting", "Distribution"],
    currentProcess:
      "Agent completes paper or portal application. Underwriting team reviews manually and returns quote via email. Revisions require another full cycle.",
    desiredOutcome:
      "Instant indicative quotes for standard risk profiles. Automated application validation. Underwriter review only for flagged cases.",
    relatedAgentIds: ["ins-sales", "ins-underwriting"],
  },
  {
    id: "uc-hc-coding",
    slug: "healthcare-revenue-cycle-coding-errors",
    title: "Medical coding errors cause revenue leakage and claim denials",
    industry: "healthcare",
    businessProblem:
      "Clinical documentation does not consistently translate to accurate billing codes. Coders review charts manually, missing revenue opportunities and triggering payer denials.",
    scenario:
      "Multi-specialty practice with 50 coders reviewing 4,000 encounters weekly. Denial rate on first submission exceeds 12%.",
    affectedFunctions: ["Revenue cycle", "Compliance", "Clinical operations"],
    currentProcess:
      "Coders read physician notes and assign ICD/CPT codes manually. Queries sent back to physicians for clarification delay billing cycles.",
    desiredOutcome:
      "AI-suggested codes from clinical documentation with coder validation. Pre-submission denial risk scoring. Reduced query volume to physicians.",
    relatedAgentIds: ["hc-coding", "hc-docs"],
  },
  {
    id: "uc-hc-cds",
    slug: "healthcare-clinical-decision-support-gaps",
    title: "Clinicians lack timely decision support at point of care",
    industry: "healthcare",
    businessProblem:
      "Evidence-based guidelines exist but are difficult to access during patient encounters. Clinical variation affects outcomes and increases liability exposure.",
    scenario:
      "Hospital medicine department with 80 physicians. Guideline adherence for sepsis protocol varies by 40% across units.",
    affectedFunctions: ["Clinical operations", "Quality", "Compliance"],
    currentProcess:
      "Physicians rely on memory and occasional reference to printed protocols. Quality team audits compliance retrospectively.",
    desiredOutcome:
      "Context-aware recommendations surfaced in EHR workflow. Alert fatigue minimized through relevance scoring. Physician override with documented rationale.",
    relatedAgentIds: ["hc-cds"],
  },
  {
    id: "uc-hc-chronic",
    slug: "healthcare-chronic-disease-management-gaps",
    title: "Chronic disease patients lack proactive care coordination",
    industry: "healthcare",
    businessProblem:
      "Patients with diabetes, heart failure, and COPD miss follow-up appointments and medication adherence targets. Care managers cannot monitor all at-risk patients manually.",
    scenario:
      "ACO managing 8,000 chronic disease patients. Only 30% complete recommended annual screenings on schedule.",
    affectedFunctions: ["Care management", "Primary care", "Population health"],
    currentProcess:
      "Care managers review patient lists monthly and attempt outreach by phone. No systematic monitoring of vitals, medication fills, or symptom reports between visits.",
    desiredOutcome:
      "Continuous monitoring of patient signals with prioritized outreach lists. Personalized care plan reminders. Escalation to care manager for deteriorating patients.",
    relatedAgentIds: ["hc-chronic", "hc-engagement"],
  },
  {
    id: "uc-hc-engagement",
    slug: "healthcare-patient-engagement-fragmented",
    title: "Patient communication is fragmented across channels",
    industry: "healthcare",
    businessProblem:
      "Appointment reminders, pre-visit instructions, and post-discharge follow-up are handled inconsistently. Patients miss appointments and readmission rates remain high.",
    scenario:
      "Health system with 200K active patients. No-show rate for specialist appointments is 18%. Post-discharge follow-up completed for only 40% of high-risk patients.",
    affectedFunctions: ["Patient access", "Care coordination", "Operations"],
    currentProcess:
      "Call center staff make reminder calls manually. Post-discharge instructions sent as paper documents with no follow-up tracking.",
    desiredOutcome:
      "Omnichannel patient engagement with personalized messaging. Automated pre-visit preparation and post-discharge monitoring. Escalation to clinical staff when needed.",
    relatedAgentIds: ["hc-engagement", "hc-triage"],
  },
  {
    id: "uc-hc-ops",
    slug: "healthcare-hospital-operations-inefficiency",
    title: "Hospital bed and staff allocation lacks real-time optimization",
    industry: "healthcare",
    businessProblem:
      "Bed assignments, discharge planning, and staff scheduling operate on delayed information. ED boarding times increase when inpatient capacity is poorly managed.",
    scenario:
      "400-bed hospital with average ED boarding time of 6 hours. Discharge planning begins too late in the patient stay.",
    affectedFunctions: ["Hospital operations", "Nursing", "Emergency medicine"],
    currentProcess:
      "Bed management via phone calls between units. Discharge planning initiated on day of expected discharge. Staffing based on historical averages.",
    desiredOutcome:
      "Predictive bed availability and discharge timing. Proactive staffing adjustments based on census forecasts. Reduced ED boarding through earlier discharge initiation.",
    relatedAgentIds: ["hc-ops"],
  },
  {
    id: "uc-fin-fraud",
    slug: "financial-services-real-time-fraud-gaps",
    title: "Real-time fraud detection misses evolving attack patterns",
    industry: "finance",
    businessProblem:
      "Rule-based fraud systems block legitimate transactions while missing sophisticated fraud schemes. Customer friction from false declines affects retention.",
    scenario:
      "Payment processor handling 2M transactions daily. Fraud losses increased 35% year-over-year despite rule set expansion.",
    affectedFunctions: ["Risk", "Operations", "Customer experience"],
    currentProcess:
      "Static rules engine scores transactions at authorization. Fraud analysts manually review blocked transactions and update rules quarterly.",
    desiredOutcome:
      "Adaptive fraud scoring with behavioral analysis. Reduced false positives through entity graph analysis. Real-time decisioning under 100ms latency.",
    relatedAgentIds: ["fin-fraud"],
  },
  {
    id: "uc-fin-kyc",
    slug: "financial-services-kyc-onboarding-delay",
    title: "Customer onboarding delayed by manual KYC verification",
    industry: "finance",
    businessProblem:
      "Identity verification and document validation require manual review for each new customer. Onboarding friction causes abandonment before account activation.",
    scenario:
      "Digital bank onboarding 5,000 new customers monthly. 30% of applications require manual document review adding 2–3 days to activation.",
    affectedFunctions: ["Compliance", "Operations", "Customer onboarding"],
    currentProcess:
      "Customer uploads ID and proof of address. Compliance analyst verifies documents manually against watchlists and internal policies.",
    desiredOutcome:
      "Automated document verification and identity matching. Risk-based routing — straight-through for low-risk, analyst review for exceptions. Audit trail for regulatory examination.",
    relatedAgentIds: ["fin-kyc", "fin-underwriting"],
  },
  {
    id: "uc-log-route",
    slug: "logistics-route-planning-manual",
    title: "Route planning cannot adapt to daily disruptions",
    industry: "logistics",
    businessProblem:
      "Fleet routes planned nightly do not account for traffic, weather, and last-minute order changes. Driver utilization remains below optimal levels.",
    scenario:
      "Last-mile delivery fleet of 200 vehicles. Planners spend 4 hours nightly on route creation. On-time delivery rate drops during peak season.",
    affectedFunctions: ["Transportation", "Operations", "Customer service"],
    currentProcess:
      "Dispatcher assigns routes based on experience and static zone maps. Re-routing on disruptions handled ad hoc via phone calls to drivers.",
    desiredOutcome:
      "Dynamic route optimization with real-time re-routing. Constraint-aware planning for vehicle capacity, time windows, and driver hours. Automated dispatch updates to driver apps.",
    relatedAgentIds: ["log-route"],
  },
  {
    id: "uc-log-warehouse",
    slug: "logistics-warehouse-task-allocation",
    title: "Warehouse picking and packing tasks are suboptimally assigned",
    industry: "logistics",
    businessProblem:
      "Pick paths and task assignments do not reflect real-time order priorities or worker locations. Peak periods create bottlenecks at packing stations.",
    scenario:
      "E-commerce fulfillment center processing 15,000 orders daily. Picking productivity varies 40% between shifts with identical order volumes.",
    affectedFunctions: ["Warehouse operations", "Fulfillment", "Labor management"],
    currentProcess:
      "WMS generates pick lists in batch sequence. Supervisors manually reassign workers during peak periods based on visual floor assessment.",
    desiredOutcome:
      "Dynamic task assignment optimized for pick path efficiency and order SLA. Real-time workload balancing across zones. Integration with WMS and labor management systems.",
    relatedAgentIds: ["log-warehouse"],
  },
  {
    id: "uc-log-visibility",
    slug: "logistics-shipment-visibility-gaps",
    title: "Customers and operations lack end-to-end shipment visibility",
    industry: "logistics",
    businessProblem:
      "Shipment status updates arrive from carriers with delay. Customer service teams cannot proactively notify about delays. Exception management is reactive.",
    scenario:
      "3PL provider managing 50,000 shipments monthly across 12 carrier networks. 25% of customer inquiries are status-related.",
    affectedFunctions: ["Customer service", "Operations", "Account management"],
    currentProcess:
      "Operations team checks carrier portals manually for status updates. Customer service looks up tracking numbers one at a time when customers call.",
    desiredOutcome:
      "Unified tracking across all carriers with proactive exception alerts. Automated customer notifications on delays. Operations dashboard for at-risk shipments.",
    relatedAgentIds: ["log-visibility"],
  },
  {
    id: "uc-log-procurement",
    slug: "logistics-procurement-forecast-mismatch",
    title: "Procurement orders do not align with actual demand signals",
    industry: "logistics",
    businessProblem:
      "Purchase orders based on historical averages miss demand shifts. Excess inventory accumulates for slow movers while fast movers stock out.",
    scenario:
      "Industrial distributor with 8,000 SKUs. Procurement team of 6 processes 400 POs weekly based on fixed reorder points.",
    affectedFunctions: ["Procurement", "Supply planning", "Finance"],
    currentProcess:
      "Monthly review of inventory levels against min/max thresholds. Emergency orders when stockouts reported by sales team.",
    desiredOutcome:
      "Demand-driven procurement recommendations with supplier lead time optimization. Automated PO generation with buyer approval thresholds.",
    relatedAgentIds: ["log-procurement", "log-forecast"],
  },
  {
    id: "uc-log-cs",
    slug: "logistics-customer-service-shipment-inquiries",
    title: "Logistics customer service overwhelmed by shipment inquiries",
    industry: "logistics",
    businessProblem:
      "Shippers and consignees contact support for delivery status, documentation, and exception resolution. Repetitive inquiries consume agent capacity.",
    scenario:
      "Freight forwarder with 30 support agents handling 2,000 tickets weekly. 55% are track-and-trace or document requests.",
    affectedFunctions: ["Customer service", "Operations"],
    currentProcess:
      "Agents log into TMS and carrier systems to retrieve status. Documentation requests processed manually with email attachments.",
    desiredOutcome:
      "Automated status responses via conversational interface. Self-service document retrieval. Agent escalation only for exceptions requiring judgment.",
    relatedAgentIds: ["log-cs", "log-visibility"],
  },
  {
    id: "uc-log-control-tower",
    slug: "logistics-control-tower-visibility",
    title: "Logistics operations lack unified exception management",
    industry: "logistics",
    businessProblem:
      "Transportation, warehousing, and customs teams manage exceptions in isolation. Leadership cannot see network-wide disruption impact in real time.",
    scenario:
      "Global logistics provider with operations across 8 countries. Port delays require manual coordination between 4 departments over 2–3 days.",
    affectedFunctions: ["Operations", "Executive leadership", "Customer service"],
    currentProcess:
      "Daily operations calls with status updates compiled manually from regional teams. Exception resolution tracked in email threads.",
    desiredOutcome:
      "Unified control tower with real-time KPI monitoring. Automated disruption detection and scenario simulation. Cross-functional action recommendations.",
    relatedAgentIds: ["log-control-tower"],
  },
  {
    id: "uc-dist-supplier",
    slug: "distribution-supplier-disruption-risk",
    title: "Supplier disruptions are detected too late to mitigate",
    industry: "distribution",
    businessProblem:
      "Procurement teams learn about supplier delays after orders are already late. No systematic monitoring of supplier performance or external risk signals.",
    scenario:
      "FMCG distributor relying on 200 active suppliers. Three major stockout events last year caused by supplier short-shipments discovered after the fact.",
    affectedFunctions: ["Procurement", "Supply chain", "Operations"],
    currentProcess:
      "Supplier scorecards updated quarterly. Disruption response initiated when warehouse reports missing deliveries.",
    desiredOutcome:
      "Continuous supplier risk scoring from performance data and external signals. Alternative sourcing recommendations before stockouts occur.",
    relatedAgentIds: ["dist-supplier-risk"],
  },
  {
    id: "uc-dist-returns",
    slug: "distribution-returns-processing-bottleneck",
    title: "Returns and claims processing creates reverse logistics bottlenecks",
    industry: "distribution",
    businessProblem:
      "Return authorization, condition assessment, and refund processing require manual review. Fraudulent returns and slow processing erode margin.",
    scenario:
      "Consumer goods distributor processing 3,000 returns weekly. Average processing time is 8 business days from receipt to refund.",
    affectedFunctions: ["Operations", "Customer service", "Finance"],
    currentProcess:
      "Returns team inspects items manually, checks purchase history, and approves or denies in case management system.",
    desiredOutcome:
      "Automated claim validation with image analysis. Optimized reverse logistics routing. Fraud flagging for manual review of high-risk cases.",
    relatedAgentIds: ["dist-returns"],
  },
  {
    id: "uc-retail-store-ops",
    slug: "retail-store-staff-task-allocation",
    title: "Store staff spend time on wrong tasks at wrong times",
    industry: "retail",
    businessProblem:
      "Task assignment based on checklists rather than real-time store conditions. Checkout lines grow during peak hours while staff perform low-priority tasks.",
    scenario:
      "Supermarket chain with 300 stores. Customer satisfaction scores drop during weekend peaks due to understaffed checkouts.",
    affectedFunctions: ["Store operations", "HR", "Customer experience"],
    currentProcess:
      "Store manager assigns daily task lists at shift start. Reactive reallocation when problems become visible on the floor.",
    desiredOutcome:
      "Real-time task prioritization based on footfall and transaction data. Dynamic staffing recommendations. Mobile task delivery to floor staff.",
    relatedAgentIds: ["retail-store-ops"],
  },
  {
    id: "uc-retail-loss",
    slug: "retail-shrinkage-monitoring-gaps",
    title: "Shrinkage from theft and errors detected too late",
    industry: "retail",
    businessProblem:
      "Loss prevention relies on periodic audits and manual CCTV review. Organized retail crime and scanning errors accumulate before detection.",
    scenario:
      "Retail chain with shrinkage rate of 2.1% of revenue. LP team of 15 covers 200 stores with monthly audit cycles.",
    affectedFunctions: ["Loss prevention", "Store operations", "Finance"],
    currentProcess:
      "Monthly inventory counts reveal discrepancies. LP investigators review CCTV footage after incidents are reported.",
    desiredOutcome:
      "Real-time transaction and behavior anomaly detection. Alert store management for immediate action. Pattern analysis across store network.",
    relatedAgentIds: ["retail-loss-prevention"],
  },
  {
    id: "uc-retail-personalization",
    slug: "retail-customer-personalization-generic",
    title: "Customer offers are generic across channels",
    industry: "retail",
    businessProblem:
      "Same promotions shown to all loyalty members regardless of purchase history. Missed upsell opportunities and low redemption rates on mass campaigns.",
    scenario:
      "Grocery retailer with 800K loyalty members. Email campaign redemption rate below 3%. In-store offers not personalized to shopping patterns.",
    affectedFunctions: ["Marketing", "E-commerce", "Store operations"],
    currentProcess:
      "Marketing team creates segment-level campaigns monthly. Store promotions applied uniformly across regions.",
    desiredOutcome:
      "Individual-level product recommendations and offers across app, email, and in-store screens. Real-time offer selection based on basket and history.",
    relatedAgentIds: ["retail-personalization", "retail-dynamic-pricing"],
  },
  {
    id: "uc-retail-category",
    slug: "retail-assortment-not-localized",
    title: "Product assortment is not optimized per store",
    industry: "retail",
    businessProblem:
      "National assortment plans ignore local demand patterns. Stores carry products that do not sell while missing high-demand local items.",
    scenario:
      "Retail chain with 150 stores across diverse demographics. Same core assortment in urban and suburban locations despite different demand profiles.",
    affectedFunctions: ["Category management", "Supply chain", "Store operations"],
    currentProcess:
      "Central category team sets assortment annually. Store managers request exceptions through formal process with long approval cycles.",
    desiredOutcome:
      "Data-driven localized assortment recommendations per store cluster. Shelf space optimization based on sales per square meter. Faster response to local trend shifts.",
    relatedAgentIds: ["retail-category-mgmt"],
  },
  {
    id: "uc-edu-tutor",
    slug: "education-personalized-learning-gaps",
    title: "Students do not receive personalized learning support at scale",
    industry: "education",
    businessProblem:
      "Instructors cannot adapt content pace and difficulty to individual student needs in large classes. Struggling students fall behind without targeted intervention.",
    scenario:
      "Online university course with 500 students per section. Instructor office hours serve fewer than 10% of students who need help.",
    affectedFunctions: ["Academic instruction", "Student success", "Curriculum"],
    currentProcess:
      "Same assignments and pacing for all students. Instructor identifies struggling students only after midterm assessments.",
    desiredOutcome:
      "Adaptive tutoring that adjusts to student performance. Targeted practice problems for knowledge gaps. Instructor dashboard highlighting students needing attention.",
    relatedAgentIds: ["edu-tutor"],
  },
  {
    id: "uc-edu-grading",
    slug: "education-instructor-grading-burden",
    title: "Instructor time consumed by grading instead of teaching",
    industry: "education",
    businessProblem:
      "Written assignments and assessments require hours of manual grading. Feedback to students is delayed, reducing learning impact.",
    scenario:
      "Department with 40 instructors each grading 200 submissions per course per semester. Average turnaround for essay feedback is 10 days.",
    affectedFunctions: ["Academic instruction", "Department administration"],
    currentProcess:
      "Instructors or TAs grade assignments manually using rubrics. Plagiarism checks run as separate step.",
    desiredOutcome:
      "Automated grading for structured assessments with instructor review of flagged submissions. Consistent rubric application. Faster feedback loops for students.",
    relatedAgentIds: ["edu-grading"],
  },
  {
    id: "uc-edu-advisor",
    slug: "education-advisor-caseload-overload",
    title: "Academic advisors cannot proactively support all students",
    industry: "education",
    businessProblem:
      "Advisor caseloads exceed capacity for proactive outreach. Students miss degree requirements and registration deadlines without early warning.",
    scenario:
      "University with advisor ratio of 1:350. Students discover graduation requirement gaps in final semester.",
    affectedFunctions: ["Academic advising", "Registrar", "Student success"],
    currentProcess:
      "Students schedule advising appointments reactively. Advisors manually check degree audit during meetings.",
    desiredOutcome:
      "Proactive alerts for degree progress issues and registration deadlines. AI-assisted advising prep with student history summary. Priority caseload for at-risk students.",
    relatedAgentIds: ["edu-advisor", "edu-retention"],
  },
  {
    id: "uc-edu-admissions",
    slug: "education-admissions-processing-volume",
    title: "Admissions processing cannot keep pace with application volume",
    industry: "education",
    businessProblem:
      "Application review requires manual evaluation of transcripts, essays, and supporting documents. Processing delays affect yield for admitted students.",
    scenario:
      "University receiving 25,000 undergraduate applications per cycle. Average review time per application exceeds 45 minutes.",
    affectedFunctions: ["Admissions", "Enrollment management"],
    currentProcess:
      "Admissions officers read each application manually, score against rubric, and enter decisions into system.",
    desiredOutcome:
      "Automated document extraction and initial scoring. Officer review focused on borderline and flagged applications. Faster decision communication to applicants.",
    relatedAgentIds: ["edu-admissions"],
  },
  {
    id: "uc-edu-curriculum",
    slug: "education-curriculum-development-slow",
    title: "Course and curriculum development cycles are too slow",
    industry: "education",
    businessProblem:
      "Updating course content to reflect industry changes requires months of faculty effort. Outdated materials reduce graduate employability.",
    scenario:
      "Professional certification program with 30 courses. Last full curriculum review was 3 years ago.",
    affectedFunctions: ["Curriculum development", "Academic leadership", "Industry relations"],
    currentProcess:
      "Faculty committees review and rewrite course materials annually on fixed schedule. Industry input collected through advisory board meetings.",
    desiredOutcome:
      "AI-assisted content gap analysis against industry competency frameworks. Draft module updates for faculty review. Accelerated alignment with market demands.",
    relatedAgentIds: ["edu-curriculum", "edu-content"],
  },
  {
    id: "uc-ecom-personalization",
    slug: "ecommerce-product-discovery-weak",
    title: "Online shoppers cannot find relevant products quickly",
    industry: "ecommerce",
    businessProblem:
      "Generic homepage and category pages fail to reflect individual preferences. Browse-to-purchase conversion lags despite high traffic.",
    scenario:
      "Fashion e-commerce site with 2M monthly visitors. Less than 2% add-to-cart rate from homepage sessions.",
    affectedFunctions: ["E-commerce", "Marketing", "Merchandising"],
    currentProcess:
      "Merchandising team manually curates homepage collections weekly. Personalization limited to recently viewed items.",
    desiredOutcome:
      "Real-time personalized product ranking based on behavior and purchase history. Dynamic homepage and category page composition.",
    relatedAgentIds: ["ecom-personalization"],
  },
  {
    id: "uc-ecom-pricing",
    slug: "ecommerce-competitive-pricing-lag",
    title: "Online pricing cannot respond to competitor moves",
    industry: "ecommerce",
    businessProblem:
      "Manual price updates lag behind competitor changes. Margin erodes on price-sensitive categories while overpricing reduces conversion on others.",
    scenario:
      "Electronics retailer with 10,000 SKUs. Pricing team updates 200 top SKUs weekly; remaining catalog reviewed monthly.",
    affectedFunctions: ["Pricing", "Merchandising", "Finance"],
    currentProcess:
      "Competitive price monitoring via third-party reports reviewed weekly. Price changes uploaded to commerce platform in batch.",
    desiredOutcome:
      "Automated competitive price monitoring with margin-guarded recommendations. Dynamic pricing for high-velocity SKUs.",
    relatedAgentIds: ["ecom-pricing"],
  },
  {
    id: "uc-ecom-search",
    slug: "ecommerce-search-relevance-poor",
    title: "Site search returns irrelevant results and zero-result queries",
    industry: "ecommerce",
    businessProblem:
      "Keyword search misses intent and synonym matches. Zero-result searches lead to immediate bounce. Search-driven revenue underperforms.",
    scenario:
      "Home goods retailer with 22% of searches returning zero results. Search conversion rate half of category browse rate.",
    affectedFunctions: ["E-commerce", "Merchandising", "Product data"],
    currentProcess:
      "Basic keyword matching against product titles and descriptions. Manual synonym dictionary maintained by merchandising team.",
    desiredOutcome:
      "Semantic search understanding customer intent. Query reformulation and product recommendation for zero-result queries. Search analytics for catalog gap identification.",
    relatedAgentIds: ["ecom-search"],
  },
];
