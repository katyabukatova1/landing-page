import type { Metadata } from "next";
import Link from "next/link";
import { CTABlock } from "@/components/Trust";

export const metadata: Metadata = {
  title: "About Belitsoft",
  description:
    "Belitsoft is an international software development company with offices in the USA and Europe. AI automation, custom development, cloud engineering, and staff augmentation since 2004.",
};

const services = [
  {
    title: "AI Automation & Agents",
    desc: "Mapping manual workflows, building pilot agents with human-in-the-loop controls, and scaling production systems integrated with your business tools.",
  },
  {
    title: "Custom Development",
    desc: "Enterprise web and mobile applications for financial services, insurance, healthcare, manufacturing, and digital startups.",
  },
  {
    title: "Cloud Development",
    desc: "Cloud-native architecture, migration to AWS, Azure, and Google Cloud, and re-architecture for scalability and 99.9% uptime targets.",
  },
  {
    title: "Software Testing",
    desc: "Independent QA, regression and performance testing, cybersecurity testing, and on-demand outsourced QA teams.",
  },
  {
    title: "Staff Augmentation",
    desc: "Senior software engineers integrated into your team — full-time or part-time, with flexible scaling and no long-term commitment.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy py-16">
        <div className="container-content">
          <h1 className="font-serif text-3xl font-semibold text-white md:text-4xl">
            About Belitsoft
          </h1>
          <p className="mt-4 max-w-3xl text-slate-300">
            International software development company with offices in the USA and
            Europe. We build custom software, cloud platforms, and AI automation
            systems for enterprise clients in fintech, healthtech, insurance,
            logistics, and education.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-content max-w-prose">
          <h2 className="text-lg font-semibold text-navy">Company overview</h2>
          <p className="mt-3 prose-consulting">
            Belitsoft was founded in 2004. For over 20 years, the company has
            focused on building and managing software engineering teams for
            enterprise clients — from full-cycle product development to targeted
            staff augmentation.
          </p>
          <p className="mt-4 prose-consulting">
            Belitsoft hires technically mature engineers with experience in
            commercial software products. For B2B clients, the team delivers
            custom, well-architected, secure, and scalable solutions across
            financial services, insurance, healthcare, manufacturing, logistics,
            and education.
          </p>
          <p className="mt-4 prose-consulting">
            Clients in fintech, healthtech, and enterprise SaaS work with
            Belitsoft on multi-year engagements. The company provides both
            end-to-end project delivery and senior engineering talent to
            supplement in-house teams.
          </p>
        </div>
      </section>

      <section className="section-padding bg-slate-50">
        <div className="container-content">
          <h2 className="section-title">Services</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="card">
                <h3 className="text-base font-semibold text-navy">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-content">
          <h2 className="text-lg font-semibold text-navy">AI automation approach</h2>
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-slate-600">
            Belitsoft&apos;s AI automation practice starts by mapping how manual work
            happens in your organization, then testing a pilot agent against real
            data to confirm it integrates with your existing systems and produces
            reliable outputs. Successful pilots scale with continuous monitoring
            and human oversight at defined decision points.
          </p>
          <ul className="mt-6 max-w-prose space-y-3">
            {[
              "Custom agent engineering and multi-agent orchestration",
              "LLM integration, RAG pipelines, and domain-specific prompt design",
              "Integration with ERP, CRM, EHR, WMS, and TMS via APIs",
              "Human-in-the-loop gates and audit trails for regulated environments",
              "Phased rollout: discovery → prototype → pilot → scale",
            ].map((item) => (
              <li key={item} className="flex gap-2 text-sm text-slate-600">
                <span className="text-steel">→</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-padding bg-slate-50">
        <div className="container-content">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-lg font-semibold text-navy">How we work</h2>
              <ul className="mt-4 space-y-3">
                {[
                  "Senior, staff, and principal engineers — not junior outsourcing",
                  "Engineers integrated into client teams with direct reporting lines",
                  "Flexible team scaling without long-term headcount commitment",
                  "Structured transition plans for legacy modernization projects",
                  "Overlap with US time zones for real-time collaboration",
                ].map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-slate-600">
                    <span className="text-steel">→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-navy">Industries</h2>
              <ul className="mt-4 space-y-3">
                {[
                  "Financial services and insurance",
                  "Healthcare and healthtech",
                  "Logistics and transportation",
                  "E-commerce and retail",
                  "Education and e-learning",
                  "Manufacturing and enterprise SaaS",
                ].map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-slate-600">
                    <span className="text-steel">→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/methodology" className="btn-outline">
              Our Methodology
            </Link>
            <a
              href="https://belitsoft.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-steel underline"
            >
              belitsoft.com →
            </a>
          </div>
        </div>
      </section>

      <CTABlock />
    </>
  );
}
