import type { Agent } from "@/lib/types";
import { distributionRetailAgents } from "./agents-distribution-retail";

const coreAgents: Agent[] = [
  // ─── INSURANCE ───
  {
    id: "ins-claims",
    slug: "ai-claims-processing-agent",
    name: "AI Claims Processing Agent",
    industry: "insurance",
    function: "ops",
    maturity: "semi-autonomous",
    description:
      "Automates the insurance claims lifecycle from submission through settlement. The agent ingests claim forms, supporting documents, photos, and policy data, then routes decisions through a human-in-the-loop workflow for complex cases.",
    businessPains: [
      "Slow claims processing and settlement cycles",
      "High operational costs in claims handling",
      "Large volumes of manual reviews and approvals",
      "Long payout wait times affecting customer experience",
    ],
    dataSources:
      "Insurance claims, damage photos, videos, policy data, claims history, repair estimates, adjuster reports, customer communications",
    technologies: [
      "Computer Vision",
      "Document Intelligence",
      "LLM",
      "Claims Automation Engines",
      "Workflow Orchestration",
    ],
    actions:
      "Validates claims, analyzes documents and images, assesses damages, verifies policy coverage, recommends settlement amounts, initiates payment workflows, escalates complex cases",
    qualityImpact: [
      "Faster and more consistent claims resolution",
      "Improved customer satisfaction and trust",
      "Enhanced decision quality across adjusters",
      "Reduced manual workload for operations teams",
    ],
    quantityMetrics: [
      { label: "Claims processing time", value: "↓ 60–80%" },
      { label: "Operating costs", value: "↓ 30–50%" },
      { label: "Payout speed", value: "↑ 3–5×" },
      { label: "Adjuster productivity", value: "↑ 40–70%" },
    ],
    examples: ["Allianz", "Lemonade", "AXA"],
    featured: true,
  },
  {
    id: "ins-underwriting",
    slug: "ai-underwriting-agent",
    name: "AI Underwriting Agent",
    industry: "insurance",
    function: "analytics",
    maturity: "assisted",
    description:
      "Underwriting assistant that evaluates risk from customer profiles, medical records, claims history, and external data sources. Recommends policy terms and flags cases requiring manual review.",
    businessPains: [
      "Slow underwriting processes",
      "Inconsistent underwriting decisions",
      "Limited scalability of underwriting operations",
      "Delayed policy issuance and onboarding",
    ],
    dataSources:
      "Customer applications, medical records, credit data, claims history, telematics, property information, third-party data",
    technologies: [
      "Predictive Analytics",
      "Risk Scoring Models",
      "Machine Learning",
      "Knowledge Graphs",
      "Decision Intelligence",
    ],
    actions:
      "Evaluates risk, calculates loss probabilities, recommends policy terms, identifies high-risk applicants, determines manual review needs",
    qualityImpact: [
      "More accurate and consistent risk assessments",
      "Faster underwriting decisions",
      "Enhanced underwriting efficiency at scale",
    ],
    quantityMetrics: [
      { label: "Underwriting cycle time", value: "↓ 50–80%" },
      { label: "Risk assessment accuracy", value: "↑ 20–40%" },
      { label: "Underwriter productivity", value: "↑ 30–60%" },
    ],
    examples: ["Zurich Insurance", "Prudential", "MetLife"],
    featured: true,
  },
  {
    id: "ins-fraud",
    slug: "ai-fraud-detection-agent",
    name: "AI Fraud Detection Agent",
    industry: "insurance",
    function: "analytics",
    maturity: "semi-autonomous",
    description:
      "Fraud prevention agent analyzing claims, transactions, and network relationships to identify suspicious activities before claims are paid. Uses graph analytics for organized fraud scheme detection.",
    businessPains: [
      "Significant financial losses from fraud",
      "Difficulty identifying organized fraud schemes",
      "High costs of fraud investigations",
      "Limited ability to detect complex patterns manually",
    ],
    dataSources:
      "Claims history, transaction records, customer profiles, documents, images, social network relationships, behavioral data",
    technologies: [
      "Anomaly Detection",
      "Graph Analytics",
      "Machine Learning",
      "Computer Vision",
      "Behavioral Analytics",
    ],
    actions:
      "Detects suspicious patterns, calculates fraud risk scores, flags potentially fraudulent claims, initiates investigations, provides alert explanations",
    qualityImpact: [
      "More effective fraud prevention",
      "Reduced financial losses",
      "Better allocation of investigative resources",
    ],
    quantityMetrics: [
      { label: "Fraud detection rates", value: "↑ 30–70%" },
      { label: "Fraud-related losses", value: "↓ 20–50%" },
      { label: "Investigation time", value: "↓ 30–60%" },
    ],
    examples: ["Allstate", "State Farm", "AXA"],
  },
  {
    id: "ins-cs",
    slug: "ai-insurance-customer-service-agent",
    name: "AI Customer Service Agent",
    industry: "insurance",
    function: "support",
    maturity: "semi-autonomous",
    description:
      "Conversational assistant for policyholders across web, mobile, chat, and voice. Handles policy inquiries, claim status, renewals, and service requests with RAG-grounded responses.",
    businessPains: [
      "High volumes of customer inquiries",
      "Overloaded contact centers",
      "Need for 24/7 support availability",
      "Rising customer service costs",
    ],
    dataSources:
      "CRM data, policy information, claims records, interaction history, product catalogs, knowledge bases",
    technologies: [
      "Conversational AI",
      "LLM",
      "RAG",
      "Knowledge Assistants",
      "Workflow Automation",
    ],
    actions:
      "Answers inquiries, provides policy information, tracks claim status, processes service requests, escalates complex issues",
    qualityImpact: [
      "Faster and more personalized service",
      "Consistent service quality across channels",
      "Reduced workload for contact center teams",
    ],
    quantityMetrics: [
      { label: "Response times", value: "↓ 70–95%" },
      { label: "Contact center workload", value: "↓ 30–60%" },
      { label: "Customer satisfaction", value: "↑ 15–30%" },
    ],
    examples: ["Progressive", "USAA", "Aviva"],
  },
  {
    id: "ins-policy",
    slug: "ai-policy-administration-agent",
    name: "AI Policy Administration Agent",
    industry: "insurance",
    function: "ops",
    maturity: "semi-autonomous",
    description:
      "Operations agent automating policy creation, issuance, renewal, modification, and cancellation across the insurance value chain.",
    businessPains: [
      "High volumes of administrative work",
      "Manual policy processing and updates",
      "Data entry errors and inconsistencies",
      "Rising administrative operating costs",
    ],
    dataSources:
      "Policy records, customer documents, CRM data, payment information, policy change history, compliance documentation",
    technologies: [
      "Document Intelligence",
      "Workflow Automation",
      "LLM",
      "Process Mining",
      "Business Rules Engines",
    ],
    actions:
      "Creates policies, processes renewals, manages changes, updates records, validates documentation, generates notifications",
    qualityImpact: [
      "Faster policy servicing",
      "Reduced operational errors",
      "Higher compliance consistency",
    ],
    quantityMetrics: [
      { label: "Administrative costs", value: "↓ 20–50%" },
      { label: "Policy change processing", value: "↓ 60–80%" },
      { label: "Processing errors", value: "↓ 30–70%" },
    ],
    examples: ["Generali", "Aviva", "AIG"],
  },
  {
    id: "ins-pricing",
    slug: "ai-risk-assessment-pricing-agent",
    name: "AI Risk Assessment & Pricing Agent",
    industry: "insurance",
    function: "analytics",
    maturity: "assisted",
    description:
      "Analytics agent evaluating customer, property, vehicle, and behavioral risk factors to optimize insurance pricing and portfolio performance.",
    businessPains: [
      "Inaccurate pricing models",
      "Profitability losses from poor risk assessment",
      "Pressure to improve underwriting margins",
    ],
    dataSources:
      "Claims history, customer profiles, telematics, weather, geospatial data, actuarial datasets, market intelligence",
    technologies: [
      "Predictive Analytics",
      "Actuarial Models",
      "Machine Learning",
      "Risk Intelligence Platforms",
    ],
    actions:
      "Calculates premiums, evaluates risk profiles, models loss scenarios, optimizes pricing strategies, recommends underwriting adjustments",
    qualityImpact: [
      "More accurate pricing and risk segmentation",
      "Improved portfolio profitability",
      "Better market responsiveness",
    ],
    quantityMetrics: [
      { label: "Risk assessment accuracy", value: "↑ 20–40%" },
      { label: "Loss Ratio", value: "↓ 5–15%" },
      { label: "Portfolio profitability", value: "↑ 10–20%" },
    ],
    examples: ["Swiss Re", "Munich Re", "Travelers"],
  },
  {
    id: "ins-sales",
    slug: "ai-insurance-sales-agent",
    name: "AI Insurance Sales & Personalization Agent",
    industry: "insurance",
    function: "sales",
    maturity: "assisted",
    description:
      "Sales agent analyzing customer behavior, life events, and engagement patterns to generate personalized offers and support cross-selling.",
    businessPains: [
      "Low sales conversion rates",
      "High customer churn rates",
      "Missed cross-sell and upsell opportunities",
    ],
    dataSources:
      "Customer profiles, purchase history, interaction data, life-event information, CRM, marketing data",
    technologies: [
      "Recommendation Engines",
      "Customer Analytics",
      "LLM",
      "Predictive Models",
      "Next Best Action Systems",
    ],
    actions:
      "Generates personalized offers, recommends products, identifies churn risks, supports sales agents, prioritizes leads",
    qualityImpact: [
      "More relevant customer engagement",
      "Higher customer loyalty and retention",
      "Increased revenue across the lifecycle",
    ],
    quantityMetrics: [
      { label: "Sales conversion", value: "↑ 15–35%" },
      { label: "Customer retention", value: "↑ 10–25%" },
      { label: "Cross-sell revenue", value: "↑ 15–30%" },
    ],
    examples: ["Prudential", "MetLife", "Zurich Insurance"],
  },

  // ─── HEALTHCARE ───
  {
    id: "hc-docs",
    slug: "ai-clinical-documentation-agent",
    name: "AI Clinical Documentation Agent",
    industry: "healthcare",
    function: "ops",
    maturity: "assisted",
    description:
      "Clinical assistant capturing and structuring physician-patient conversations, clinical notes, and discharge summaries. Reduces documentation burden while maintaining compliance.",
    businessPains: [
      "Excessive physician time on documentation",
      "Clinician burnout from administrative work",
      "Incomplete or inconsistent medical records",
      "High costs of medical scribes",
    ],
    dataSources:
      "EHR, physician notes, patient encounters, medical transcripts, lab results, imaging reports, clinical guidelines",
    technologies: [
      "LLM",
      "Medical NLP",
      "Speech-to-Text",
      "Clinical Documentation Intelligence",
      "Medical Knowledge Graphs",
    ],
    actions:
      "Generates clinical notes, summarizes encounters, updates EHR records, prepares discharge summaries, extracts key medical information",
    qualityImpact: [
      "Reduced clinician administrative burden",
      "Improved documentation quality and completeness",
      "More time for direct patient care",
    ],
    quantityMetrics: [
      { label: "Documentation time", value: "↓ 50–80%" },
      { label: "Physician productivity", value: "↑ 20–40%" },
      { label: "Clinician burnout", value: "↓ significantly" },
    ],
    examples: ["Microsoft Dragon Copilot", "Nuance DAX", "Suki AI"],
    featured: true,
  },
  {
    id: "hc-engagement",
    slug: "ai-patient-engagement-agent",
    name: "AI Patient Engagement & Virtual Care Agent",
    industry: "healthcare",
    function: "support",
    maturity: "semi-autonomous",
    description:
      "Healthcare assistant supporting patients with health education, appointment reminders, medication guidance, and follow-up instructions across digital channels.",
    businessPains: [
      "Limited patient engagement between visits",
      "High readmission rates",
      "Resource-intensive patient outreach",
      "Fragmented care coordination",
    ],
    dataSources:
      "Patient records, care plans, appointment schedules, medication data, health education content, interaction history",
    technologies: [
      "Conversational AI",
      "LLM",
      "RAG",
      "Care Coordination Platforms",
      "Workflow Automation",
    ],
    actions:
      "Answers health questions, sends reminders, provides medication guidance, coordinates follow-ups, escalates urgent cases",
    qualityImpact: [
      "Improved patient engagement and adherence",
      "Better care continuity between visits",
      "Reduced readmission rates",
    ],
    quantityMetrics: [
      { label: "Patient engagement", value: "↑ 25–50%" },
      { label: "Readmission rates", value: "↓ 10–20%" },
      { label: "Patient satisfaction", value: "↑ 15–30%" },
    ],
    examples: ["Mayo Clinic Virtual Assistant", "Ada Health", "Babylon Health"],
  },
  {
    id: "hc-coding",
    slug: "ai-medical-coding-agent",
    name: "AI Medical Coding & Revenue Cycle Agent",
    industry: "healthcare",
    function: "ops",
    maturity: "semi-autonomous",
    description:
      "Revenue cycle assistant automating medical coding, claims preparation, billing validation, and denial management.",
    businessPains: [
      "Manual coding and billing processes",
      "High claim denial rates",
      "Revenue leakage from coding errors",
      "Slow reimbursement cycles",
    ],
    dataSources:
      "Clinical documentation, ICD/CPT codes, billing records, payer rules, denial history, charge master data",
    technologies: [
      "Medical NLP",
      "Document Intelligence",
      "LLM",
      "Revenue Cycle Automation",
      "Rules Engines",
    ],
    actions:
      "Assigns medical codes, validates claims, optimizes reimbursement, manages denials, generates billing reports",
    qualityImpact: [
      "Improved coding accuracy and compliance",
      "Faster reimbursement processing",
      "Reduced revenue leakage",
    ],
    quantityMetrics: [
      { label: "Coding accuracy", value: "↑ 15–30%" },
      { label: "Denial rates", value: "↓ 20–40%" },
      { label: "Billing cycle times", value: "↓ 30–50%" },
    ],
    examples: ["Optum", "3M Health Information Systems", "Athenahealth"],
  },
  {
    id: "hc-cds",
    slug: "ai-clinical-decision-support-agent",
    name: "AI Clinical Decision Support Agent",
    industry: "healthcare",
    function: "analytics",
    maturity: "assisted",
    description:
      "Clinical assistant analyzing patient information, medical literature, and guidelines to support diagnosis and evidence-based treatment planning.",
    businessPains: [
      "Growing complexity of medical knowledge",
      "Diagnostic variability across providers",
      "Time constraints limiting evidence review",
      "Risk of medical errors",
    ],
    dataSources:
      "Patient records, lab results, imaging, medical literature, clinical guidelines, treatment outcomes",
    technologies: [
      "LLM",
      "Medical NLP",
      "RAG",
      "Clinical Knowledge Graphs",
      "Evidence-Based Medicine Engines",
    ],
    actions:
      "Analyzes patient data, suggests diagnoses, recommends treatments, flags drug interactions, cites evidence sources",
    qualityImpact: [
      "More consistent clinical decisions",
      "Reduced diagnostic errors",
      "Better alignment with evidence-based guidelines",
    ],
    quantityMetrics: [
      { label: "Diagnostic accuracy", value: "↑ 10–25%" },
      { label: "Treatment adherence", value: "↑ 15–30%" },
      { label: "Medical errors", value: "↓ significantly" },
    ],
    examples: ["Mayo Clinic", "Cleveland Clinic"],
    featured: true,
  },
  {
    id: "hc-triage",
    slug: "ai-patient-triage-agent",
    name: "AI Patient Triage Agent",
    industry: "healthcare",
    function: "support",
    maturity: "semi-autonomous",
    description:
      "Triage assistant evaluating symptoms, medical history, and risk factors to determine care urgency and route patients to appropriate care levels.",
    businessPains: [
      "Overloaded emergency departments",
      "Inappropriate care level routing",
      "Long patient wait times",
      "Staff burnout from triage volume",
    ],
    dataSources:
      "Patient symptoms, medical history, vital signs, triage protocols, facility capacity data",
    technologies: [
      "Medical NLP",
      "Symptom Checkers",
      "Risk Scoring Models",
      "LLM",
      "Clinical Decision Trees",
    ],
    actions:
      "Assesses symptom severity, recommends care level, routes to appropriate facility, prioritizes urgent cases, provides interim guidance",
    qualityImpact: [
      "More appropriate care routing",
      "Reduced ED overcrowding",
      "Faster access for urgent cases",
    ],
    quantityMetrics: [
      { label: "Triage accuracy", value: "↑ 20–40%" },
      { label: "ED utilization", value: "↓ 10–25%" },
      { label: "Wait times", value: "↓ significantly" },
    ],
    examples: ["Ada Health", "Infermedica", "Healthily"],
  },
  {
    id: "hc-chronic",
    slug: "ai-care-management-agent",
    name: "AI Care Management & Chronic Disease Agent",
    industry: "healthcare",
    function: "analytics",
    maturity: "semi-autonomous",
    description:
      "Care management platform monitoring patients with chronic conditions, predicting health risks, and recommending interventions for long-term outcomes.",
    businessPains: [
      "Rising prevalence of chronic diseases",
      "Fragmented care coordination",
      "Reactive rather than proactive care models",
      "High costs of preventable admissions",
    ],
    dataSources:
      "Patient vitals, medication adherence, lab results, wearable data, care plans, population health metrics",
    technologies: [
      "Predictive Analytics",
      "Remote Patient Monitoring",
      "LLM",
      "Care Coordination Platforms",
      "Risk Stratification Models",
    ],
    actions:
      "Monitors patient health, predicts deterioration risks, recommends interventions, coordinates care teams, tracks outcomes",
    qualityImpact: [
      "Proactive chronic disease management",
      "Better patient outcomes",
      "Improved care team coordination",
    ],
    quantityMetrics: [
      { label: "Hospital readmissions", value: "↓ 15–30%" },
      { label: "Care plan adherence", value: "↑ 20–40%" },
      { label: "Preventable admissions", value: "↓ 10–25%" },
    ],
    examples: ["Teladoc Health", "Philips HealthSuite", "Livongo"],
  },
  {
    id: "hc-ops",
    slug: "ai-healthcare-operations-agent",
    name: "AI Healthcare Operations & Scheduling Agent",
    industry: "healthcare",
    function: "ops",
    maturity: "semi-autonomous",
    description:
      "Operations agent optimizing appointment scheduling, staff allocation, resource utilization, and patient flow across healthcare facilities.",
    businessPains: [
      "Inefficient scheduling processes",
      "Underutilized clinical resources",
      "Long patient wait times",
      "Staff scheduling complexity",
    ],
    dataSources:
      "Appointment data, staff schedules, room utilization, patient flow metrics, historical demand patterns",
    technologies: [
      "Optimization Algorithms",
      "Predictive Analytics",
      "Digital Twin Models",
      "Workflow Automation",
    ],
    actions:
      "Optimizes schedules, allocates staff, manages room utilization, predicts demand, reduces patient wait times",
    qualityImpact: [
      "Better resource utilization",
      "Reduced patient wait times",
      "Improved staff satisfaction",
    ],
    quantityMetrics: [
      { label: "Resource utilization", value: "↑ 15–30%" },
      { label: "Patient wait times", value: "↓ 20–40%" },
      { label: "No-show rates", value: "↓ 10–25%" },
    ],
    examples: ["Epic Systems", "Cerner", "Philips"],
  },

  // ─── EDUCATION ───
  {
    id: "edu-tutor",
    slug: "ai-personalized-tutoring-agent",
    name: "AI Personalized Tutoring Agent",
    industry: "education",
    function: "support",
    maturity: "semi-autonomous",
    description:
      "Adaptive tutoring agent providing personalized learning support, identifying knowledge gaps, and generating study plans based on individual student performance.",
    businessPains: [
      "One-size-fits-all instruction models",
      "Learning gaps undetected until exams",
      "High costs of private tutoring",
      "Limited access to support outside school hours",
    ],
    dataSources:
      "Student profiles, learning history, assessment scores, LMS activity, curriculum standards, engagement metrics",
    technologies: [
      "LLM",
      "Adaptive Learning Engines",
      "Knowledge Graphs",
      "RAG",
      "Student Modeling Algorithms",
    ],
    actions:
      "Provides personalized tutoring, identifies knowledge gaps, generates adaptive exercises, recommends next activities, delivers real-time feedback",
    qualityImpact: [
      "Highly personalized learning for every student",
      "Increased engagement and motivation",
      "Better mastery through adaptive learning",
    ],
    quantityMetrics: [
      { label: "Student engagement", value: "↑ 30–60%" },
      { label: "Course completion", value: "↑ 15–35%" },
      { label: "Tutoring scalability", value: "↑ 10–20×" },
    ],
    examples: ["Khan Academy (Khanmigo)", "Duolingo Max", "Coursera Coach"],
    featured: true,
  },
  {
    id: "edu-grading",
    slug: "ai-assessment-grading-agent",
    name: "AI Assessment & Grading Agent",
    industry: "education",
    function: "ops",
    maturity: "semi-autonomous",
    description:
      "Assessment assistant evaluating assignments, exams, essays, and coding exercises with rubric-based feedback at scale.",
    businessPains: [
      "Excessive instructor time spent grading",
      "Delayed feedback reducing learning effectiveness",
      "Inconsistent grading standards",
      "Manual assessment bottlenecks during peak periods",
    ],
    dataSources:
      "Essays, exams, homework, coding exercises, grading rubrics, plagiarism databases",
    technologies: [
      "NLP Models",
      "Automated Essay Scoring",
      "LLM",
      "Code Evaluation Engines",
      "Computer Vision",
    ],
    actions:
      "Grades assignments, evaluates essays, scores exams, provides personalized feedback, detects plagiarism",
    qualityImpact: [
      "More objective and consistent assessment",
      "Faster and more detailed feedback",
      "Greater instructional focus on teaching",
    ],
    quantityMetrics: [
      { label: "Grading time", value: "↓ 50–80%" },
      { label: "Feedback turnaround", value: "↓ 70–90%" },
      { label: "Instructor productivity", value: "↑ 30–60%" },
    ],
    examples: ["Gradescope", "Turnitin", "Pearson Automated Scoring"],
  },
  {
    id: "edu-retention",
    slug: "student-success-retention-agent",
    name: "Student Success & Retention Agent",
    industry: "education",
    function: "analytics",
    maturity: "assisted",
    description:
      "Platform proactively identifying at-risk students and recommending interventions before performance declines.",
    businessPains: [
      "High student dropout rates",
      "Difficulty identifying struggling students early",
      "Advisor teams unable to monitor large populations",
    ],
    dataSources:
      "Attendance, LMS activity, assessment results, grades, engagement metrics, advising records",
    technologies: [
      "Predictive Analytics",
      "Risk Scoring Engines",
      "Machine Learning",
      "Behavioral Analytics",
      "LLM-Based Support Agents",
    ],
    actions:
      "Predicts dropout risk, identifies disengaged students, alerts advisors, recommends interventions, monitors progress",
    qualityImpact: [
      "Earlier identification of struggling students",
      "More proactive and targeted interventions",
      "Improved student wellbeing",
    ],
    quantityMetrics: [
      { label: "Retention rates", value: "↑ 10–25%" },
      { label: "Graduation rates", value: "↑ 5–15%" },
      { label: "Advisor productivity", value: "↑ 25–50%" },
    ],
    examples: ["Civitas Learning", "EAB Navigate360", "Salesforce Education Cloud AI"],
  },
  {
    id: "edu-advisor",
    slug: "ai-academic-advisor-agent",
    name: "AI Academic Advisor Agent",
    industry: "education",
    function: "support",
    maturity: "semi-autonomous",
    description:
      "Virtual academic advisor for course selection, degree planning, prerequisite management, and career-aligned pathways.",
    businessPains: [
      "High student-to-advisor ratios",
      "Delayed academic planning decisions",
      "Complex curriculum requirements",
      "Inconsistent advising quality",
    ],
    dataSources:
      "Academic transcripts, degree requirements, course catalogs, curriculum maps, enrollment records",
    technologies: [
      "Recommendation Engines",
      "Planning Agents",
      "Conversational AI",
      "Knowledge Graphs",
      "Degree Audit Systems",
    ],
    actions:
      "Recommends courses, validates degree progress, answers policy questions, creates academic roadmaps, identifies graduation risks",
    qualityImpact: [
      "Increased accessibility to advising",
      "Better degree completion planning",
      "More consistent advising experiences",
    ],
    quantityMetrics: [
      { label: "Advising workload", value: "↓ 40–70%" },
      { label: "Student planning efficiency", value: "↑ 50–80%" },
      { label: "Degree completion", value: "↑ 5–15%" },
    ],
    examples: ["Arizona State University AI Advisor", "Ivy.ai", "Mainstay"],
  },
  {
    id: "edu-curriculum",
    slug: "ai-curriculum-planning-agent",
    name: "AI Curriculum & Lesson Planning Agent",
    industry: "education",
    function: "ops",
    maturity: "assisted",
    description:
      "Instructional design assistant helping educators create lesson plans, activities, assessments, and curriculum-aligned materials.",
    businessPains: [
      "Excessive teacher preparation time",
      "Curriculum development bottlenecks",
      "Inconsistent lesson quality",
      "Frequent curriculum updates requiring new materials",
    ],
    dataSources:
      "Curriculum standards, learning objectives, lesson repositories, instructional frameworks, assessment libraries",
    technologies: [
      "Generative AI",
      "Curriculum Intelligence Engines",
      "Instructional Design Systems",
      "RAG Architectures",
    ],
    actions:
      "Generates lesson plans, creates assessments, develops activities, aligns content to standards, recommends instructional strategies",
    qualityImpact: [
      "More consistent instructional quality",
      "Faster instructional content creation",
      "Better support for differentiated learning",
    ],
    quantityMetrics: [
      { label: "Lesson preparation time", value: "↓ 60–80%" },
      { label: "Curriculum development speed", value: "↑ 3–5×" },
      { label: "Content creation costs", value: "↓ substantially" },
    ],
    examples: ["MagicSchool AI", "Khanmigo for Teachers", "Microsoft Copilot for Education"],
  },
  {
    id: "edu-content",
    slug: "ai-learning-content-generation-agent",
    name: "AI Learning Content Generation Agent",
    industry: "education",
    function: "ops",
    maturity: "assisted",
    description:
      "Content factory creating courses, quizzes, presentations, simulations, and microlearning modules at scale.",
    businessPains: [
      "Slow course development cycles",
      "High instructional design costs",
      "Difficulty keeping content current and localized",
    ],
    dataSources:
      "Existing course content, instructional design guidelines, multimedia assets, competency frameworks",
    technologies: [
      "Multimodal Generative AI",
      "Content Authoring Systems",
      "LLM",
      "Educational Content Engines",
    ],
    actions:
      "Creates courses, quizzes, presentations, videos, simulations, assessments, and personalized learning assets",
    qualityImpact: [
      "Accelerates educational innovation",
      "Improves consistency across learning assets",
      "Supports rapid content scaling",
    ],
    quantityMetrics: [
      { label: "Course creation speed", value: "↑ 3–10×" },
      { label: "Content development cost", value: "↓ 40–70%" },
      { label: "Time-to-market", value: "↓ significantly" },
    ],
    examples: ["Synthesia", "Articulate AI", "Docebo AI Authoring"],
  },
  {
    id: "edu-admissions",
    slug: "ai-admissions-support-agent",
    name: "AI Admissions & Student Support Agent",
    industry: "education",
    function: "support",
    maturity: "semi-autonomous",
    description:
      "Conversational assistant supporting prospective and enrolled students through admissions, enrollment, financial aid, and administrative processes.",
    businessPains: [
      "High inquiry volumes during admission cycles",
      "Long response times from admissions teams",
      "Repetitive administrative questions",
      "Resource-intensive student service operations",
    ],
    dataSources:
      "CRM, SIS, admissions applications, financial aid records, FAQ databases, policy documentation",
    technologies: [
      "Conversational AI",
      "Workflow Automation",
      "Knowledge Assistants",
      "LLM",
      "RAG Systems",
    ],
    actions:
      "Answers inquiries, guides applicants, supports enrollment, provides status updates, resolves administrative requests",
    qualityImpact: [
      "24/7 support availability",
      "Improved applicant and student experience",
      "Consistent communication across channels",
    ],
    quantityMetrics: [
      { label: "Response times", value: "↓ 70–95%" },
      { label: "Administrative workload", value: "↓ 30–60%" },
      { label: "Applicant conversion", value: "↑ 10–25%" },
    ],
    examples: ["Georgia State University (Pounce)", "Mainstay", "Ivy.ai"],
  },

  // ─── LOGISTICS ───
  {
    id: "log-forecast",
    slug: "ai-demand-forecasting-agent",
    name: "AI Demand Forecasting & Inventory Optimization Agent",
    industry: "logistics",
    function: "analytics",
    maturity: "semi-autonomous",
    description:
      "Forecasts product demand and recommends optimal inventory levels across warehouses and distribution channels, balancing shortages and excess stock.",
    businessPains: [
      "Inaccurate demand forecasting",
      "Excess inventory tying up working capital",
      "Frequent stockouts and product shortages",
      "Manual replenishment planning",
    ],
    dataSources:
      "Sales history, ERP data, inventory records, order data, marketing campaigns, seasonality, weather, market trends",
    technologies: [
      "Predictive Analytics",
      "Time Series Forecasting",
      "Machine Learning",
      "Demand Sensing Engines",
      "Inventory Optimization Models",
    ],
    actions:
      "Forecasts demand, calculates optimal inventory levels, recommends replenishment, identifies stockout risks, reallocates inventory",
    qualityImpact: [
      "More accurate inventory planning",
      "Reduced risk of stock shortages",
      "Better utilization of working capital",
    ],
    quantityMetrics: [
      { label: "Forecast accuracy", value: "↑ 20–50%" },
      { label: "Excess inventory", value: "↓ 20–40%" },
      { label: "Stockout incidents", value: "↓ 30–60%" },
    ],
    examples: ["Amazon", "Walmart", "Unilever", "Nestlé"],
    featured: true,
  },
  {
    id: "log-route",
    slug: "ai-route-fleet-optimization-agent",
    name: "AI Route & Fleet Optimization Agent",
    industry: "logistics",
    function: "ops",
    maturity: "autonomous",
    description:
      "Transportation management agent optimizing delivery routes, fleet utilization, and load planning based on traffic, weather, and SLAs.",
    businessPains: [
      "High transportation costs",
      "Inefficient fleet utilization",
      "Delivery delays and missed SLAs",
      "Manual route planning",
    ],
    dataSources:
      "GPS data, fleet telematics, traffic, weather, customer orders, route constraints, delivery schedules",
    technologies: [
      "Route Optimization Engines",
      "Reinforcement Learning",
      "Geospatial AI",
      "Predictive Analytics",
      "Fleet Intelligence Platforms",
    ],
    actions:
      "Optimizes routes, assigns vehicles, calculates ETAs, reroutes on disruptions, manages fleet capacity",
    qualityImpact: [
      "More reliable and predictable deliveries",
      "Improved fleet productivity",
      "Enhanced customer service performance",
    ],
    quantityMetrics: [
      { label: "Transportation costs", value: "↓ 10–25%" },
      { label: "Vehicle mileage", value: "↓ 15–30%" },
      { label: "Fleet productivity", value: "↑ 15–35%" },
    ],
    examples: ["UPS ORION", "DHL", "FedEx", "Maersk"],
    featured: true,
  },
  {
    id: "log-warehouse",
    slug: "ai-warehouse-operations-agent",
    name: "AI Warehouse Operations Agent",
    industry: "logistics",
    function: "ops",
    maturity: "semi-autonomous",
    description:
      "Warehouse management agent coordinating inbound logistics, inventory placement, order picking, packing, and labor allocation.",
    businessPains: [
      "Low warehouse productivity",
      "Picking and fulfillment errors",
      "Inefficient storage utilization",
      "Labor shortages and workforce challenges",
    ],
    dataSources:
      "WMS data, warehouse transactions, IoT sensors, RFID tags, robotics data, order information",
    technologies: [
      "Warehouse Intelligence Systems",
      "Computer Vision",
      "Robotics AI",
      "Optimization Algorithms",
      "Digital Twin Models",
    ],
    actions:
      "Optimizes inventory placement, allocates tasks, monitors operations, predicts workload, coordinates fulfillment",
    qualityImpact: [
      "Faster warehouse operations",
      "Reduced fulfillment errors",
      "Better space and asset utilization",
    ],
    quantityMetrics: [
      { label: "Warehouse productivity", value: "↑ 20–50%" },
      { label: "Picking errors", value: "↓ 40–70%" },
      { label: "Order processing speed", value: "↑ 25–60%" },
    ],
    examples: ["Amazon Robotics", "Ocado", "DHL Supply Chain"],
  },
  {
    id: "log-visibility",
    slug: "ai-shipment-visibility-agent",
    name: "AI Shipment Visibility & Exception Management Agent",
    industry: "logistics",
    function: "analytics",
    maturity: "semi-autonomous",
    description:
      "Monitoring agent providing end-to-end shipment visibility while detecting delays, disruptions, and SLA violations in real time.",
    businessPains: [
      "Lack of shipment visibility",
      "Delayed detection of logistics issues",
      "Missed delivery commitments",
      "Manual monitoring of transportation",
    ],
    dataSources:
      "GPS tracking, carrier information, ERP, TMS, IoT sensors, warehouse systems, customs data",
    technologies: [
      "Supply Chain Visibility Platforms",
      "Predictive Analytics",
      "Event Monitoring Engines",
      "Exception Management AI",
    ],
    actions:
      "Tracks shipments, predicts delays, alerts stakeholders, identifies risks, recommends corrective actions",
    qualityImpact: [
      "Full end-to-end shipment visibility",
      "Faster response to disruptions",
      "Improved customer experience",
    ],
    quantityMetrics: [
      { label: "SLA violations", value: "↓ 20–40%" },
      { label: "Incident response time", value: "↓ 50–80%" },
      { label: "Delay prediction accuracy", value: "↑ 30–60%" },
    ],
    examples: ["Project44", "FourKites", "DHL", "Maersk"],
  },
  {
    id: "log-procurement",
    slug: "ai-procurement-supplier-agent",
    name: "AI Procurement & Supplier Management Agent",
    industry: "logistics",
    function: "ops",
    maturity: "assisted",
    description:
      "Procurement assistant evaluating suppliers, assessing risk, and automating sourcing based on cost, quality, and reliability.",
    businessPains: [
      "Supply disruption risks",
      "Inefficient supplier selection",
      "High procurement costs",
      "Limited supplier visibility",
    ],
    dataSources:
      "Supplier data, contracts, procurement requests, ERP data, market intelligence, performance metrics",
    technologies: [
      "Procurement Intelligence Platforms",
      "Supplier Risk Models",
      "NLP Systems",
      "Contract Analytics",
      "Predictive Risk Models",
    ],
    actions:
      "Evaluates suppliers, identifies risks, automates sourcing, analyzes contracts, monitors performance",
    qualityImpact: [
      "More reliable supplier networks",
      "Increased supply chain resilience",
      "Improved procurement decision quality",
    ],
    quantityMetrics: [
      { label: "Procurement costs", value: "↓ 5–15%" },
      { label: "Supplier-related risks", value: "↓ 20–40%" },
      { label: "Procurement cycle times", value: "↓ 30–60%" },
    ],
    examples: ["SAP Ariba", "Coupa", "IBM Supply Chain"],
  },
  {
    id: "log-cs",
    slug: "ai-logistics-customer-service-agent",
    name: "AI Customer Service & Logistics Support Agent",
    industry: "logistics",
    function: "support",
    maturity: "semi-autonomous",
    description:
      "Conversational assistant for shipment tracking, delivery status, returns, claims, and logistics service requests.",
    businessPains: [
      "High customer inquiry volumes",
      "Long response times",
      "Repetitive shipment status requests",
    ],
    dataSources:
      "CRM, order information, shipment tracking, interaction history, knowledge bases, SLA information",
    technologies: [
      "Conversational AI",
      "Knowledge Assistants",
      "RAG Systems",
      "Workflow Automation",
    ],
    actions:
      "Tracks shipments, answers delivery inquiries, processes returns, handles claims, escalates exceptions",
    qualityImpact: [
      "Faster customer support",
      "Reduced contact center workload",
      "Improved shipment transparency",
    ],
    quantityMetrics: [
      { label: "Response times", value: "↓ 70–95%" },
      { label: "Contact center workload", value: "↓ 30–60%" },
      { label: "Customer satisfaction", value: "↑ 15–30%" },
    ],
    examples: ["DHL", "FedEx", "UPS"],
  },
  {
    id: "log-control-tower",
    slug: "ai-supply-chain-control-tower-agent",
    name: "AI Supply Chain Control Tower Agent",
    industry: "logistics",
    function: "analytics",
    maturity: "assisted",
    description:
      "Centralized orchestration agent providing end-to-end visibility and decision support across the entire supply chain network.",
    businessPains: [
      "Lack of centralized supply chain visibility",
      "Siloed decision-making across functions",
      "Slow response to supply chain disruptions",
      "Inability to simulate scenarios",
    ],
    dataSources:
      "ERP, WMS, TMS, supplier data, warehouse systems, carrier data, external market intelligence",
    technologies: [
      "Supply Chain Orchestration",
      "Digital Twin Models",
      "Predictive Analytics",
      "Scenario Simulation",
      "Multi-Agent Systems",
    ],
    actions:
      "Monitors operations, predicts risks, simulates scenarios, coordinates actions, provides decision support dashboards",
    qualityImpact: [
      "Unified supply chain visibility",
      "Faster disruption response",
      "Better cross-functional coordination",
    ],
    quantityMetrics: [
      { label: "Disruption response time", value: "↓ 40–60%" },
      { label: "Supply chain costs", value: "↓ 5–15%" },
      { label: "On-time delivery", value: "↑ 10–25%" },
    ],
    examples: ["SAP IBP", "Blue Yonder", "o9 Solutions"],
    featured: true,
  },

  // ─── FINANCE ───
  {
    id: "fin-fraud",
    slug: "ai-fraud-detection-finance-agent",
    name: "AI Fraud Detection Agent (Finance)",
    industry: "finance",
    function: "analytics",
    maturity: "autonomous",
    description:
      "Real-time fraud detection across payment networks. Analyzes transaction patterns, account behavior, and network relationships to flag suspicious activity before settlement.",
    businessPains: [
      "Billions in annual fraud losses across payment networks",
      "Latency constraints on real-time decisioning",
      "Evolving fraud patterns requiring continuous model updates",
      "False positive rates impacting customer experience",
    ],
    dataSources:
      "Transaction records, account profiles, device fingerprints, merchant data, network graph relationships, historical fraud cases",
    technologies: [
      "Real-time ML Inference",
      "Graph Analytics",
      "Anomaly Detection",
      "Behavioral Analytics",
      "Stream Processing",
    ],
    actions:
      "Scores transactions in milliseconds, blocks suspicious payments, alerts fraud teams, adapts models to new patterns",
    qualityImpact: [
      "Reduced fraud losses without blocking legitimate transactions",
      "Sub-100ms decision latency at scale",
      "Continuous model adaptation to emerging threats",
    ],
    quantityMetrics: [
      { label: "Fraud detection rate", value: "↑ 30–50%" },
      { label: "False positives", value: "↓ 20–40%" },
      { label: "Decision latency", value: "< 100ms" },
    ],
    examples: ["Mastercard", "Visa", "Stripe Radar"],
    featured: true,
  },
  {
    id: "fin-underwriting",
    slug: "loan-underwriting-credit-scoring-agent",
    name: "Loan Underwriting & Credit Scoring Agent",
    industry: "finance",
    function: "analytics",
    maturity: "semi-autonomous",
    description:
      "Underwriting agent analyzing borrower financial data, credit history, and transaction behavior to automate credit scoring and loan approval recommendations.",
    businessPains: [
      "Slow loan approval from manual document reviews",
      "Inconsistent credit decisions across underwriters",
      "Limited ability to incorporate alternative data",
    ],
    dataSources:
      "Credit reports, income documents, bank statements, transaction history, employment data, alternative credit signals",
    technologies: [
      "Predictive Analytics",
      "Document Intelligence",
      "ML Credit Models",
      "LLM for document extraction",
      "Decision Engines",
    ],
    actions:
      "Extracts financial data, scores credit risk, recommends approval decisions, flags exceptions for manual review",
    qualityImpact: [
      "Faster and more consistent credit decisions",
      "Better incorporation of alternative data signals",
      "Reduced manual document processing",
    ],
    quantityMetrics: [
      { label: "Approval cycle time", value: "↓ 50–80%" },
      { label: "Default prediction accuracy", value: "↑ 15–30%" },
      { label: "Underwriter productivity", value: "↑ 40–60%" },
    ],
    examples: ["Upstart", "SoFi", "LendingClub"],
    featured: true,
  },
  {
    id: "fin-aml",
    slug: "aml-compliance-monitoring-agent",
    name: "AML & Compliance Monitoring Agent",
    industry: "finance",
    function: "analytics",
    maturity: "semi-autonomous",
    description:
      "Compliance agent monitoring transactions, account activity, and financial networks to detect money laundering, sanctions violations, and suspicious behavior.",
    businessPains: [
      "Massive compliance workloads from increasing regulations",
      "High false positive rates in transaction monitoring",
      "Manual SAR filing processes",
      "Difficulty tracing complex transaction networks",
    ],
    dataSources:
      "Transaction records, account activity, KYC data, sanctions lists, network relationships, regulatory watchlists",
    technologies: [
      "Graph Analytics",
      "Anomaly Detection",
      "NLP for regulatory text",
      "Network Analysis",
      "Case Management Automation",
    ],
    actions:
      "Monitors transactions, detects suspicious patterns, generates SAR recommendations, traces fund flows, prioritizes investigations",
    qualityImpact: [
      "More effective AML detection with fewer false positives",
      "Faster regulatory reporting",
      "Better investigator productivity",
    ],
    quantityMetrics: [
      { label: "False positive rate", value: "↓ 30–50%" },
      { label: "Investigation time", value: "↓ 40–60%" },
      { label: "Compliance coverage", value: "↑ 25–40%" },
    ],
    examples: ["Standard Chartered", "HSBC", "NICE Actimize"],
  },
  {
    id: "fin-kyc",
    slug: "document-intelligence-kyc-agent",
    name: "Document Intelligence & KYC Agent",
    industry: "finance",
    function: "ops",
    maturity: "semi-autonomous",
    description:
      "Document processing agent extracting, verifying, and validating information from IDs, contracts, bank statements, and KYC documents for onboarding workflows.",
    businessPains: [
      "Heavy reliance on manual data entry and document verification",
      "Slow customer onboarding cycles",
      "Document fraud in identity verification",
      "Regulatory requirements for audit trails",
    ],
    dataSources:
      "Identity documents, bank statements, tax forms, contracts, invoices, corporate registration documents",
    technologies: [
      "Document Intelligence",
      "OCR",
      "LLM",
      "Identity Verification APIs",
      "Workflow Automation",
    ],
    actions:
      "Extracts document data, verifies authenticity, cross-references information, flags discrepancies, initiates onboarding workflows",
    qualityImpact: [
      "Faster and more accurate onboarding",
      "Reduced document fraud",
      "Complete audit trails for compliance",
    ],
    quantityMetrics: [
      { label: "Onboarding time", value: "↓ 60–80%" },
      { label: "Document processing errors", value: "↓ 40–70%" },
      { label: "Manual review workload", value: "↓ 50–70%" },
    ],
    examples: ["Onfido", "Jumio", "Trulioo"],
  },

  // ─── E-COMMERCE ───
  {
    id: "ecom-personalization",
    slug: "ai-personalization-recommendation-agent",
    name: "AI Personalization & Recommendation Agent",
    industry: "ecommerce",
    function: "sales",
    maturity: "semi-autonomous",
    description:
      "Recommendation engine analyzing browsing behavior, purchase history, and contextual signals to deliver personalized product recommendations and dynamic pricing.",
    businessPains: [
      "Low conversion rates from generic product displays",
      "Cart abandonment from poor discovery experience",
      "Inability to personalize at scale across channels",
    ],
    dataSources:
      "Browsing history, purchase data, cart events, customer profiles, inventory data, promotional calendars",
    technologies: [
      "Recommendation Engines",
      "Collaborative Filtering",
      "Real-time ML Inference",
      "A/B Testing Frameworks",
      "Customer Segmentation",
    ],
    actions:
      "Generates personalized recommendations, optimizes product ranking, triggers dynamic offers, segments customers in real time",
    qualityImpact: [
      "More relevant product discovery",
      "Higher conversion and average order value",
      "Consistent personalization across channels",
    ],
    quantityMetrics: [
      { label: "Conversion rate", value: "↑ 15–35%" },
      { label: "Average order value", value: "↑ 10–25%" },
      { label: "Cart abandonment", value: "↓ 10–20%" },
    ],
    examples: ["Amazon", "Shopify", "Algolia"],
    featured: true,
  },
  {
    id: "ecom-support",
    slug: "ai-ecommerce-customer-support-agent",
    name: "AI E-Commerce Customer Support Agent",
    industry: "ecommerce",
    function: "support",
    maturity: "semi-autonomous",
    description:
      "Support agent handling order inquiries, returns, product questions, and shipping updates with access to order management and inventory systems.",
    businessPains: [
      "High support ticket volumes during peak seasons",
      "Repetitive order status and return inquiries",
      "Long resolution times impacting customer loyalty",
    ],
    dataSources:
      "Order management systems, inventory data, product catalogs, return policies, customer interaction history",
    technologies: [
      "Conversational AI",
      "RAG",
      "LLM",
      "Order Management Integration",
      "Workflow Automation",
    ],
    actions:
      "Resolves order inquiries, processes returns, answers product questions, tracks shipments, escalates complex cases",
    qualityImpact: [
      "Faster resolution of common inquiries",
      "Consistent policy application across agents",
      "Reduced peak-season support burden",
    ],
    quantityMetrics: [
      { label: "First-contact resolution", value: "↑ 25–45%" },
      { label: "Support ticket volume", value: "↓ 30–50%" },
      { label: "Customer satisfaction", value: "↑ 15–25%" },
    ],
    examples: ["Zalando", "ASOS", "Shopify Inbox"],
  },
  {
    id: "ecom-pricing",
    slug: "ai-dynamic-pricing-agent",
    name: "AI Dynamic Pricing & Promotion Agent",
    industry: "ecommerce",
    function: "analytics",
    maturity: "semi-autonomous",
    description:
      "Pricing agent analyzing competitor prices, demand signals, inventory levels, and margin targets to optimize pricing and promotional strategies in real time.",
    businessPains: [
      "Manual pricing updates lagging market changes",
      "Margin erosion from reactive discounting",
      "Inability to test pricing strategies at scale",
    ],
    dataSources:
      "Competitor pricing, demand signals, inventory levels, margin data, promotional history, market trends",
    technologies: [
      "Reinforcement Learning",
      "Price Optimization Models",
      "Competitive Intelligence",
      "A/B Testing",
      "Real-time Analytics",
    ],
    actions:
      "Adjusts prices dynamically, recommends promotions, simulates pricing scenarios, monitors competitor moves",
    qualityImpact: [
      "More responsive pricing to market conditions",
      "Better margin protection",
      "Data-driven promotional decisions",
    ],
    quantityMetrics: [
      { label: "Gross margin", value: "↑ 3–8%" },
      { label: "Pricing update frequency", value: "↑ 10×" },
      { label: "Promotional ROI", value: "↑ 15–30%" },
    ],
    examples: ["Amazon", "Walmart", "Prisync"],
  },
  {
    id: "ecom-search",
    slug: "ai-intelligent-search-agent",
    name: "AI Intelligent Search & Discovery Agent",
    industry: "ecommerce",
    function: "sales",
    maturity: "semi-autonomous",
    description:
      "Search agent understanding natural language queries, visual search inputs, and contextual intent to deliver relevant product results and guided discovery.",
    businessPains: [
      "Poor search relevance driving lost sales",
      "High zero-result search rates",
      "Inability to handle conversational or visual queries",
    ],
    dataSources:
      "Product catalogs, search logs, click-through data, product images, customer queries, inventory data",
    technologies: [
      "Semantic Search",
      "Vector Embeddings",
      "LLM",
      "Computer Vision",
      "Query Understanding Models",
    ],
    actions:
      "Interprets natural language queries, handles visual search, ranks results by relevance, suggests alternatives for zero-result queries",
    qualityImpact: [
      "More relevant search results",
      "Reduced zero-result searches",
      "Better product discovery experience",
    ],
    quantityMetrics: [
      { label: "Search conversion", value: "↑ 20–40%" },
      { label: "Zero-result rate", value: "↓ 30–50%" },
      { label: "Search-driven revenue", value: "↑ 15–30%" },
    ],
    examples: ["Algolia", "Coveo", "Bloomreach"],
  },
];

export const agents: Agent[] = [...coreAgents, ...distributionRetailAgents];

export function getAgentBySlug(slug: string): Agent | undefined {
  return agents.find((a) => a.slug === slug);
}

export function getAgentsByIndustry(industry: string): Agent[] {
  return agents.filter((a) => a.industry === industry);
}

export function getFeaturedAgents(): Agent[] {
  return agents.filter((a) => a.featured);
}
