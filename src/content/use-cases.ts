import type { UseCase } from "@/lib/types";
import { additionalUseCases } from "./use-cases-extra";

const baseUseCases: UseCase[] = [
  {
    id: "uc-ins-claims",
    slug: "insurance-claims-processing-backlog",
    title: "Claims intake and settlement take too long",
    industry: "insurance",
    businessProblem:
      "Claims operations teams process high volumes of FNOL submissions across multiple channels. Manual document review, damage assessment, and coverage verification create bottlenecks. Adjusters spend most of their time on data entry rather than decision-making.",
    scenario:
      "A regional P&C carrier receives 8,000+ auto and property claims monthly. Simple claims with clear liability still require full adjuster review. Average cycle time exceeds two weeks.",
    affectedFunctions: ["Claims operations", "Underwriting support", "Customer service"],
    currentProcess:
      "Paper and digital submissions routed to shared services for classification. Adjusters manually review photos, policy documents, and repair estimates before approving settlement.",
    desiredOutcome:
      "Straight-through processing for low-complexity claims. Pre-populated adjuster workbench for exceptions. Consistent coverage decisions grounded in policy language.",
    relatedAgentIds: ["ins-claims", "ins-policy"],
  },
  {
    id: "uc-ins-underwriting",
    slug: "insurance-underwriting-inconsistency",
    title: "Underwriting decisions vary across teams and regions",
    industry: "insurance",
    businessProblem:
      "Risk assessment relies on manual review of applications, medical records, and external data. Underwriter capacity limits policy issuance speed. Decision quality varies between experienced and junior staff.",
    scenario:
      "Commercial lines underwriters review 200+ applications weekly. Each requires cross-referencing credit data, claims history, and industry-specific risk factors.",
    affectedFunctions: ["Underwriting", "Actuarial", "Policy administration"],
    currentProcess:
      "Application data entered into underwriting workbench. Underwriter pulls external reports manually, applies internal guidelines, and documents decision rationale in free text.",
    desiredOutcome:
      "Standardized risk scoring with explainable recommendations. Automatic flagging of high-risk applications for senior review. Faster policy issuance for standard cases.",
    relatedAgentIds: ["ins-underwriting", "ins-pricing"],
  },
  {
    id: "uc-ins-fraud",
    slug: "insurance-fraud-detection-at-scale",
    title: "Fraud patterns are detected too late in the claims cycle",
    industry: "insurance",
    businessProblem:
      "Rule-based fraud detection generates high false positive rates. Investigators cannot keep pace with claim volume. Organized fraud schemes spanning multiple policies are difficult to identify manually.",
    scenario:
      "SIU team reviews flagged claims after initial payment authorization. By the time complex fraud rings are identified, significant losses have already occurred.",
    affectedFunctions: ["Special investigations", "Claims", "Compliance"],
    currentProcess:
      "Transaction rules engine flags suspicious claims. Analysts manually review flagged cases, pull related claim history, and decide whether to escalate for field investigation.",
    desiredOutcome:
      "Pre-payment fraud scoring using network analysis. Prioritized investigation queue with explainable risk factors. Reduced false positives to focus investigator time.",
    relatedAgentIds: ["ins-fraud"],
  },
  {
    id: "uc-hc-documentation",
    slug: "healthcare-clinician-documentation-burden",
    title: "Physicians spend more time on documentation than patient care",
    industry: "healthcare",
    businessProblem:
      "Clinical documentation requirements consume hours of physician time daily. Notes are incomplete or inconsistent, affecting coding accuracy and revenue cycle performance. Clinician burnout is a direct operational risk.",
    scenario:
      "Hospital medicine group with 120 physicians. Average documentation time exceeds two hours per physician per day outside of patient encounters.",
    affectedFunctions: ["Clinical operations", "Revenue cycle", "Compliance"],
    currentProcess:
      "Physicians dictate or type notes into EHR after encounters. Medical scribes assist in some departments but cost scales linearly with volume.",
    desiredOutcome:
      "Ambient capture of encounters with structured note generation. Physician review and sign-off before record entry. Improved coding completeness without added administrative headcount.",
    relatedAgentIds: ["hc-docs", "hc-coding"],
  },
  {
    id: "uc-hc-triage",
    slug: "healthcare-patient-triage-routing",
    title: "Emergency departments cannot efficiently route patient acuity",
    industry: "healthcare",
    businessProblem:
      "Patients with non-urgent conditions occupy ED capacity. Triage nurses apply protocols manually under time pressure. Inappropriate care level routing increases wait times for urgent cases.",
    scenario:
      "Urban ED with 180 daily visits. 30% of cases could be handled at lower acuity settings but lack structured pre-visit assessment.",
    affectedFunctions: ["Emergency medicine", "Primary care", "Patient access"],
    currentProcess:
      "Phone and walk-in triage by nursing staff using paper or EHR-based protocols. No systematic pre-visit symptom assessment for scheduled appointments.",
    desiredOutcome:
      "Structured symptom assessment before visit. Routing recommendations to appropriate care setting. Reduced ED overcrowding for non-urgent presentations.",
    relatedAgentIds: ["hc-triage", "hc-engagement"],
  },
  {
    id: "uc-fin-aml",
    slug: "financial-services-aml-monitoring-volume",
    title: "AML alert volumes exceed investigation team capacity",
    industry: "finance",
    businessProblem:
      "Transaction monitoring systems generate alerts faster than compliance teams can investigate. High false positive rates consume analyst time. Regulatory reporting deadlines create operational pressure.",
    scenario:
      "Mid-size bank processes 500K daily transactions. TM system generates 2,000+ alerts monthly with investigation backlog growing quarter over quarter.",
    affectedFunctions: ["Compliance", "Financial crime", "Operations"],
    currentProcess:
      "Rule-based transaction monitoring flags suspicious activity. Analysts manually review alerts, trace transaction chains, and prepare SAR filings for confirmed cases.",
    desiredOutcome:
      "Reduced false positives through graph-based pattern detection. Prioritized investigation queue. Automated case documentation for regulatory audit trails.",
    relatedAgentIds: ["fin-aml", "fin-kyc"],
  },
  {
    id: "uc-fin-underwriting",
    slug: "loan-underwriting-document-bottleneck",
    title: "Loan approval cycles are blocked by manual document review",
    industry: "finance",
    businessProblem:
      "Credit decisions require extraction and validation of data from bank statements, tax forms, and income documents. Underwriters re-key information between systems. Cycle times affect borrower experience and competitive positioning.",
    scenario:
      "Consumer lending operation processing 1,200 applications monthly. Document verification adds 3–5 business days to average approval time.",
    affectedFunctions: ["Credit underwriting", "Operations", "Customer onboarding"],
    currentProcess:
      "Applicant uploads documents via portal. Operations team manually extracts fields, validates against application data, and routes to underwriter with summary notes.",
    desiredOutcome:
      "Automated document extraction and validation. Consistent credit scoring with exception routing to underwriters. Audit trail for regulatory compliance.",
    relatedAgentIds: ["fin-underwriting", "fin-kyc"],
  },
  {
    id: "uc-log-forecast",
    slug: "supply-chain-demand-forecasting-accuracy",
    title: "Demand forecasts do not reflect market volatility",
    industry: "logistics",
    businessProblem:
      "Planning teams rely on spreadsheet-based forecasting that misses promotional spikes, weather impacts, and supply disruptions. Excess inventory ties up working capital; stockouts cause service failures.",
    scenario:
      "Consumer goods distributor managing 15,000 SKUs across four regional warehouses. Forecast accuracy below 70% for promotional periods.",
    affectedFunctions: ["Supply planning", "Procurement", "Finance"],
    currentProcess:
      "Monthly S&OP cycle with statistical forecasts adjusted manually by planners. Replenishment orders generated weekly based on static safety stock rules.",
    desiredOutcome:
      "Probabilistic demand sensing with explainable drivers. Dynamic safety stock recommendations. Human approval for high-impact allocation changes.",
    relatedAgentIds: ["log-forecast", "dist-replenishment"],
  },
  {
    id: "uc-dist-replenishment",
    slug: "distribution-autonomous-replenishment",
    title: "Manual replenishment cannot keep pace with store-level demand",
    industry: "distribution",
    businessProblem:
      "Planners manually create purchase orders based on periodic reviews. Fast-moving SKUs stock out between review cycles. Administrative effort scales linearly with SKU count and store network size.",
    scenario:
      "FMCG distributor serving 2,000 retail outlets. Replenishment planning team of 12 handles 25,000 active SKUs with weekly planning cycles.",
    affectedFunctions: ["Demand planning", "Procurement", "Customer service"],
    currentProcess:
      "Weekly review of stock levels against fixed reorder points. Emergency orders triggered ad hoc when store managers report stockouts.",
    desiredOutcome:
      "Continuous monitoring of stock levels with autonomous PO generation. Planner oversight via conversational interface for exception queries. Improved service levels without proportional headcount increase.",
    relatedAgentIds: ["dist-replenishment", "log-forecast"],
  },
  {
    id: "uc-dist-control-tower",
    slug: "distribution-supply-chain-visibility-gaps",
    title: "Supply chain decisions happen in functional silos",
    industry: "distribution",
    businessProblem:
      "Production, distribution, and retail teams operate with separate data views. Disruptions take days to surface and resolve. Leadership lacks a single source of truth for end-to-end supply chain status.",
    scenario:
      "Multi-national FMCG company with ERP, WMS, and TMS systems that do not provide unified visibility. Supply chain disruptions require manual coordination across three departments.",
    affectedFunctions: ["Supply chain management", "Operations", "Executive leadership"],
    currentProcess:
      "Weekly supply chain review meetings with manually compiled status reports. Exception handling via email chains between functional teams.",
    desiredOutcome:
      "Real-time end-to-end visibility across systems. Early risk detection with scenario simulation. Conversational access to supply chain status for decision-makers.",
    relatedAgentIds: ["dist-control-tower", "dist-supplier-risk"],
  },
  {
    id: "uc-retail-shelf",
    slug: "retail-shelf-availability-gaps",
    title: "Out-of-stocks on shelf despite warehouse inventory",
    industry: "retail",
    businessProblem:
      "Products exist in backroom storage but remain off the shelf. Planogram compliance is checked manually. Staff time spent on shelf audits reduces customer-facing availability.",
    scenario:
      "Supermarket chain with 400 stores. Estimated 8% of shelf positions empty during peak hours despite adequate warehouse stock.",
    affectedFunctions: ["Store operations", "Category management", "Supply chain"],
    currentProcess:
      "Staff walk aisles on scheduled audit rounds. Out-of-stock reports logged manually and communicated to replenishment team with delay.",
    desiredOutcome:
      "Computer vision detection of shelf gaps in near real time. Automatic restocking tasks to store staff mobile apps. Feedback loop to distribution for auto-refill triggers.",
    relatedAgentIds: ["retail-shelf-intelligence", "dist-replenishment"],
  },
  {
    id: "uc-retail-pricing",
    slug: "retail-dynamic-pricing-response-lag",
    title: "Pricing and promotions cannot respond to market changes quickly",
    industry: "retail",
    businessProblem:
      "Competitor price changes take days to reflect in store pricing. Blanket promotional discounts erode margin on items that would sell at full price. Electronic shelf label updates require manual intervention.",
    scenario:
      "Grocery retailer with 1M+ loyalty members. Promotional planning cycle is weekly; competitor price monitoring is daily at best.",
    affectedFunctions: ["Pricing", "Marketing", "Category management"],
    currentProcess:
      "Category managers set prices and promotions in planning system. Price changes batch-uploaded to POS and shelf labels on scheduled update windows.",
    desiredOutcome:
      "Demand- and competition-aware pricing with guardrails. Automatic ESL and app price updates. Promotion ROI tracking per SKU and store cluster.",
    relatedAgentIds: ["retail-dynamic-pricing", "retail-category-mgmt"],
  },
  {
    id: "uc-retail-fresh",
    slug: "retail-perishable-waste-management",
    title: "Fresh category waste erodes margin and customer trust",
    industry: "retail",
    businessProblem:
      "Fresh and perishable ordering does not account for shelf-life decay curves. Markdown decisions happen too late. Over-ordering leads to waste; under-ordering leads to empty shelves.",
    scenario:
      "Supermarket fresh category (bakery, meat, produce) accounts for 15% of revenue but 40% of shrinkage. No systematic dynamic markdown process.",
    affectedFunctions: ["Fresh category management", "Store operations", "Supply planning"],
    currentProcess:
      "Fixed order quantities based on historical averages. End-of-day markdowns applied manually by department managers based on visual inspection.",
    desiredOutcome:
      "Expiry-aware demand sensing that models freshness lifecycle. Automated markdown triggers as expiry approaches. Reduced waste while maintaining shelf availability.",
    relatedAgentIds: ["retail-fresh-perishables", "dist-replenishment"],
  },
  {
    id: "uc-edu-retention",
    slug: "education-student-retention-early-warning",
    title: "At-risk students are identified too late in the semester",
    industry: "education",
    businessProblem:
      "Advisor teams cannot monitor engagement signals across large student populations. Intervention happens reactively after grades decline. Retention metrics directly affect institutional funding.",
    scenario:
      "Public university with 22,000 undergraduates and advisor ratio of 1:400. Dropout risk identified primarily at midterm grade reporting.",
    affectedFunctions: ["Student success", "Academic advising", "Enrollment management"],
    currentProcess:
      "Advisors review grade reports and attendance flags at fixed intervals. Outreach to struggling students is manual and inconsistent across departments.",
    desiredOutcome:
      "Continuous monitoring of academic and engagement indicators. Early alerts to advisors with recommended intervention paths. Prioritized caseload for highest-risk students.",
    relatedAgentIds: ["edu-retention", "edu-advisor"],
  },
  {
    id: "uc-ecom-support",
    slug: "ecommerce-peak-season-support-volume",
    title: "Customer support cannot scale during peak commerce periods",
    industry: "ecommerce",
    businessProblem:
      "Order status, return, and product inquiry volumes spike during promotional periods. Support teams handle repetitive queries manually. Response time SLAs degrade when volume exceeds capacity.",
    scenario:
      "Online retailer processing 3x normal ticket volume during holiday season. 60% of inquiries are order status or return policy questions with deterministic answers.",
    affectedFunctions: ["Customer support", "Operations", "E-commerce"],
    currentProcess:
      "Tickets routed to agents who look up order status in OMS, check return eligibility against policy documents, and compose responses manually.",
    desiredOutcome:
      "Automated resolution of standard inquiries with OMS integration. Policy-grounded responses via knowledge retrieval. Escalation to human agents for exceptions only.",
    relatedAgentIds: ["ecom-support", "ecom-personalization"],
  },
  {
    id: "uc-manufacturing-placeholder",
    slug: "manufacturing-predictive-maintenance",
    title: "Unplanned equipment downtime disrupts production schedules",
    industry: "manufacturing",
    businessProblem:
      "Maintenance schedules follow fixed intervals rather than actual equipment condition. Unplanned failures cause production line stops, missed delivery commitments, and emergency repair costs.",
    scenario:
      "Discrete manufacturing plant with 200+ production assets. Average unplanned downtime events cost 4–8 hours of lost production per incident.",
    affectedFunctions: ["Maintenance", "Production planning", "Quality"],
    currentProcess:
      "Preventive maintenance on calendar schedule. Vibration and temperature data collected manually during inspection rounds. Failure analysis post-incident.",
    desiredOutcome:
      "Sensor-based condition monitoring with failure prediction. Maintenance work orders prioritized by risk score. Integration with production scheduling to minimize disruption.",
    relatedAgentIds: [],
  },
];

export const useCases: UseCase[] = [...baseUseCases, ...additionalUseCases];

export function getUseCaseBySlug(slug: string): UseCase | undefined {
  return useCases.find((u) => u.slug === slug);
}

export function getUseCasesByIndustry(industry: string): UseCase[] {
  return useCases.filter((u) => u.industry === industry);
}
