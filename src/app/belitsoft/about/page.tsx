import Link from "next/link";
import { bs } from "@/lib/belitsoft-paths";
import { BsCTA, BsPageHero } from "@/components/belitsoft/Cards";

const services = [
  { title: "AI Automation & Agents", desc: "Mapping manual workflows, building pilot agents with human-in-the-loop controls, and scaling production systems." },
  { title: "Custom Development", desc: "Enterprise web and mobile applications for financial services, insurance, healthcare, and manufacturing." },
  { title: "Cloud Development", desc: "Cloud-native architecture, migration to AWS, Azure, and Google Cloud." },
  { title: "Software Testing", desc: "Independent QA, regression, performance, and cybersecurity testing." },
  { title: "Staff Augmentation", desc: "Senior engineers integrated into your team with flexible scaling." },
];

export default function BelitsoftAboutPage() {
  return (
    <>
      <BsPageHero
        title="About Belitsoft"
        description="International software development company with offices in the USA and Europe. Custom software, cloud platforms, and AI automation since 2004."
      />

      <section className="bs-section bg-white">
        <div className="bs-container max-w-3xl">
          <h2 className="text-xl font-bold text-belitsoft-dark">Company overview</h2>
          <p className="mt-4 text-sm leading-relaxed text-belitsoft-gray-600">
            Belitsoft was founded in 2004. For over 20 years, the company has focused on
            building software engineering teams for enterprise clients — from full-cycle
            product development to staff augmentation.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-belitsoft-gray-600">
            Belitsoft hires technically mature engineers with experience in commercial
            software products. Clients in fintech, healthtech, and enterprise SaaS work
            with Belitsoft on multi-year engagements.
          </p>
        </div>
      </section>

      <section className="bs-section bg-belitsoft-gray-50">
        <div className="bs-container">
          <h2 className="bs-title-sm">Services</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="bs-card">
                <div className="mb-3 h-1 w-10 rounded-full bg-belitsoft-green" />
                <h3 className="font-bold text-belitsoft-dark">{s.title}</h3>
                <p className="mt-2 text-sm text-belitsoft-gray-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bs-section bg-white">
        <div className="bs-container">
          <h2 className="text-xl font-bold text-belitsoft-dark">AI automation approach</h2>
          <ul className="mt-6 max-w-3xl space-y-3">
            {[
              "Custom agent engineering and multi-agent orchestration",
              "LLM integration, RAG pipelines, and domain-specific prompt design",
              "Integration with ERP, CRM, EHR, WMS, and TMS via APIs",
              "Human-in-the-loop gates and audit trails for regulated environments",
              "Phased rollout: discovery → prototype → pilot → scale",
            ].map((item) => (
              <li key={item} className="flex gap-2 text-sm text-belitsoft-gray-600">
                <span className="font-bold text-belitsoft-green">→</span>
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex gap-4">
            <Link href={bs("/methodology")} className="bs-btn-outline">Our Methodology</Link>
            <a href="https://belitsoft.com/" target="_blank" rel="noopener noreferrer" className="bs-link self-center">
              belitsoft.com →
            </a>
          </div>
        </div>
      </section>

      <BsCTA />
    </>
  );
}
